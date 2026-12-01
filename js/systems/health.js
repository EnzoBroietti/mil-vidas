/* =========================================================================
   Mil Vidas — systems/health.js
   Envelhecimento natural dos atributos, doenças, tratamentos, mortalidade
   e expectativa de vida (que depende dos atributos e das escolhas).
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const R = MV.rng;
  const E = MV.engine;
  const H = MV.sys.health = {};
  const U = () => MV.ui;

  /** Risco anual de morte "de base" para uma idade (curva de Gompertz simplificada). */
  H.baseMortality = function (age) {
    if (age < 1) return 0.003;
    if (age < 15) return 0.0003;
    if (age < 40) return 0.001;
    return 0.001 * Math.exp(0.085 * (age - 40));
  };

  H.data = id => MV.data.diseases.find(d => d.id === id);

  /* ---------------------------------------------------------------------
     Passagem do ano
     --------------------------------------------------------------------- */
  H.yearly = function (s) {
    const a = s.char.age;
    // Saúde: cresce na infância, cai com a idade
    let ds = a < 18 ? R.int(0, 2) : a < 40 ? R.int(-1, 1) : a < 60 ? R.int(-2, 1) : a < 75 ? R.int(-3, 0) : R.int(-4, -1);
    if (s.flags.fumante) ds -= 2;
    if (s.crime.prison) ds -= 1;
    // o corpo se recupera um pouco quando a saúde está baixa (mais na juventude)
    if (s.stats.saude < 50 && a < 70) ds += R.int(0, a < 40 ? 3 : 2);
    E.addStat('saude', ds);
    // Felicidade oscila um pouco
    let df = R.int(-3, 3);
    if (E.find(p => p.rel === 'parceiro' || p.rel === 'conjuge')) df += 1;
    if (s.crime.prison) df -= 3;
    E.addStat('felicidade', df);
    // Inteligência: escola ajuda, velhice atrapalha
    let di = 0;
    if (a < 6) di = R.int(0, 2);
    else if (s.edu.stage !== 'none') di = Math.round(s.edu.perf / 35) + R.int(-1, 1);
    else if (a >= 70) di = -R.int(0, 2);
    E.addStat('inteligencia', di);
    // Aparência: puberdade e envelhecimento
    const da = a <= 16 ? R.int(-2, 3) : a < 30 ? R.int(-1, 1) : a < 50 ? R.int(-1, 0) : R.int(-2, 0);
    E.addStat('aparencia', da);

    // Doenças existentes
    s.diseases.slice().forEach(sd => {
      const d = H.data(sd.id);
      if (!d) return;
      E.addStat('saude', -d.dmg);
      E.addStat('felicidade', -d.happy);
      if (d.int) E.addStat('inteligencia', -d.int);
      if (d.looks) E.addStat('aparencia', -d.looks);
      sd.years = (sd.years || 0) + 1;
      if (R.chance(d.auto)) {
        H.cure(sd.id, true);
        E.log('Me recuperei de ' + d.name.toLowerCase() + '.', 'good');
      }
    });

    // Nova doença?
    let p = 0.035 + Math.max(0, a - 50) * 0.002 + (s.stats.saude < 40 ? 0.04 : 0) - (s.stats.saude > 80 ? 0.015 : 0);
    if (s.crime.prison) p += 0.03;
    if (R.chance(p)) H.contract(null, false);
  };

  /** Contrai uma doença (id ou aleatória). Retorna os dados da doença. */
  H.contract = function (id, silent) {
    const s = MV.state;
    const a = s.char.age;
    let d;
    if (id) d = H.data(id);
    else {
      const pool = MV.data.diseases.filter(x => a >= x.min && a <= x.max && !s.diseases.some(y => y.id === x.id));
      if (!pool.length) return null;
      d = R.weighted(pool, x => x.w);
    }
    if (!d || s.diseases.some(y => y.id === d.id)) return null;
    s.diseases.push({ id: d.id, since: a, years: 0 });
    if (!silent) E.log('Fui diagnosticad' + (s.char.g === 'F' ? 'a' : 'o') + ' com ' + d.name.toLowerCase() + '.', 'bad');
    return d;
  };

  H.cure = function (id) {
    const s = MV.state;
    s.diseases = s.diseases.filter(x => x.id !== id);
    if (id === 'cancer') s.flags.venceuCancer = true;
  };

  H.cureRandom = function () {
    const s = MV.state;
    if (s.diseases.length) H.cure(R.pick(s.diseases).id);
  };

  /** Verifica morte natural, por doença ou acidente. */
  H.checkDeath = function (s) {
    const a = s.char.age;
    const C = MV.data.deathCauses;
    if (s.stats.saude <= 0) { E.kill(R.pick(a >= 70 ? C.old : C.health)); return; }
    // Doenças graves
    for (const sd of s.diseases) {
      const d = H.data(sd.id);
      if (d && d.deadly && R.chance(d.deadly * (1.6 - s.stats.saude / 100))) { E.kill(d.name.toLowerCase()); return; }
    }
    const factor = (2.4 - 2 * s.stats.saude / 100) * (1 + (E.country().life || 0));
    if (R.chance(H.baseMortality(a) * factor)) {
      let cause;
      if (a < 3) cause = R.pick(C.baby);
      else if (a >= 70 && R.chance(0.85)) cause = R.pick(C.old);
      else cause = R.pick(C.accident);
      E.kill(cause);
    }
  };

  /** Estimativa da expectativa de vida com os atributos atuais. */
  H.lifeExpectancy = function (s) {
    let surv = 1, exp = 0;
    let saude = s.stats.saude;
    const life = 1 + (E.country().life || 0);
    const deadly = s.diseases.reduce((t, sd) => t + ((H.data(sd.id) || {}).deadly || 0), 0);
    for (let a = s.char.age + 1; a <= 130; a++) {
      const drift = a < 18 ? 1 : a < 40 ? 0 : a < 60 ? -1.5 : a < 75 ? -2.5 : -4;
      saude = Math.max(1, Math.min(100, saude + drift));
      const q = Math.min(1, H.baseMortality(a) * (2.4 - 2 * saude / 100) * life + deadly * (1.6 - saude / 100) + (saude <= 1 ? 0.5 : 0));
      exp += surv * (1 - q / 2);
      surv *= (1 - q);
      if (surv < 0.0005) break;
    }
    return Math.round(s.char.age + exp);
  };

  /* ---------------------------------------------------------------------
     Interface: painel de Saúde
     --------------------------------------------------------------------- */
  H.render = function () {
    const s = MV.state;
    const u = U();
    let h = '<div class="card"><div class="kv"><span>❤️ Saúde</span>' + u.miniBar(s.stats.saude) + '<b>' + s.stats.saude + '%</b></div>' +
      '<div class="kv"><span>⏳ Expectativa de vida estimada</span><b>~' + H.lifeExpectancy(s) + ' anos</b></div>' +
      '<p class="hint">Atividade física, felicidade e tratar doenças aumentam sua expectativa de vida. Fumar e ficar doente diminuem.</p></div>';
    h += u.section('Doenças');
    if (!s.diseases.length) h += u.note('Nenhuma doença no momento. 💪');
    s.diseases.forEach(sd => {
      const d = H.data(sd.id);
      if (!d) return;
      const done = s.yearActions['treat:' + d.id];
      h += u.row({ icon: '🦠', title: d.name, sub: 'Há ' + (sd.years || 0) + ' ano(s)' + (d.deadly > 0.02 ? ' · grave' : ''), act: 'healthTreat', arg: d.id, lock: done ? 'Você já tratou esta doença este ano.' : null });
    });
    h += u.section('Cuidados');
    const lk = (k, min) => s.yearActions[k] ? 'Você já fez isso este ano.' : (min && s.char.age < min ? 'Disponível a partir dos ' + min + ' anos.' : null);
    h += u.row({ icon: '🩺', title: 'Check-up médico', sub: s.char.age < 18 ? 'Pago pelos responsáveis' : E.money(E.base(150)), act: 'healthDo', arg: 'checkup', lock: lk('h:checkup') });
    h += u.row({ icon: '🛋️', title: 'Terapia', sub: E.money(E.base(200)) + ' · ajuda com ansiedade e depressão', act: 'healthDo', arg: 'terapia', lock: lk('h:terapia', 10) });
    h += u.row({ icon: '🥗', title: 'Dieta saudável', sub: 'Grátis, mas exige força de vontade', act: 'healthDo', arg: 'dieta', lock: lk('h:dieta', 12) });
    h += u.row({ icon: '🧖', title: 'Dia de spa', sub: E.money(E.base(600)), act: 'healthDo', arg: 'spa', lock: lk('h:spa', 18) });
    if (s.flags.fumante) h += u.row({ icon: '🚭', title: 'Parar de fumar', sub: 'Difícil, mas vale muito a pena', act: 'healthDo', arg: 'fumo', lock: lk('h:fumo') });
    return h;
  };

  /** Escolha do tipo de tratamento para uma doença. */
  H.treat = function (id) {
    const s = MV.state;
    const d = H.data(id);
    if (!d || !s.diseases.some(x => x.id === id)) return;
    const minor = s.char.age < 18;
    const c = E.country();
    const opts = [];
    const go = (label, cost, chance) => () => {
      s.yearActions['treat:' + id] = true;
      if (cost) s.money -= cost;
      const chips = cost ? [{ t: '−' + E.money(cost), c: 'bad' }] : [];
      if (R.chance(chance)) {
        H.cure(id);
        E.addStat('felicidade', 4);
        chips.push({ t: '✅ Curad' + (s.char.g === 'F' ? 'a' : 'o'), c: 'good' });
        const t = 'Fiz ' + label.toLowerCase() + ' e me curei de ' + d.name.toLowerCase() + '!';
        E.log(t, 'good'); E.afterAction(); U().result(t, chips, 'good', 'Tratamento');
      } else {
        E.addStat('saude', 2);
        const t = 'Fiz ' + label.toLowerCase() + ' para ' + d.name.toLowerCase() + ', mas ainda não me curei.';
        E.log(t, 'bad'); E.afterAction(); U().result(t, chips, 'bad', 'Tratamento');
      }
    };
    if (c.publicHealth) opts.push({ label: 'Sistema público de saúde', sub: 'Grátis · fila grande', fn: go('Tratamento no sistema público', 0, d.cure * 0.8) });
    const priv = minor ? 0 : E.base(d.cost);
    opts.push({ label: 'Médico particular', sub: minor ? 'Pago pelos responsáveis' : E.money(priv), disabled: s.money < priv, fn: go('Tratamento particular', priv, d.cure) });
    const exp = minor ? 0 : E.base(d.cost * 5);
    opts.push({ label: 'Tratamento de ponta', sub: minor ? 'Pago pelos responsáveis' : E.money(exp), disabled: s.money < exp, fn: go('Tratamento de ponta', exp, Math.min(0.97, d.cure * 1.6)) });
    const alt = minor ? 0 : E.base(50);
    opts.push({ label: 'Chá da vizinha (medicina alternativa)', sub: minor ? 'Grátis' : E.money(alt), disabled: s.money < alt, fn: go('Chá milagroso da vizinha', alt, d.cure * 0.25) });
    U().ask({ icon: '🩺', title: d.name, text: 'Como você quer tratar?', options: opts });
  };

  H.act = function (what) {
    const s = MV.state;
    const k = 'h:' + what;
    if (s.yearActions[k]) { U().toast('Você já fez isso este ano.'); return; }
    const pay = base => {
      const v = s.char.age < 18 ? 0 : E.base(base);
      if (s.money < v) { U().toast('Dinheiro insuficiente (' + E.money(v) + ').'); return null; }
      s.money -= v;
      return v;
    };
    const fin = (t, chips, tone) => { s.yearActions[k] = true; E.log(t, tone); E.afterAction(); U().result(t, chips, tone, 'Saúde'); };
    const st = (key, d) => { E.addStat(key, d); return E.chipStat(key, d); };
    switch (what) {
      case 'checkup': {
        const v = pay(150); if (v == null) return;
        const chips = [st('saude', 3)];
        if (v) chips.push({ t: '−' + E.money(v), c: 'bad' });
        if (R.chance(0.12)) {
          const d = H.contract(null, true);
          if (d) { chips.push({ t: '🦠 ' + d.name, c: 'bad' }); fin('No check-up, descobri ' + d.name.toLowerCase() + ' bem no início.', chips, 'bad'); return; }
        }
        fin('Fiz um check-up completo. Tudo certo!', chips, 'good');
        break;
      }
      case 'terapia': {
        const v = pay(200); if (v == null) return;
        const chips = [st('felicidade', R.int(4, 9))];
        if (v) chips.push({ t: '−' + E.money(v), c: 'bad' });
        const mental = s.diseases.find(x => x.id === 'depressao' || x.id === 'ansiedade');
        if (mental && R.chance(0.35)) { H.cure(mental.id); chips.push({ t: '✅ Melhorei', c: 'good' }); }
        fin('Fiz sessões de terapia. Estou me entendendo melhor.', chips, 'good');
        break;
      }
      case 'dieta': {
        if (R.chance(0.7)) fin('Mantive uma dieta saudável o ano todo.', [st('saude', R.int(2, 5)), st('felicidade', -1)], 'good');
        else fin('Comecei a dieta na segunda e desisti na terça.', [st('felicidade', 1)], 'neutral');
        break;
      }
      case 'spa': {
        const v = pay(600); if (v == null) return;
        fin('Passei um dia num spa relaxante.', [st('felicidade', R.int(5, 9)), st('saude', 2), { t: '−' + E.money(v), c: 'bad' }], 'good');
        break;
      }
      case 'fumo': {
        if (R.chance(0.45)) { delete s.flags.fumante; fin('Parei de fumar! Meus pulmões estão em festa.', [st('saude', 5), st('felicidade', -2)], 'good'); }
        else fin('Tentei parar de fumar, mas tive uma recaída.', [st('felicidade', -2)], 'bad');
        break;
      }
    }
  };

  MV.actions.healthTreat = id => H.treat(id);
  MV.actions.healthDo = w => H.act(w);
  MV.actions.healthOpen = () => U().openSheet('Saúde', H.render);
})();
