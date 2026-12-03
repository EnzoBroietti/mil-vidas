/* =========================================================================
   BitDuda — systems/crime.js
   Pequenos delitos (tom de humor leve, sem violência gráfica), chance de
   ser pego, julgamento, prisão com eventos e ações próprias, fuga.
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const R = MV.rng;
  const E = MV.engine;
  const C = MV.sys.crime = {};
  const U = () => MV.ui;
  const o = () => (MV.state.char.g === 'F' ? 'a' : 'o');

  C.data = id => MV.data.crimes.find(c => c.id === id);

  C.catchChance = function (cr) {
    const s = MV.state;
    return E.clamp(cr.catch - (s.stats.inteligencia - 50) / 250 + (s.crime.fugitive ? 0.1 : 0) + (s.crime.record.length * 0.02), 0.05, 0.92);
  };

  /* ---------------------------------------------------------------------
     Cometer um delito
     --------------------------------------------------------------------- */
  C.commit = function (id) {
    const s = MV.state;
    const cr = C.data(id);
    if (!cr) return;
    const k = 'crime:' + id;
    if (s.yearActions[k]) { U().toast('Melhor não abusar da sorte: tente de novo ano que vem.'); return; }
    if (cr.needsJob && !s.job) { U().toast('Você precisa ter um emprego para isso.'); return; }
    s.yearActions[k] = true;
    E.count('crimes');
    E.addStat('karma', cr.karma);
    const fin = (t, chips, tone) => { E.log(t, tone); E.afterAction(); U().result(t, chips, tone, cr.name); };

    if (!R.chance(C.catchChance(cr))) {
      let loot = cr.needsJob ? Math.round(s.job.salary * R.range(0.1, 0.3)) : E.base(R.int(cr.loot[0], cr.loot[1]));
      s.money += loot;
      E.addStat('felicidade', 2);
      const chips = loot ? [{ t: '+' + E.money(loot), c: 'good' }] : [];
      fin(loot ? 'Consegui! "' + cr.name + '" rendeu ' + E.money(loot) + ' e ninguém me viu.' : 'Fiz isso: "' + cr.name.toLowerCase() + '". Ninguém viu.', chips, 'neutral');
      return;
    }
    // Pego!
    if (s.char.age < 18) {
      const p = E.find('mae') || E.find('pai');
      if (p) E.addRel(p, -12);
      E.addStat('felicidade', -5);
      const serious = cr.pena[1] > 0 && s.char.age >= 12;
      fin(serious
        ? 'Fui peg' + o() + ' tentando "' + cr.name.toLowerCase() + '" e cumpri medida socioeducativa: serviço comunitário limpando praças.'
        : 'Fui peg' + o() + ' tentando "' + cr.name.toLowerCase() + '". Chamaram meus pais. Que vergonha!',
      [E.chipStat('felicidade', -5)], 'bad');
      return;
    }
    if (cr.pena[1] === 0) {
      const fine = E.base(cr.fine);
      s.money -= fine;
      s.crime.record.push({ crime: cr.name, age: s.char.age, result: 'multa' });
      fin('Fui peg' + o() + ' tentando "' + cr.name.toLowerCase() + '" e paguei ' + E.money(fine) + ' de multa.', [{ t: '−' + E.money(fine), c: 'bad' }], 'bad');
      return;
    }
    E.log('Fui peg' + o() + ' tentando "' + cr.name.toLowerCase() + '" e fui levad' + o() + ' a julgamento.', 'bad');
    C.trial(cr);
  };

  /** Julgamento: escolher a defesa. */
  C.trial = function (cr) {
    const s = MV.state;
    const bonus = (s.stats.inteligencia - 50) / 300 + (s.stats.karma - 50) / 400;
    const verdict = (cost, chance, confess) => () => {
      if (cost) s.money -= cost;
      // cr.absolve (opcional) reduz a chance de absolvição em crimes graves
      if (!confess && R.chance(E.clamp((chance + bonus) * (cr.absolve || 1), 0.03, 0.9))) {
        s.crime.record.push({ crime: cr.name, age: s.char.age, result: 'absolvido' });
        E.addStat('felicidade', 6);
        const t = 'O juiz bateu o martelo: fui absolvid' + o() + '! ⚖️';
        E.log(t, 'good'); E.afterAction(); U().result(t, [E.chipStat('felicidade', 6)], 'good', 'Veredito');
        return;
      }
      let years = R.int(cr.pena[0], cr.pena[1]);
      if (confess) years = Math.floor(years / 2);
      if (years <= 0) {
        const fine = E.base(cr.fine || 1000);
        s.money -= fine;
        s.crime.record.push({ crime: cr.name, age: s.char.age, result: 'multa' });
        const t = 'Fui condenad' + o() + ' a pagar ' + E.money(fine) + ' e prestar serviços comunitários.';
        E.log(t, 'bad'); E.afterAction(); U().result(t, [{ t: '−' + E.money(fine), c: 'bad' }], 'bad', 'Veredito');
        return;
      }
      C.imprison(years, cr.name);
      E.afterAction();
      U().result('Fui condenad' + o() + ' a ' + years + (years > 1 ? ' anos' : ' ano') + ' de prisão. ⛓️', [{ t: '⛓️ ' + years + ' ano(s)', c: 'bad' }], 'bad', 'Veredito');
    };
    const pub = E.base(0), priv = E.base(5000), star = E.base(30000);
    U().ask({
      icon: '⚖️', title: 'Julgamento', text: 'Acusação: ' + cr.name.toLowerCase() + '. Quem vai me defender?', cancel: false,
      options: [
        { label: 'Defensor público', sub: 'Grátis', fn: verdict(pub, 0.25) },
        { label: 'Advogado particular', sub: E.money(priv), disabled: s.money < priv, fn: verdict(priv, 0.45) },
        { label: 'Advogado famoso da TV', sub: E.money(star), disabled: s.money < star, fn: verdict(star, 0.65) },
        { label: 'Confessar (pena menor)', sub: 'Metade da pena', fn: verdict(0, 0, true) }
      ]
    });
  };

  /* ---------------------------------------------------------------------
     Prisão
     --------------------------------------------------------------------- */
  C.imprison = function (years, crime) {
    const s = MV.state;
    if (s.crime.prison) { C.changeSentence(years); return; }
    s.crime.prison = { years, served: 0, behavior: 50 };
    s.crime.fugitive = false;
    s.crime.record.push({ crime: crime || 'crime', age: s.char.age, result: years + ' ano(s) de prisão' });
    E.count('prisoes');
    if (s.job) MV.sys.career.leave('prisao');
    if (s.edu.stage !== 'none') MV.sys.education.dropOut();
    E.addStat('felicidade', -15);
    E.log('Fui condenad' + o() + ' a ' + years + (years > 1 ? ' anos' : ' ano') + ' de prisão. ⛓️', 'bad');
  };

  C.changeSentence = function (d) {
    const p = MV.state.crime.prison;
    if (!p) return;
    p.years = Math.max(p.served, p.years + d);
    if (d < 0) p.behavior = Math.min(100, p.behavior + 5);
    if (p.years <= p.served) C.release('Minha pena foi reduzida e fui solt' + o() + '!');
  };

  C.release = function (text) {
    const s = MV.state;
    const p = s.crime.prison;
    s.crime.prison = null;
    E.addStat('felicidade', 10);
    E.log(text || ('Saí da prisão depois de ' + (p ? p.served : 0) + ' ano(s). Liberdade! 🕊️'), 'good');
  };

  C.escape = function () {
    const s = MV.state;
    s.crime.prison = null;
    s.crime.fugitive = true;
    E.count('fugas');
    E.addStat('felicidade', 8);
    E.log('Fugi da prisão! Agora sou foragid' + o() + '. 🏃', 'neutral');
  };

  C.yearly = function (s) {
    const p = s.crime.prison;
    if (p) {
      p.served++;
      if (p.served >= p.years) C.release();
      else E.log('Mais um ano atrás das grades. Faltam ' + (p.years - p.served) + ' ano(s).', 'neutral');
      return;
    }
    if (s.crime.fugitive) {
      if (R.chance(0.22)) {
        s.crime.fugitive = false;
        E.log('Fui recapturad' + o() + ' pela polícia!', 'bad');
        C.imprison(R.int(3, 6), 'fuga da prisão');
      } else E.addStat('felicidade', -2);
    }
  };

  /* ---------------------------------------------------------------------
     Ações dentro da prisão
     --------------------------------------------------------------------- */
  C.prisonAct = function (what) {
    const s = MV.state;
    const p = s.crime.prison;
    if (!p) return;
    const k = 'pr:' + what;
    if (s.yearActions[k]) { U().toast('Você já fez isso este ano.'); return; }
    const st = (key, d) => { E.addStat(key, d); return E.chipStat(key, d); };
    const fin = (t, chips, tone) => { s.yearActions[k] = true; E.log(t, tone); E.afterAction(); U().result(t, chips, tone, 'Prisão'); };
    switch (what) {
      case 'malhar':
        fin('Malhei no pátio com halteres de garrafa PET.', [st('saude', R.int(3, 6)), st('aparencia', R.int(1, 3))], 'good');
        break;
      case 'ler':
        fin('Passei horas na biblioteca da prisão.', [st('inteligencia', R.int(2, 5))], 'good');
        break;
      case 'comportar':
        p.behavior = Math.min(100, p.behavior + R.int(10, 20));
        E.addStat('karma', 1);
        fin('Fui um exemplo de bom comportamento. Os guardas notaram.', [{ t: 'Comportamento ' + p.behavior + '%', c: 'good' }], 'good');
        break;
      case 'condicional': {
        if (p.served < Math.ceil(p.years / 3)) { U().toast('Você precisa cumprir pelo menos 1/3 da pena.'); return; }
        s.yearActions[k] = true;
        if (p.behavior >= 60 && R.chance(0.35 + (p.behavior - 60) / 100)) {
          C.release('Consegui liberdade condicional por bom comportamento! 🕊️');
          E.afterAction();
          U().result('Consegui liberdade condicional! 🕊️', [], 'good', 'Condicional');
        } else {
          p.behavior = Math.max(0, p.behavior - 5);
          fin('Meu pedido de liberdade condicional foi negado.', [], 'bad');
        }
        break;
      }
      case 'recurso': {
        const cost = E.base(8000);
        if (s.money < cost) { U().toast('Um recurso custa ' + E.money(cost) + '.'); return; }
        s.money -= cost;
        s.yearActions[k] = true;
        if (R.chance(0.25 + (s.stats.inteligencia - 50) / 400)) {
          C.release('Meu advogado ganhou o recurso e fui solt' + o() + '! ⚖️');
          E.afterAction();
          U().result('Ganhei o recurso e fui solt' + o() + '!', [{ t: '−' + E.money(cost), c: 'bad' }], 'good', 'Recurso');
        } else fin('O recurso foi negado. Lá se foram ' + E.money(cost) + '.', [{ t: '−' + E.money(cost), c: 'bad' }], 'bad');
        break;
      }
      case 'fugir': {
        s.yearActions[k] = true;
        if (R.chance(E.clamp(0.08 + (s.stats.inteligencia - 50) / 400 + (s.stats.saude - 50) / 500, 0.02, 0.25))) {
          C.escape();
          E.afterAction();
          U().result('Fugi da prisão escondid' + o() + ' num caminhão de lavanderia! 🏃', [{ t: '🏃 Foragid' + o(), c: 'good' }], 'good', 'Fuga!');
        } else {
          p.years += 2;
          p.behavior = Math.max(0, p.behavior - 20);
          fin('Tentei fugir e fui peg' + o() + ' no primeiro muro. +2 anos de pena.', [{ t: '⚖️ +2 anos', c: 'bad' }, st('saude', -3)], 'bad');
        }
        break;
      }
      case 'amizade': {
        const f = MV.sys.relations.addFriend();
        fin('Fiz amizade com ' + f.first + ', colega de pátio.', [{ t: '🤝 Nova amizade', c: 'good' }], 'good');
        break;
      }
      case 'briga':
        if (R.chance(0.45 + (s.stats.saude - 50) / 200)) fin('Encarei um valentão no refeitório e ele recuou. Ganhei respeito.', [st('felicidade', 3)], 'neutral');
        else { p.behavior = Math.max(0, p.behavior - 15); fin('Arrumei confusão no refeitório e fui para a solitária.', [st('saude', -5), st('felicidade', -4)], 'bad'); }
        break;
    }
  };

  /* ---------------------------------------------------------------------
     Interface
     --------------------------------------------------------------------- */
  C.renderPrison = function () {
    const s = MV.state;
    const u = U();
    const p = s.crime.prison;
    if (!p) return u.note('Você está em liberdade.');
    const lk = id => s.yearActions['pr:' + id] ? 'Você já fez isso este ano.' : null;
    return '<div class="card"><div class="kv"><span>⛓️ Pena</span><b>' + p.years + ' ano(s)</b></div>' +
      '<div class="kv"><span>⏳ Cumprido</span><b>' + p.served + ' ano(s)</b></div>' +
      '<div class="kv"><span>😇 Comportamento</span>' + u.miniBar(p.behavior) + '<b>' + p.behavior + '%</b></div></div>' +
      u.section('Rotina na prisão') +
      u.row({ icon: '🏋️', title: 'Malhar no pátio', act: 'prisonDo', arg: 'malhar', lock: lk('malhar') }) +
      u.row({ icon: '📖', title: 'Ler na biblioteca', act: 'prisonDo', arg: 'ler', lock: lk('ler') }) +
      u.row({ icon: '😇', title: 'Bom comportamento', sub: 'Ajuda na condicional', act: 'prisonDo', arg: 'comportar', lock: lk('comportar') }) +
      u.row({ icon: '🤝', title: 'Fazer amizade com detento', act: 'prisonDo', arg: 'amizade', lock: lk('amizade') }) +
      u.row({ icon: '😤', title: 'Encarar um valentão', act: 'prisonDo', arg: 'briga', lock: lk('briga') }) +
      u.section('Liberdade') +
      u.row({ icon: '📄', title: 'Pedir liberdade condicional', sub: 'Exige 1/3 da pena e bom comportamento', act: 'prisonDo', arg: 'condicional', lock: lk('condicional') }) +
      u.row({ icon: '⚖️', title: 'Entrar com recurso', sub: E.money(E.base(8000)), act: 'prisonDo', arg: 'recurso', lock: lk('recurso') }) +
      u.row({ icon: '🥄', title: 'Tentar fugir', sub: 'Muito arriscado!', act: 'prisonDo', arg: 'fugir', lock: lk('fugir'), cls: 'danger' });
  };

  C.render = function () {
    const s = MV.state;
    const u = U();
    if (s.crime.prison) return C.renderPrison();
    let h = u.note('Crimes trazem dinheiro fácil... e problemas. Seu karma vai sentir. 😈');
    if (s.crime.fugitive) h += u.card('🏃 Você está foragid' + o() + '! A polícia pode te encontrar a qualquer momento.');
    h += MV.data.crimes.map(cr => {
      let lock = null;
      if (s.char.age < cr.min) lock = 'Disponível a partir dos ' + cr.min + ' anos.';
      else if (s.yearActions['crime:' + cr.id]) lock = 'Melhor esperar até o ano que vem.';
      else if (cr.needsJob && !s.job) lock = 'Precisa de um emprego.';
      const risk = C.catchChance(cr);
      const riskTxt = risk < 0.3 ? '🟢 risco baixo' : risk < 0.5 ? '🟡 risco médio' : '🔴 risco alto';
      return u.row({ icon: cr.icon, title: cr.name, sub: riskTxt + (cr.pena[1] ? ' · pena até ' + cr.pena[1] + ' anos' : ' · multa'), act: 'crimeDo', arg: cr.id, lock });
    }).join('');
    if (s.crime.record.length) {
      h += u.section('Ficha criminal');
      h += s.crime.record.map(r => '<div class="pill">📁 Aos ' + r.age + ': ' + u.esc(r.crime) + ' — ' + u.esc(r.result) + '</div>').join('');
    }
    return h;
  };

  MV.actions.crimeDo = id => C.commit(id);
  MV.actions.prisonDo = w => C.prisonAct(w);
  MV.actions.crimeOpen = () => U().openSheet('Crime', C.render);
})();
