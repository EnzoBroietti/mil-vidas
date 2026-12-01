/* =========================================================================
   Mil Vidas — systems/death.js
   Morte: resumo da vida, epitáfio gerado, cemitério e continuação como
   herdeiro (um filho que herda o patrimônio).
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const R = MV.rng;
  const E = MV.engine;
  const D = MV.sys.death = {};
  const U = () => MV.ui;

  /** Gera o epitáfio a partir do que aconteceu na vida. */
  D.epitaph = function (s, netWorth) {
    const ep = MV.data.epitaphs;
    const c = k => s.counters[k] || 0;
    const groups = [];
    if (s.char.age >= 100) groups.push('centenario');
    if (netWorth / E.k() >= 300000) groups.push('rico');
    if (netWorth < 0) groups.push('endividado');
    if (s.stats.karma >= 85) groups.push('santo');
    if (s.stats.karma <= 15) groups.push('vilao');
    if (c('prisoes') > 0) groups.push('presidiario');
    if (s.fame >= 60) groups.push('famoso');
    if (s.char.age < 25) groups.push('jovem');
    if (c('filhos') >= 3) groups.push('familia');
    if (c('casamentos') >= 3) groups.push('romantico');
    if (s.stats.inteligencia >= 85) groups.push('inteligente');
    if (s.stats.aparencia >= 85) groups.push('bonito');
    const g = groups.length ? R.pick(groups) : 'padrao';
    return R.pick(ep[g]);
  };

  /** Registra a morte: feed, cemitério, conquistas, save, e mostra a tela. */
  D.finalize = function () {
    const s = MV.state;
    if (!s || !s.death || s.death.finalized) return;
    const nw = MV.sys.assets.netWorth(s);
    s.death.finalized = true;
    s.death.netWorth = nw;
    s.death.epitaph = D.epitaph(s, nw);
    E.log('Morri aos ' + s.char.age + ' anos. Causa: ' + s.death.cause + '.', 'death');
    E.checkAchievements();
    const c = E.country(s);
    const lastJob = s.job ? s.job.title : (s.jobHistory.length ? s.jobHistory[s.jobHistory.length - 1].title : null);
    MV.storage.addGrave({
      name: s.char.first + ' ' + s.char.last,
      g: s.char.g,
      flag: c.flag,
      birth: s.char.birthYear,
      deathYear: E.year(s),
      age: s.char.age,
      cause: s.death.cause,
      netWorth: E.money(nw, c.currency),
      epitaph: s.death.epitaph,
      job: lastJob,
      generation: s.generation,
      achievements: s.achievements.length,
      seed: s.seed
    });
    MV.storage.save();
    MV.audio.play('death');
    D.showScreen();
  };

  D.heirs = s => s.people.filter(p => p.alive && p.rel === 'filho');

  D.inheritance = function (s) {
    const nw = s.death && s.death.netWorth != null ? s.death.netWorth : MV.sys.assets.netWorth(s);
    return nw > 0 ? Math.round(nw * 0.9) : 0; // 10% de imposto sobre herança
  };

  /** Tela de fim de vida. */
  D.showScreen = function () {
    const s = MV.state;
    const u = U();
    const esc = u.esc;
    const c = k => s.counters[k] || 0;
    const degrees = s.edu.degrees.map(MV.sys.education.degreeLabel);
    const lastJob = s.job ? s.job.title : (s.jobHistory.length ? s.jobHistory[s.jobHistory.length - 1].title : 'Nenhuma');
    const karma = s.stats.karma >= 70 ? 'Alma boa 😇' : s.stats.karma >= 40 ? 'Gente como a gente 🙂' : s.stats.karma >= 20 ? 'Meio duvidoso 😏' : 'Vilão de novela 😈';
    const achs = s.achievements.map(id => MV.data.achievements.find(a => a.id === id)).filter(Boolean);
    const heirs = D.heirs(s);
    const inh = D.inheritance(s);

    let h = '<div class="death-wrap">' +
      '<div class="tomb"><div class="tomb-ic">🪦</div>' +
      '<h2>' + esc(s.char.first + ' ' + s.char.last) + '</h2>' +
      '<div class="tomb-years">' + s.char.birthYear + ' – ' + E.year(s) + ' · ' + s.char.age + ' anos</div>' +
      '<p class="epitaph">“' + esc(s.death.epitaph) + '”</p>' +
      '<div class="tomb-cause">Causa da morte: ' + esc(s.death.cause) + '</div></div>' +
      '<div class="card summary">' +
      '<div class="kv"><span>💰 Patrimônio</span><b>' + E.money(s.death.netWorth) + '</b></div>' +
      '<div class="kv"><span>💼 Profissão</span><b>' + esc(lastJob) + '</b></div>' +
      '<div class="kv"><span>🎓 Formação</span><b>' + esc(degrees.length ? degrees[degrees.length - 1] : 'Sem diploma') + '</b></div>' +
      '<div class="kv"><span>💍 Casamentos</span><b>' + c('casamentos') + '</b></div>' +
      '<div class="kv"><span>👶 Filhos</span><b>' + c('filhos') + '</b></div>' +
      '<div class="kv"><span>⭐ Fama</span><b>' + s.fame + '</b></div>' +
      '<div class="kv"><span>☯️ Karma</span><b>' + karma + '</b></div>' +
      '<div class="kv"><span>⛓️ Passagens pela prisão</span><b>' + c('prisoes') + '</b></div>' +
      '<div class="kv"><span>🌳 Geração</span><b>' + s.generation + 'ª</b></div>' +
      '<div class="kv"><span>🎲 Seed</span><b>' + esc(s.seed) + '</b></div>' +
      '</div>';
    h += '<h3 class="sec">Conquistas nesta vida (' + achs.length + ')</h3>' +
      (achs.length ? '<div class="ach-mini">' + achs.map(a => '<span title="' + esc(a.name) + '">' + a.icon + ' ' + esc(a.name) + '</span>').join('') + '</div>' : u.note('Nenhuma conquista desta vez.'));
    h += '<h3 class="sec">Continuar a história</h3>';
    if (heirs.length) {
      h += u.note('Escolha um herdeiro. Ele(a) herda ' + E.money(inh) + ' (já descontado o imposto de 10%).');
      heirs.forEach(p => {
        h += u.row({ icon: MV.sys.relations.icon(p), title: esc(p.first + ' ' + (p.last || s.char.last)), sub: (p.g === 'F' ? 'Filha' : 'Filho') + ' · ' + p.age + ' anos' + (p.adopted ? ' · adotad' + (p.g === 'F' ? 'a' : 'o') : ''), act: 'heirContinue', arg: p.id });
      });
    } else {
      h += u.note('Sem filhos vivos para continuar a linhagem. Que tal começar uma nova vida?');
    }
    h += '<div class="death-btns"><button class="btn primary big" data-act="newLifeScreen">✨ Nova vida</button>' +
      '<button class="btn" data-act="graveyard">🪦 Cemitério</button>' +
      '<button class="btn ghost" data-act="homeScreen">🏠 Tela inicial</button></div></div>';
    document.querySelector('#screen-death').innerHTML = h;
    U().show('screen-death');
    document.querySelector('#screen-death').scrollTop = 0;
  };

  /** Continua o jogo como um dos filhos. */
  D.continueAs = function (id) {
    const old = MV.state;
    const kid = old.people.find(p => p.id === +id && p.alive && p.rel === 'filho');
    if (!kid) return;
    const inheritance = D.inheritance(old);
    const year = E.year(old);
    const age = kid.age;
    const ns = {
      v: 1,
      id: 'v' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36),
      seed: old.seed,
      rngState: MV.rng.s,
      generation: (old.generation || 1) + 1,
      lineage: (old.lineage || []).concat([{ name: old.char.first + ' ' + old.char.last, birth: old.char.birthYear, death: year, age: old.char.age }]),
      char: {
        first: kid.first, last: kid.last || old.char.last, g: kid.g, pref: kid.g === 'F' ? 'M' : 'F',
        country: old.char.country, city: old.char.city, birthYear: year - age,
        birthDay: R.int(1, 28), birthMonth: R.int(1, 12), age
      },
      stats: {
        felicidade: R.int(30, 70),
        saude: E.clamp(R.int(70, 100) - Math.max(0, age - 40), 20, 100),
        inteligencia: R.int(20, 95),
        aparencia: kid.looks != null ? kid.looks : R.int(20, 95),
        karma: R.int(40, 70)
      },
      money: inheritance,
      fame: Math.round((old.fame || 0) / 4),
      flags: { saiuDeCasa: age >= 18 }, counters: {}, seen: {}, yearActions: {},
      people: [], nextPid: 1,
      edu: { stage: 'none', year: 0, perf: 60, course: null, degrees: [], paid: null, school: null },
      job: null, jobHistory: [], retired: false, pension: 0,
      assets: [], loans: [], market: null,
      diseases: [],
      crime: { record: [], prison: null, fugitive: false },
      log: [], achievements: [],
      family: { wealth: E.clamp(Math.round(Math.log10(Math.max(1, inheritance / E.k())) - 1), 1, 5) },
      dead: false, death: null
    };
    MV.state = ns;

    // Família do herdeiro
    const deceased = E.makePerson(old.char.g === 'F' ? 'mae' : 'pai', { g: old.char.g, first: old.char.first, last: old.char.last, age: old.char.age, relation: kid.relation });
    deceased.alive = false; deceased.deathAge = old.char.age;
    deceased.job = old.job ? old.job.title : null;
    const spouse = old.people.find(p => p.alive && p.rel === 'conjuge');
    if (spouse) {
      const sp = E.makePerson(spouse.g === 'F' ? 'mae' : 'pai', { g: spouse.g, first: spouse.first, last: spouse.last, age: spouse.age, job: spouse.job, relation: R.int(55, 95) });
      ns.people.push(sp);
    }
    ns.people.push(deceased);
    old.people.filter(p => p.alive && p.rel === 'filho' && p !== kid).forEach(sib => {
      const b = E.makePerson('irmao', { g: sib.g, first: sib.first, last: sib.last, age: sib.age, relation: R.int(40, 90) });
      ns.people.push(b);
    });

    // Escolaridade compatível com a idade
    const e = ns.edu;
    if (age >= 18) e.degrees.push('medio');
    else if (age >= 15) { e.stage = 'medio'; e.year = age - 14; e.school = R.pick(MV.data.schoolNames); }
    else if (age >= 6) { e.stage = 'fundamental'; e.year = age - 5; e.school = R.pick(MV.data.schoolNames); }
    else if (age >= 3) e.stage = 'creche';

    MV.sys.assets.market();
    const parentWord = old.char.g === 'F' ? 'minha mãe' : 'meu pai';
    const fromParent = old.char.g === 'F' ? 'da minha mãe' : 'do meu pai';
    E.log('Sou ' + ns.char.first + ', ' + (kid.g === 'F' ? 'filha' : 'filho') + ' de ' + old.char.first + '. Hoje me despedi ' + fromParent + '. 🕊️', 'neutral');
    if (inheritance > 0) E.log('Herdei ' + E.money(inheritance) + ' ' + fromParent + '.', 'money');
    else E.log(parentWord.charAt(0).toUpperCase() + parentWord.slice(1) + ' não deixou herança.', 'neutral');

    MV.storage.remove(old.id);
    E.checkAchievements();
    MV.storage.save();
    U().enterGame();
    U().toast('🌳 Geração ' + ns.generation + ': ' + ns.char.first + ' assume a história!');
  };

  MV.actions.heirContinue = id => D.continueAs(id);
})();
