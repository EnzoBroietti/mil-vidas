/* =========================================================================
   Mil Vidas — systems/education.js
   Creche → fundamental → médio → faculdade → pós-graduação.
   Estudar mais, colar, matar aula, notas, vestibular, bolsas, expulsão.
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const R = MV.rng;
  const E = MV.engine;
  const S = MV.sys.education = {};
  const U = () => MV.ui;
  const o = () => (MV.state.char.g === 'F' ? 'a' : 'o');

  S.course = id => MV.data.courses.find(c => c.id === id) || MV.data.postgrads.find(c => c.id === id);

  /** O personagem tem esse nível de formação? */
  S.has = function (req) {
    if (!req) return true;
    const d = MV.state.edu.degrees;
    if (req === 'medio') return d.indexOf('medio') >= 0;
    if (req === 'faculdade') return d.some(x => x.indexOf('faculdade:') === 0);
    if (req.indexOf('curso:') === 0) return d.indexOf('faculdade:' + req.slice(6)) >= 0;
    if (req === 'pos') return d.some(x => x === 'mestrado' || x === 'doutorado' || x === 'mba');
    return d.indexOf(req) >= 0;
  };

  S.addDegree = function (d) {
    const e = MV.state.edu;
    if (e.degrees.indexOf(d) < 0) e.degrees.push(d);
  };

  S.degreeLabel = function (d) {
    if (d === 'medio') return 'Ensino médio';
    if (d.indexOf('faculdade:') === 0) { const c = S.course(d.slice(10)); return 'Graduação em ' + (c ? c.name : d.slice(10)); }
    const c = S.course(d);
    return c ? c.name : d;
  };

  S.stageLabel = function (s) {
    const e = s.edu;
    switch (e.stage) {
      case 'creche': return 'Creche';
      case 'fundamental': return 'Ensino fundamental · ' + e.year + 'º ano';
      case 'medio': return 'Ensino médio · ' + e.year + 'º ano';
      case 'faculdade': { const c = S.course(e.course); return (c ? c.name : 'Faculdade') + ' · ' + e.year + 'º ano'; }
      case 'pos': { const c = S.course(e.course); return (c ? c.name : 'Pós') + ' · ' + e.year + 'º ano'; }
      default: return '';
    }
  };

  /* ---------------------------------------------------------------------
     Passagem do ano
     --------------------------------------------------------------------- */
  S.yearly = function (s) {
    const e = s.edu;
    const a = s.char.age;
    if (s.crime.prison) return;
    const drift = () => { e.perf = E.clamp(e.perf + R.int(-6, 6) + Math.round((s.stats.inteligencia - 50) / 15), 0, 100); };

    if (a === 3 && e.stage === 'none') {
      e.stage = 'creche';
      E.log('Comecei a ir para a creche. Chorei no primeiro dia, mas depois adorei a massinha.', 'neutral');
      return;
    }
    if (a === 6 && (e.stage === 'none' || e.stage === 'creche')) {
      e.stage = 'fundamental'; e.year = 1; e.perf = E.clamp(50 + Math.round((s.stats.inteligencia - 50) / 2), 10, 95);
      e.school = R.pick(MV.data.schoolNames);
      E.log('Entrei no ensino fundamental na ' + e.school + '.', 'neutral');
      return;
    }
    switch (e.stage) {
      case 'fundamental':
        drift();
        if (e.perf < 20 && R.chance(0.5)) { E.log('Repeti de ano na escola. Vou ter que refazer o ' + e.year + 'º ano.', 'bad'); E.addStat('felicidade', -5); break; }
        e.year++;
        if (e.year > 9) {
          e.stage = 'medio'; e.year = 1;
          E.log('Terminei o ensino fundamental e entrei no ensino médio!', 'good');
        }
        break;
      case 'medio':
        drift();
        e.year++;
        if (e.year > 3) {
          if (e.perf >= 30 || R.chance(0.5)) {
            S.addDegree('medio');
            e.stage = 'none'; e.year = 0;
            E.addStat('felicidade', 6);
            E.log('Me formei no ensino médio! 🎓 Joguei o capelo para o alto.', 'good');
          } else {
            e.year = 3;
            E.addStat('felicidade', -5);
            E.log('Reprovei no último ano do ensino médio. Vou ter que repetir.', 'bad');
          }
        }
        break;
      case 'faculdade':
      case 'pos': {
        drift();
        const c = S.course(e.course);
        e.year++;
        if (e.year > c.years) {
          if (e.stage === 'faculdade') S.addDegree('faculdade:' + c.id); else S.addDegree(c.id);
          E.addStat('felicidade', 8);
          E.addStat('inteligencia', 3);
          E.log(e.stage === 'faculdade' ? 'Me formei em ' + c.name + '! 🎓 Diploma na parede.' : 'Concluí o ' + c.name + '! 📜', 'good');
          e.stage = 'none'; e.year = 0; e.course = null; e.paid = null;
        } else {
          S.payYear(c, true);
        }
        break;
      }
    }
  };

  /** Cobra a anuidade conforme a forma de pagamento escolhida. */
  S.payYear = function (c, log) {
    const s = MV.state;
    const cost = E.base(c.cost);
    if (s.edu.paid === 'proprio') {
      s.money -= cost;
      if (log) E.log('Paguei ' + E.money(cost) + ' de mensalidades da faculdade.', 'money');
    } else if (s.edu.paid === 'financiamento') {
      let loan = s.loans.find(l => l.kind === 'estudantil');
      if (!loan) { loan = { kind: 'estudantil', name: 'financiamento estudantil', remaining: 0, yearly: 0, start: s.char.age + c.years - s.edu.year + 1 }; s.loans.push(loan); }
      loan.remaining += Math.round(cost * 1.25);
      loan.yearly = Math.max(loan.yearly, Math.round(loan.remaining / 10));
    }
  };

  /** Expulsão: na escola vira transferência; na faculdade, perde a vaga. */
  S.expel = function (silent) {
    const s = MV.state;
    const e = s.edu;
    if (e.stage === 'fundamental' || e.stage === 'medio') {
      e.school = R.pick(MV.data.schoolNames);
      e.perf = 40;
      if (!silent) E.log('Fui expuls' + o() + ' da escola e transferid' + o() + ' para a ' + e.school + '.', 'bad');
    } else if (e.stage === 'faculdade' || e.stage === 'pos') {
      e.stage = 'none'; e.year = 0; e.course = null; e.paid = null;
      s.flags.expulsoFaculdade = true;
      if (!silent) E.log('Fui expuls' + o() + ' da faculdade.', 'bad');
    }
    E.addStat('felicidade', -6);
  };

  /** Sai da escola/faculdade (por prisão ou abandono). */
  S.dropOut = function () {
    const e = MV.state.edu;
    e.stage = 'none'; e.year = 0; e.course = null; e.paid = null;
  };

  /* ---------------------------------------------------------------------
     Matrícula
     --------------------------------------------------------------------- */
  S.chooseCourse = function (id) {
    const s = MV.state;
    const c = S.course(id);
    const country = E.country();
    const isPos = !!c.req;
    const opts = [];
    const vestChance = E.clamp((s.stats.inteligencia - 40) / 60 + (s.edu.perf - 50) / 200 - (c.min - 50) / 120 + (s.flags.cursinho ? 0.1 : 0), 0.03, 0.92);
    if (country.publicUni && !isPos) {
      opts.push({
        label: 'Vestibular (universidade pública)', sub: 'Grátis · chance ~' + Math.round(vestChance * 100) + '%',
        disabled: !!s.yearActions.vestibular,
        fn: () => {
          s.yearActions.vestibular = true;
          if (R.chance(vestChance)) S.enroll(c, 'publica', 'Passei no vestibular para ' + c.name + ' na ' + R.pick(MV.data.uniNames) + '! 🎉');
          else {
            E.addStat('felicidade', -4);
            const t = 'Não passei no vestibular para ' + c.name + '. Ano que vem tem mais.';
            E.log(t, 'bad'); E.afterAction(); U().result(t, [E.chipStat('felicidade', -4)], 'bad', 'Vestibular');
          }
        }
      });
    }
    opts.push({
      label: isPos ? 'Matricular' : 'Faculdade particular', sub: E.money(E.base(c.cost)) + ' por ano',
      fn: () => S.payment(c)
    });
    U().ask({ icon: '🎓', title: c.name, text: 'Duração: ' + c.years + ' anos. ' + (s.stats.inteligencia < c.min ? 'Esse curso é bem puxado para o seu nível atual.' : 'Você tem bom preparo para esse curso.'), options: opts });
  };

  S.payment = function (c) {
    const s = MV.state;
    const cost = E.base(c.cost);
    // processo seletivo da particular
    if (s.stats.inteligencia < c.min - 25 && !R.chance(0.3)) {
      const t = 'Não fui aprovad' + o() + ' no processo seletivo de ' + c.name + '.';
      E.log(t, 'bad'); E.afterAction(); U().result(t, [], 'bad', 'Processo seletivo');
      return;
    }
    const parent = E.find(p => p.rel === 'mae' || p.rel === 'pai');
    const scholarChance = E.clamp((s.stats.inteligencia - 60) / 50 + (s.edu.perf - 60) / 100, 0.02, 0.8);
    const opts = [
      { label: 'Pagar eu mesm' + o(), sub: E.money(cost) + '/ano', disabled: s.money < cost, fn: () => S.enroll(c, 'proprio', 'Me matriculei em ' + c.name + ' pagando do meu bolso.') },
      { label: 'Financiamento estudantil', sub: 'Pago depois de formad' + o() + ', com juros', fn: () => S.enroll(c, 'financiamento', 'Me matriculei em ' + c.name + ' com financiamento estudantil.') },
      {
        label: 'Pedir bolsa de estudos', sub: 'Chance ~' + Math.round(scholarChance * 100) + '%', disabled: !!s.yearActions.bolsa,
        fn: () => {
          s.yearActions.bolsa = true;
          if (R.chance(scholarChance)) S.enroll(c, 'bolsa', 'Consegui uma bolsa integral para estudar ' + c.name + '! 🏅');
          else { const t = 'Meu pedido de bolsa para ' + c.name + ' foi negado.'; E.log(t, 'bad'); E.afterAction(); U().result(t, [], 'bad', 'Bolsa'); }
        }
      }
    ];
    if (parent && !c.req) {
      opts.push({
        label: 'Pedir para meus pais pagarem', sub: 'Depende do bolso e do humor deles', disabled: !!s.yearActions.paisFacul,
        fn: () => {
          s.yearActions.paisFacul = true;
          const ch = E.clamp(s.family.wealth * 0.17 + parent.relation / 250 - 0.1, 0.05, 0.95);
          if (R.chance(ch)) S.enroll(c, 'pais', 'Meus pais vão pagar minha faculdade de ' + c.name + '. Obrigad' + o() + ', família!');
          else { const t = 'Meus pais disseram que não têm como pagar a faculdade.'; E.log(t, 'bad'); E.afterAction(); U().result(t, [], 'bad', 'Família'); }
        }
      });
    }
    U().ask({ icon: '💳', title: 'Como pagar ' + c.name + '?', options: opts });
  };

  S.enroll = function (c, paid, text) {
    const s = MV.state;
    const e = s.edu;
    e.stage = c.req ? 'pos' : 'faculdade';
    e.course = c.id;
    e.year = 1;
    e.paid = paid;
    e.perf = E.clamp(50 + Math.round((s.stats.inteligencia - c.min) / 2), 15, 90);
    S.payYear(c, false);
    E.addStat('felicidade', 5);
    E.log(text, 'good');
    E.afterAction();
    U().result(text, [E.chipStat('felicidade', 5)], 'good', 'Matrícula');
    if (U().stack.length > 1) U().backSheet();
  };

  /* ---------------------------------------------------------------------
     Ações na escola
     --------------------------------------------------------------------- */
  S.act = function (what) {
    const s = MV.state;
    const e = s.edu;
    const k = 'edu:' + what;
    if (s.yearActions[k]) { U().toast('Você já fez isso este ano.'); return; }
    const nota = d => { e.perf = E.clamp(e.perf + d, 0, 100); return { t: (d > 0 ? '+' : '') + d + ' Nota', c: d > 0 ? 'good' : 'bad' }; };
    const st = (key, d) => { E.addStat(key, d); return E.chipStat(key, d); };
    const fin = (t, chips, tone) => { s.yearActions[k] = true; E.log(t, tone); E.afterAction(); U().result(t, chips, tone, 'Escola'); };
    const isUni = e.stage === 'faculdade' || e.stage === 'pos';
    switch (what) {
      case 'estudar':
        fin(R.pick(['Estudei muito mais este ano.', 'Passei as tardes na biblioteca estudando.', 'Fiz resumos coloridos de todas as matérias.']),
          [nota(R.int(5, 12)), st('inteligencia', R.int(1, 3)), st('felicidade', -R.int(1, 3))], 'good');
        break;
      case 'colar': {
        const caught = R.chance(E.clamp(0.3 - (s.stats.inteligencia - 50) / 300, 0.08, 0.5));
        E.addStat('karma', -2);
        if (!caught) fin('Colei na prova e ninguém percebeu.', [nota(R.int(5, 10))], 'neutral');
        else {
          E.count('colaPega');
          if (s.counters.colaPega >= 2 && (isUni || R.chance(0.4))) {
            s.yearActions[k] = true;
            S.expel(false);
            E.afterAction();
            U().result('Fui peg' + o() + ' colando de novo e fui expuls' + o() + '!', [{ t: '🚫 Expulsão', c: 'bad' }], 'bad', 'Escola');
          } else fin('Fui peg' + o() + ' colando e levei zero na prova. Suspensão de três dias.', [nota(-R.int(8, 15)), st('felicidade', -3)], 'bad');
        }
        break;
      }
      case 'matar': {
        if (R.chance(0.25)) {
          const chips = [nota(-R.int(5, 9))];
          if (s.char.age < 18) { const p = E.find('mae') || E.find('pai'); if (p) { E.addRel(p, -5); chips.push({ t: '−5 Relação com ' + p.first, c: 'bad' }); } }
          fin('Matei aula e fui descobert' + o() + '. Que vacilo.', chips, 'bad');
        } else fin(R.pick(['Matei aula para tomar sorvete na praça.', 'Matei aula e fui ao fliperama.', 'Matei aula e dormi no parque.']), [st('felicidade', R.int(3, 6)), nota(-R.int(2, 6))], 'neutral');
        break;
      }
      case 'amizade': {
        const p = MV.sys.relations.addFriend();
        fin('Fiz amizade com ' + p.first + ', ' + (isUni ? 'da faculdade' : 'da minha turma') + '.', [{ t: '🤝 Nova amizade', c: 'good' }], 'good');
        break;
      }
      case 'professor':
        if (R.chance(0.65)) fin('Puxei o saco do professor e ganhei uns pontinhos extras.', [nota(R.int(2, 6))], 'good');
        else fin('Puxei tanto o saco que o professor ficou desconfiado.', [nota(-2)], 'bad');
        break;
      case 'abandonar':
        U().confirm('Tem certeza que quer abandonar os estudos?', () => {
          const label = S.stageLabel(s);
          S.dropOut();
          s.flags.abandonou = true;
          fin('Abandonei os estudos (' + label + ').', [st('felicidade', 2)], 'bad');
        }, 'Abandonar', true);
        break;
      case 'supletivo':
        e.stage = 'medio'; e.year = 2; e.perf = 50; e.school = 'Supletivo noturno';
        fin('Me matriculei no supletivo para terminar o ensino médio.', [st('felicidade', 2)], 'good');
        break;
    }
  };

  /* ---------------------------------------------------------------------
     Interface
     --------------------------------------------------------------------- */
  S.render = function () {
    const s = MV.state;
    const e = s.edu;
    const u = U();
    const a = s.char.age;
    let h = '';
    if (e.stage !== 'none') {
      h += '<div class="card"><div class="kv"><span>🏫 Situação</span><b>' + u.esc(S.stageLabel(s)) + '</b></div>' +
        (e.school && (e.stage === 'fundamental' || e.stage === 'medio') ? '<div class="kv"><span>Escola</span><b>' + u.esc(e.school) + '</b></div>' : '') +
        (e.stage !== 'creche' ? '<div class="kv"><span>📊 Nota média</span>' + u.miniBar(e.perf) + '<b>' + (e.perf / 10).toFixed(1) + '</b></div>' : '') +
        (e.paid ? '<div class="kv"><span>Pagamento</span><b>' + { proprio: 'Próprio', financiamento: 'Financiamento', bolsa: 'Bolsa', pais: 'Pais', publica: 'Pública (grátis)' }[e.paid] + '</b></div>' : '') +
        '</div>';
      if (e.stage !== 'creche') {
        h += u.section('Ações');
        const lk = id => s.yearActions['edu:' + id] ? 'Você já fez isso este ano.' : null;
        h += u.row({ icon: '📚', title: 'Estudar mais', sub: 'Melhora a nota e a inteligência', act: 'eduDo', arg: 'estudar', lock: lk('estudar') });
        h += u.row({ icon: '📝', title: 'Colar na prova', sub: 'Arriscado...', act: 'eduDo', arg: 'colar', lock: lk('colar') });
        h += u.row({ icon: '🏃', title: 'Matar aula', sub: 'Diversão agora, nota baixa depois', act: 'eduDo', arg: 'matar', lock: lk('matar') });
        h += u.row({ icon: '🤝', title: 'Fazer amizade com colega', act: 'eduDo', arg: 'amizade', lock: lk('amizade') });
        h += u.row({ icon: '🍎', title: 'Puxar o saco do professor', act: 'eduDo', arg: 'professor', lock: lk('professor') });
        const canQuit = e.stage === 'faculdade' || e.stage === 'pos' || (e.stage === 'medio' && a >= 16);
        if (canQuit) h += u.row({ icon: '🚪', title: 'Abandonar os estudos', act: 'eduDo', arg: 'abandonar', cls: 'danger' });
      }
    } else if (a < 6) {
      h += u.note('Ainda é cedo para a escola. Aproveite a infância! 🧸');
    } else if (a < 18 && !S.has('medio')) {
      h += u.note('Você não está estudando no momento.');
    } else {
      h += u.section('Estudar');
      if (!S.has('medio')) {
        h += u.row({ icon: '🌙', title: 'Supletivo (ensino médio)', sub: '2 anos para concluir o ensino médio', act: 'eduDo', arg: 'supletivo' });
      } else {
        h += u.row({ icon: '🎓', title: S.has('faculdade') ? 'Fazer outra graduação' : 'Faculdade', sub: 'Escolha um curso', act: 'eduCourses', arg: 'grad' });
        if (S.has('faculdade')) h += u.row({ icon: '📜', title: 'Pós-graduação', sub: 'Mestrado, doutorado ou MBA', act: 'eduCourses', arg: 'pos' });
      }
    }
    h += u.section('Formação');
    if (!e.degrees.length) h += u.note('Nenhum diploma ainda.');
    else h += e.degrees.map(d => '<div class="pill">🎓 ' + u.esc(S.degreeLabel(d)) + '</div>').join('');
    return h;
  };

  S.renderCourses = function (kind) {
    const s = MV.state;
    const u = U();
    if (s.crime.prison) return u.note('Não dá para se matricular estando na prisão.');
    const list = kind === 'pos' ? MV.data.postgrads : MV.data.courses;
    return u.note(kind === 'pos' ? 'Escolha a pós-graduação:' : 'Escolha o curso. Cursos mais difíceis exigem mais inteligência.') +
      list.map(c => {
        let lock = null;
        if (kind === 'pos' && !S.has(c.req)) lock = 'Requer ' + (c.req === 'mestrado' ? 'mestrado' : 'graduação') + ' concluído.';
        if (kind === 'pos' && S.has(c.id)) lock = 'Você já concluiu isso.';
        if (kind !== 'pos' && S.has('curso:' + c.id)) lock = 'Você já é formad' + o() + ' nesse curso.';
        const diff = s.stats.inteligencia >= c.min ? '🟢' : s.stats.inteligencia >= c.min - 15 ? '🟡' : '🔴';
        return u.row({ icon: diff, title: c.name, sub: c.years + ' anos · ' + E.money(E.base(c.cost)) + '/ano', act: 'eduEnroll', arg: c.id, lock });
      }).join('');
  };

  MV.actions.eduDo = w => S.act(w);
  MV.actions.eduCourses = kind => U().openSheet(kind === 'pos' ? 'Pós-graduação' : 'Cursos', () => S.renderCourses(kind));
  MV.actions.eduEnroll = id => S.chooseCourse(id);
})();
