/* =========================================================================
   BitDuda — systems/career.js
   Vagas com requisitos, entrevista, salário, promoções, demissão,
   aposentadoria e carreiras especiais (atleta, músico, ator, político,
   médico, policial).
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const R = MV.rng;
  const E = MV.engine;
  const C = MV.sys.career = {};
  const U = () => MV.ui;
  const o = () => (MV.state.char.g === 'F' ? 'a' : 'o');
  const CEL = () => MV.sys.celebs;

  C.title =(jd, level) => E.g(jd.levels[level] || jd.title, MV.state.char.g);
  C.salaryFor = (jd, level) => Math.round(jd.salary * (1 + 0.35 * level));

  const EDU_LABEL = req => {
    if (req === 'medio') return 'ensino médio';
    if (req === 'faculdade') return 'graduação';
    if (req === 'pos') return 'pós-graduação';
    if (req === 'doutorado') return 'doutorado';
    if (req && req.indexOf('curso:') === 0) { const c = MV.sys.education.course(req.slice(6)); return 'graduação em ' + (c ? c.name : req.slice(6)); }
    return req;
  };

  /** Motivo pelo qual não pode se candidatar (ou null se pode). */
  C.blocker = function (jd) {
    const s = MV.state;
    const r = jd.req || {};
    const a = s.char.age;
    if (s.crime.prison) return 'Você está na prisão.';
    if (s.job && s.job.id === jd.id) return 'Você já trabalha aqui.';
    if (r.minAge && a < r.minAge) return 'Idade mínima: ' + r.minAge + ' anos.';
    if (r.maxAge && a > r.maxAge) return 'Idade máxima: ' + r.maxAge + ' anos.';
    if (r.edu && !MV.sys.education.has(r.edu)) return 'Requer ' + EDU_LABEL(r.edu) + '.';
    if (r.stats) {
      for (const k in r.stats) {
        if (s.stats[k] < r.stats[k]) return k === 'karma' ? 'Exige boa reputação.' : 'Requer ' + E.LABEL[k].toLowerCase() + ' de pelo menos ' + r.stats[k] + '%.';
      }
    }
    if (r.noRecord && s.crime.record.length) return 'Exige ficha criminal limpa.';
    if (!jd.part && (s.edu.stage === 'fundamental' || s.edu.stage === 'medio')) return 'Termine a escola primeiro (ou escolha meio período).';
    if (s.retired && a >= 70) return 'Você já se aposentou. Aproveite!';
    return null;
  };

  C.reqText = function (jd) {
    const r = jd.req || {};
    const parts = [];
    if (r.edu) parts.push(EDU_LABEL(r.edu));
    if (r.stats) for (const k in r.stats) if (k !== 'karma') parts.push(E.LABEL[k] + ' ' + r.stats[k] + '%+');
    if (r.noRecord) parts.push('ficha limpa');
    return parts.join(' · ');
  };

  /* ---------------------------------------------------------------------
     Contratação, promoção e saída
     --------------------------------------------------------------------- */
  C.hire = function (id, silent) {
    const s = MV.state;
    const jd = E.jobData(id);
    if (!jd) return null;
    if (s.job) C.leave('troca', true);
    s.job = {
      id: jd.id, level: 0, title: C.title(jd, 0),
      salary: Math.round(E.base(C.salaryFor(jd, 0)) * R.range(0.9, 1.1)),
      perf: 55, years: 0
    };
    if (s.retired && s.char.age < 70) { s.retired = false; }
    E.count('empregos');
    if (!silent) E.log('Fui contratad' + o() + ' como ' + s.job.title + '! 💼', 'good');
    return s.job;
  };

  C.leave = function (reason, silent) {
    const s = MV.state;
    const j = s.job;
    if (!j) return;
    s.jobHistory.push({ title: j.title, years: j.years });
    s.job = null;
    if (silent) return;
    const msgs = {
      demitido: 'Fui demitid' + o() + ' do cargo de ' + j.title + '.',
      pediu: 'Pedi demissão do cargo de ' + j.title + '.',
      aposentou: 'Me aposentei depois de ' + j.years + ' anos como ' + j.title + '. 🏖️',
      prisao: 'Perdi meu emprego de ' + j.title + ' por causa da prisão.',
      eleicao: 'Perdi a eleição e deixei o cargo de ' + j.title + '.'
    };
    E.log(msgs[reason] || 'Deixei o cargo de ' + j.title + '.', reason === 'aposentou' ? 'good' : 'bad');
  };

  C.promote = function (silent) {
    const s = MV.state;
    const j = s.job;
    if (!j) return false;
    const jd = E.jobData(j.id);
    if (j.level >= jd.levels.length - 1) return false;
    j.level++;
    j.title = C.title(jd, j.level);
    j.salary = Math.round(j.salary * R.range(1.22, 1.38));
    j.perf = Math.max(45, j.perf - 20);
    E.addStat('felicidade', 6);
    if (!silent) E.log('Fui promovid' + o() + ' a ' + j.title + '! 📈', 'good');
    return true;
  };

  C.retire = function () {
    const s = MV.state;
    const j = s.job;
    if (!j) return;
    s.pension = Math.max(s.pension, Math.round(j.salary * 0.55));
    s.retired = true;
    C.leave('aposentou');
  };

  /* ---------------------------------------------------------------------
     Passagem do ano
     --------------------------------------------------------------------- */
  C.yearly = function (s) {
    if (s.crime.prison) return;
    if (s.retired && s.pension > 0 && !s.job) {
      s.money += s.pension;
      E.log('Recebi ' + E.money(s.pension) + ' de aposentadoria.', 'money');
    }
    const j = s.job;
    if (!j) return;
    const jd = E.jobData(j.id);
    const sp = jd.special;
    j.years++;
    let drift = R.int(-6, 4) + Math.round((s.stats.inteligencia - 50) / 25);
    if (sp === 'atleta') drift += Math.round((s.stats.saude - 60) / 12);
    if (sp === 'ator') drift += Math.round((s.stats.aparencia - 55) / 15);
    j.perf = E.clamp(j.perf + drift, 0, 100);

    // Salário (artistas ganham mais com fama)
    let pay = j.salary;
    if (sp === 'musico' || sp === 'ator') pay = Math.round(pay * (1 + s.fame / 25));
    if (sp === 'atleta') pay = Math.round(pay * (1 + s.fame / 35));
    s.money += pay;
    E.log('Recebi ' + E.money(pay) + ' de salário como ' + j.title + '.', 'money');
    j.salary = Math.round(j.salary * 1.02);

    if (sp === 'musico' || sp === 'ator' || sp === 'atleta') s.fame = E.clamp(s.fame + Math.round(j.perf / 50) + R.int(-1, 1), 0, 100);

    // Carreiras especiais
    if (sp === 'atleta' && (s.stats.saude < 35 || (s.char.age >= 35 && R.chance(0.3)) || s.char.age >= 40)) {
      s.pension = Math.max(s.pension, Math.round(j.salary * 0.2));
      C.leave('troca', true);
      E.log('Pendurei as chuteiras: me aposentei do esporte profissional. 🏅', 'neutral');
      return;
    }
    if (sp === 'politico') {
      if (j.years % 4 === 0) C.queueElection();
      return; // políticos não são promovidos nem demitidos fora das eleições
    }

    // Promoção ou demissão automáticas
    if (j.perf >= 80 && j.years >= 2 && R.chance(0.35)) C.promote(false);
    else if (j.perf <= 15 && R.chance(0.5)) {
      C.leave('demitido');
      E.addStat('felicidade', -8);
    }
  };

  /* ---------------------------------------------------------------------
     Política: eleições
     --------------------------------------------------------------------- */
  C.electionChance = function (level) {
    const s = MV.state;
    const perf = s.job ? s.job.perf : 50;
    return E.clamp(0.55 - level * 0.07 + (s.stats.karma - 50) / 200 + s.fame / 250 + (s.stats.aparencia - 50) / 300 + (s.stats.inteligencia - 50) / 300 + (perf - 50) / 300 + (s.flags.gremio ? 0.05 : 0), 0.05, 0.9);
  };

  C.queueElection = function () {
    const s = MV.state;
    const j = s.job;
    const jd = E.jobData(j.id);
    const choices = [];
    if (j.level < jd.levels.length - 1) {
      const next = C.title(jd, j.level + 1);
      choices.push({ t: 'Concorrer a ' + next, out: [{ run: () => {
        if (!s.job) return { text: 'A eleição passou.', tone: 'neutral' };
        if (R.chance(C.electionChance(j.level + 1))) {
          C.promote(true);
          E.addStat('felicidade', 10);
          s.fame = E.clamp(s.fame + 8, 0, 100);
          return { text: 'Fui eleit' + o() + ' ' + s.job.title + '! 🗳️', tone: 'good', chips: [{ t: '🗳️ Eleit' + o() + '!', c: 'good' }] };
        }
        C.leave('eleicao', true);
        E.addStat('felicidade', -8);
        return { text: 'Perdi a eleição para ' + next + ' e fiquei sem mandato.', tone: 'bad', chips: [{ t: '❌ Derrota', c: 'bad' }] };
      } }] });
    }
    choices.push({ t: 'Tentar a reeleição', out: [{ run: () => {
      if (!s.job) return { text: 'A eleição passou.', tone: 'neutral' };
      if (R.chance(C.electionChance(j.level) + 0.1)) {
        E.addStat('felicidade', 5);
        return { text: 'Fui reeleit' + o() + ' ' + s.job.title + '!', tone: 'good' };
      }
      C.leave('eleicao', true);
      E.addStat('felicidade', -6);
      return { text: 'Não consegui a reeleição. Fim do mandato.', tone: 'bad' };
    } }] });
    choices.push({ t: 'Sair da política', out: [{ run: () => {
      if (s.job) C.leave('pediu', true);
      return { text: 'Decidi sair da política e cuidar da vida.', tone: 'neutral' };
    } }] });
    E.runEvent({ id: 'dyn_eleicao', icon: '🗳️', text: 'Ano de eleição! Meu mandato como ' + j.title + ' está acabando.', choices });
  };

  /* ---------------------------------------------------------------------
     Candidatura e entrevista
     --------------------------------------------------------------------- */
  C.apply = function (id) {
    const s = MV.state;
    const jd = E.jobData(id);
    if (!jd) return;
    const why = C.blocker(jd);
    if (why) { U().toast(why); return; }
    if (s.yearActions['apply:' + id]) { U().toast('Você já se candidatou a essa vaga este ano.'); return; }
    s.yearActions['apply:' + id] = true;
    const title = C.title(jd, 0);
    const done = (ok, text) => {
      if (ok) {
        C.hire(id, true);
        E.addStat('felicidade', 5);
        E.log(text, 'good');
        E.afterAction();
        U().result(text, [{ t: '💼 ' + s.job.title, c: 'good' }, { t: E.money(s.job.salary) + '/ano', c: 'good' }], 'good', 'Contratad' + o() + '!');
      } else {
        E.addStat('felicidade', -2);
        E.log(text, 'bad');
        E.afterAction();
        U().result(text, [E.chipStat('felicidade', -2)], 'bad', 'Não foi dessa vez');
      }
    };

    switch (jd.special) {
      case 'musico':
        return done(true, 'Comecei a carreira musical tocando em barzinhos. O couvert artístico é meu salário!');
      case 'atleta': {
        const ch = E.clamp((s.stats.saude - 60) / 50 + (s.flags.olheiro ? 0.35 : 0) + (s.flags.esportista ? 0.1 : 0), 0.05, 0.9);
        return R.chance(ch)
          ? done(true, 'Passei na peneira e virei atleta profissional! 🏆')
          : done(false, 'Não passei na peneira do clube. O treinador mandou eu "voltar mais forte".');
      }
      case 'ator': {
        const ch = E.clamp((s.stats.aparencia - 30) / 80 + (s.flags.teatro ? 0.15 : 0) + s.fame / 200, 0.05, 0.85);
        return R.chance(ch) ? done(true, 'Passei no teste de elenco! Comecei como figurante. 🎬') : done(false, 'Não passei no teste de elenco. "Obrigado, próximo!"');
      }
      case 'politico': {
        const cost = E.base(15000);
        U().ask({
          icon: '🗳️', title: 'Candidatura a ' + title, text: 'Uma campanha custa ' + E.money(cost) + '. Chance estimada de vitória: ~' + Math.round(C.electionChance(0) * 100) + '%.',
          options: [{
            label: 'Fazer campanha', sub: E.money(cost), disabled: s.money < cost,
            fn: () => {
              s.money -= cost;
              if (R.chance(C.electionChance(0))) done(true, 'Fui eleit' + o() + ' ' + title + '! Comecei minha carreira política. 🗳️');
              else done(false, 'Perdi a eleição para ' + title + '. Gastei ' + E.money(cost) + ' em santinhos.');
            }
          }]
        });
        return;
      }
    }
    C.interview(jd, done);
  };

  /** Entrevista com duas perguntas sorteadas. */
  C.interview = function (jd, done) {
    const s = MV.state;
    const title = C.title(jd, 0);
    const qs = R.shuffle(MV.data.interview).slice(0, 2);
    let score = 0, i = 0;
    const ask = () => {
      const q = qs[i];
      U().modal({
        icon: '🤝', title: 'Entrevista: ' + title, text: q.q,
        buttons: R.shuffle(q.a).map(a => ({
          label: E.g(a.t, s.char.g),
          onClick: () => {
            score += a.p + (a.stat ? (s.stats[a.stat] - 50) / 50 : 0);
            i++;
            if (i < qs.length) ask();
            else finish();
          }
        }))
      });
    };
    const finish = () => {
      const ch = E.clamp(0.15 + score / 6 * 0.6 + (s.stats.inteligencia - 50) / 250 + (s.stats.aparencia - 50) / 400 + (s.stats.karma - 50) / 500, 0.03, 0.95);
      if (R.chance(ch)) done(true, 'Fui contratad' + o() + ' como ' + title + '! 💼');
      else done(false, 'A entrevista para ' + title + ' não deu certo. "Manteremos seu currículo em nosso banco de dados."');
    };
    ask();
  };

  /* ---------------------------------------------------------------------
     Ações no trabalho
     --------------------------------------------------------------------- */
  const SPECIAL_ACT = {
    atleta: { icon: '🏋️', label: 'Treinar pesado' },
    musico: { icon: '🎤', label: 'Lançar uma música' },
    ator: { icon: '🎭', label: 'Fazer teste para um papel' },
    politico: { icon: '📣', label: 'Propor um projeto de lei' },
    medico: { icon: '🏥', label: 'Fazer plantão extra' },
    policial: { icon: '🚓', label: 'Patrulha especial' }
  };

  C.act = function (what) {
    const s = MV.state;
    const j = s.job;
    if (!j) return;
    const jd = E.jobData(j.id);
    const k = 'job:' + what;
    if (s.yearActions[k]) { U().toast('Você já fez isso este ano.'); return; }
    const perf = d => { j.perf = E.clamp(j.perf + d, 0, 100); return { t: (d > 0 ? '+' : '') + d + ' Desempenho', c: d > 0 ? 'good' : 'bad' }; };
    const st = (key, d) => { E.addStat(key, d); return E.chipStat(key, d); };
    const fama = d => { s.fame = E.clamp(s.fame + d, 0, 100); return { t: (d > 0 ? '+' : '') + d + ' Fama', c: d > 0 ? 'good' : 'bad' }; };
    const cash = base => { const v = E.base(base); s.money += v; return { t: '+' + E.money(v), c: 'good' }; };
    const fin = (t, chips, tone) => { s.yearActions[k] = true; E.log(t, tone); E.afterAction(); U().result(t, chips, tone, 'Trabalho'); };

    switch (what) {
      case 'trabalhar':
        fin(R.pick(['Trabalhei com afinco o ano inteiro.', 'Fiquei até tarde no trabalho várias vezes.', 'Entreguei tudo antes do prazo.']), [perf(R.int(6, 14)), st('felicidade', -R.int(1, 4))], 'good');
        break;
      case 'relaxar':
        fin('Peguei leve no trabalho este ano.', [perf(-R.int(3, 8)), st('felicidade', R.int(2, 5))], 'neutral');
        break;
      case 'aumento':
        if (j.perf >= 60 && R.chance(0.45 + (j.perf - 60) / 80)) {
          const old = j.salary;
          j.salary = Math.round(j.salary * R.range(1.07, 1.15));
          fin('Pedi aumento e consegui! Meu salário foi para ' + E.money(j.salary) + '/ano.', [{ t: '+' + E.money(j.salary - old) + '/ano', c: 'good' }], 'good');
        } else fin('Pedi aumento e meu chefe deu risada.', [perf(-4), st('felicidade', -2)], 'bad');
        break;
      case 'promocao':
        if (jd.special === 'politico') { U().toast('Na política, só se sobe de cargo em eleições.'); return; }
        if (j.level >= jd.levels.length - 1) { U().toast('Você já está no topo da carreira!'); return; }
        if (j.perf >= 70 && j.years >= 1 && R.chance(0.3 + (j.perf - 70) / 60)) {
          s.yearActions[k] = true;
          C.promote(true);
          const t = 'Pedi uma promoção e virei ' + j.title + '! 📈';
          E.log(t, 'good'); E.afterAction();
          U().result(t, [{ t: '📈 ' + j.title, c: 'good' }, { t: E.money(j.salary) + '/ano', c: 'good' }], 'good', 'Promoção!');
        } else fin('Pedi uma promoção, mas ouvi um "ainda não é o momento".', [perf(-3)], 'bad');
        break;
      case 'colega': {
        const p = MV.sys.relations.addFriend();
        fin('Fiz amizade com ' + p.first + ', do trabalho.', [{ t: '🤝 Nova amizade', c: 'good' }], 'good');
        break;
      }
      case 'especial':
        switch (jd.special) {
          case 'atleta': {
            const chips = [st('saude', R.int(3, 6)), perf(R.int(5, 12)), st('felicidade', -2), fama(R.int(0, 2))];
            let t = s.flags.internacional ? 'Treinei pesado no meu clube lá fora.' : 'Treinei pesado todos os dias.';
            const mate = R.chance(0.4) ? CEL().meet({ area: 'atleta', scope: CEL().scope() }) : null;
            if (mate) { t += ' Fiquei amig' + o() + ' de ' + mate.first + ' ' + mate.last + ' (' + mate.job.toLowerCase() + ').'; chips.push(CEL().chip(mate)); }
            fin(t, chips, 'good');
            break;
          }
          case 'musico': {
            const ch = E.clamp((s.stats.aparencia + s.stats.inteligencia + s.stats.felicidade) / 300 - 0.25 + s.fame / 200, 0.05, 0.85);
            if (R.chance(ch)) {
              const chips = [fama(R.int(5, 14)), cash(Math.round(R.int(500, 5000) * (1 + s.fame / 20))), perf(8)];
              let t = 'Lancei uma música que estourou nas plataformas! 🎶';
              const feat = R.chance(0.45) ? CEL().meet({ area: 'musico', scope: CEL().scope() }) : null;
              if (feat) { t = 'Gravei um feat com ' + feat.first + ' ' + feat.last + ' (' + feat.job.toLowerCase() + ') e a música estourou! 🎶'; chips.push(CEL().chip(feat)); }
              fin(t, chips, 'good');
            } else fin('Lancei uma música... que só minha família ouviu.', [fama(R.int(0, 1)), st('felicidade', -2)], 'bad');
            break;
          }
          case 'ator': {
            const ch = E.clamp(s.stats.aparencia / 130 + s.fame / 300, 0.05, 0.85);
            if (R.chance(ch)) {
              const scope = CEL().scope();
              const chips = [fama(R.int(4, 10) + (scope === 'int' ? 3 : 0)), cash(Math.round(R.int(1000, 6000) * (1 + s.fame / 20) * (scope === 'int' ? 2 : 1))), perf(8)];
              const cast = [];
              for (let i = 0; i < R.int(1, 2); i++) { const c = CEL().meet({ area: 'ator', scope }); if (c) { cast.push(c); chips.push(CEL().chip(c)); } }
              const film = CEL().film(scope);
              let t = 'Consegui um papel importante ' + (scope === 'int' ? 'no filme internacional' : 'na produção') + ' "' + film + '"! 🎬';
              if (cast.length) t += ' Contracenei com ' + cast.map(c => c.first + ' ' + c.last).join(' e ') + '.';
              fin(t, chips, 'good');
            } else fin('Fiz o teste, mas o papel ficou com outra pessoa.', [st('felicidade', -3)], 'bad');
            break;
          }
          case 'politico':
            if (R.chance(0.5 + (s.stats.inteligencia - 50) / 150)) fin('Meu projeto de lei foi aprovado! A cidade ganhou uma ciclovia.', [perf(R.int(6, 12)), fama(R.int(1, 4)), st('karma', 2)], 'good');
            else fin('Meu projeto de lei foi engavetado.', [perf(-2)], 'bad');
            break;
          case 'medico':
            fin('Fiz plantões extras no hospital. Cansativo, mas recompensador.', [cash(2000), perf(R.int(4, 8)), st('felicidade', -3), st('saude', -1)], 'good');
            break;
          case 'policial':
            if (R.chance(0.7)) fin('Na patrulha especial, ajudei a desmontar uma quadrilha de golpistas.', [perf(R.int(8, 14)), st('karma', 2), fama(1)], 'good');
            else fin('Me machuquei durante a patrulha especial.', [st('saude', -6), perf(2)], 'bad');
            break;
        }
        break;
      case 'internacional': {
        if (s.flags.internacional) { U().toast('Você já tem carreira internacional!'); return; }
        const ch = E.clamp(s.fame / 110 + (j.perf - 50) / 200 + (s.stats.inteligencia - 50) / 300, 0.05, 0.85);
        if (R.chance(ch)) {
          s.flags.internacional = true;
          j.salary = Math.round(j.salary * 1.6);
          const where = jd.special === 'ator' ? 'Fui contratad' + o() + ' por um estúdio de Hollywood!' : jd.special === 'musico' ? 'Assinei com uma gravadora internacional e fiz turnê pelo mundo!' : 'Fui vendid' + o() + ' para um clube europeu!';
          const c = CEL().meet({ area: jd.special, scope: 'int' });
          const chips = [fama(R.int(6, 12)), { t: '💰 Salário +60%', c: 'good' }, st('felicidade', 10)];
          if (c) chips.push(CEL().chip(c));
          fin(where + ' 🌎' + (c ? ' Logo de cara conheci ' + c.first + ' ' + c.last + '.' : ''), chips, 'good');
        } else fin('Tentei a carreira internacional, mas ainda não me notaram lá fora. Preciso de mais fama.', [st('felicidade', -3)], 'bad');
        break;
      }
      case 'demissao':
        U().confirm('Pedir demissão do cargo de ' + j.title + '?', () => {
          s.yearActions[k] = true;
          C.leave('pediu');
          E.afterAction();
          U().result('Pedi demissão. Bora para o próximo capítulo!', [], 'neutral', 'Trabalho');
        }, 'Pedir demissão', true);
        break;
      case 'aposentar':
        U().confirm('Aposentar-se agora? Você receberá cerca de ' + E.money(Math.round(j.salary * 0.55)) + ' por ano.', () => {
          C.retire();
          E.addStat('felicidade', 8);
          E.afterAction();
          U().result('Me aposentei! Agora é só curtir a vida. 🏖️', [E.chipStat('felicidade', 8)], 'good', 'Aposentadoria');
        }, 'Aposentar');
        break;
    }
  };

  /* ---------------------------------------------------------------------
     Interface
     --------------------------------------------------------------------- */
  C.render = function () {
    const s = MV.state;
    const u = U();
    const a = s.char.age;
    let h = '';
    if (s.crime.prison) return u.note('Você está na prisão. Sem emprego por enquanto. ⛓️');
    const j = s.job;
    if (j) {
      const jd = E.jobData(j.id);
      h += '<div class="card"><div class="kv"><span>💼 Cargo</span><b>' + u.esc(j.title) + '</b></div>' +
        '<div class="kv"><span>💰 Salário</span><b>' + E.money(j.salary) + '/ano</b></div>' +
        '<div class="kv"><span>📅 Tempo de casa</span><b>' + j.years + ' ano(s)</b></div>' +
        '<div class="kv"><span>📊 Desempenho</span>' + u.miniBar(j.perf) + '<b>' + j.perf + '%</b></div>' +
        (jd.special ? '<div class="kv"><span>⭐ Fama</span>' + u.miniBar(s.fame, 'fame') + '<b>' + s.fame + '</b></div>' : '') +
        '<div class="kv"><span>Nível</span><b>' + (j.level + 1) + ' de ' + jd.levels.length + '</b></div></div>';
      const lk = id => s.yearActions['job:' + id] ? 'Você já fez isso este ano.' : null;
      h += u.section('No trabalho');
      if (jd.special) { const sa = SPECIAL_ACT[jd.special]; h += u.row({ icon: sa.icon, title: sa.label, act: 'jobDo', arg: 'especial', lock: lk('especial') }); }
      if (['ator', 'musico', 'atleta'].indexOf(jd.special) >= 0) {
        h += s.flags.internacional
          ? u.row({ icon: '🌎', title: 'Carreira internacional', sub: 'Você já brilha lá fora!', act: 'noop', lock: 'Conquistado!' })
          : u.row({ icon: '🌎', title: 'Tentar carreira internacional', sub: 'Precisa de fama (40+ recomendado)', act: 'jobDo', arg: 'internacional', lock: lk('internacional') });
      }
      h += u.row({ icon: '💪', title: 'Trabalhar mais', sub: 'Aumenta o desempenho', act: 'jobDo', arg: 'trabalhar', lock: lk('trabalhar') });
      h += u.row({ icon: '😎', title: 'Pegar leve', sub: 'Mais felicidade, menos desempenho', act: 'jobDo', arg: 'relaxar', lock: lk('relaxar') });
      h += u.row({ icon: '💵', title: 'Pedir aumento', act: 'jobDo', arg: 'aumento', lock: lk('aumento') });
      if (jd.special !== 'politico') h += u.row({ icon: '📈', title: 'Pedir promoção', act: 'jobDo', arg: 'promocao', lock: lk('promocao') });
      h += u.row({ icon: '🤝', title: 'Fazer amizade com colega', act: 'jobDo', arg: 'colega', lock: lk('colega') });
      if (a >= 60 || (jd.special === 'atleta' && a >= 30)) h += u.row({ icon: '🏖️', title: 'Aposentar-se', act: 'jobDo', arg: 'aposentar' });
      h += u.row({ icon: '🚪', title: 'Pedir demissão', act: 'jobDo', arg: 'demissao', cls: 'danger' });
    } else if (s.retired) {
      h += u.card('<div class="kv"><span>🏖️ Aposentad' + o() + '</span><b>' + E.money(s.pension) + '/ano</b></div>');
    }
    if (a < 13) return h + u.note('Você ainda é muito nov' + o() + ' para trabalhar. Por enquanto, seu trabalho é brincar! 🪀');

    const jobs = MV.data.jobs.filter(x => !x.hidden);
    const row = jd => {
      const why = C.blocker(jd);
      const req = C.reqText(jd);
      return u.row({
        icon: why ? '⚪' : '🟢', title: u.esc(C.title(jd, 0)) + (jd.part ? ' <small class="tag">meio período</small>' : ''),
        sub: E.money(E.base(C.salaryFor(jd, 0))) + '/ano' + (req ? ' · ' + u.esc(req) : ''),
        act: 'jobApply', arg: jd.id, lock: why
      });
    };
    const normal = jobs.filter(x => !x.special);
    const sorted = normal.slice().sort((x, y) => (C.blocker(x) ? 1 : 0) - (C.blocker(y) ? 1 : 0));
    h += u.section('Vagas de emprego') + sorted.map(row).join('');
    h += u.section('Carreiras especiais') + jobs.filter(x => x.special).map(row).join('');
    return h;
  };

  MV.actions.jobApply = id => C.apply(id);
  MV.actions.jobDo = w => C.act(w);
})();
