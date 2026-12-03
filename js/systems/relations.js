/* =========================================================================
   BitDuda — systems/relations.js
   Família, amigos, namoro, casamento, filhos, divórcio, pets.
   Cada pessoa tem uma barra de relacionamento (0–100) e ações.
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const R = MV.rng;
  const E = MV.engine;
  const S = MV.sys.relations = {};

  /* ---------------------------------------------------------------------
     Criação de pessoas
     --------------------------------------------------------------------- */
  /** Gênero do interesse amoroso conforme a preferência do personagem. */
  S.prefGender = function () {
    const p = MV.state.char.pref;
    if (p === 'A') return R.chance(0.5) ? 'M' : 'F';
    return p === 'M' || p === 'F' ? p : (MV.state.char.g === 'F' ? 'M' : 'F');
  };

  function wealthTier(w) { return w <= 2 ? 'low' : w <= 4 ? 'mid' : 'high'; }

  S.generateFamily = function (s) {
    const tier = wealthTier(s.family.wealth);
    const nm = MV.data.names[E.country().names];
    const maeAge = R.int(18, 42);
    const paiAge = E.clamp(maeAge + R.int(-3, 8), 18, 65);
    const mae = E.makePerson('mae', { g: 'F', age: maeAge, last: R.pick(nm.last), job: E.g(R.pick(MV.data.npcJobs[tier]), 'F'), relation: R.int(70, 100) });
    const pai = E.makePerson('pai', { g: 'M', age: paiAge, last: s.char.last, job: E.g(R.pick(MV.data.npcJobs[tier]), 'M'), relation: R.int(60, 100) });
    s.people.push(mae, pai);
    const maxSibAge = Math.min(15, maeAge - 17);
    const n = maxSibAge >= 1 ? R.pick([0, 0, 1, 1, 1, 2, 2, 3]) : 0;
    for (let i = 0; i < n; i++) {
      s.people.push(E.makePerson('irmao', { age: R.int(1, maxSibAge), last: s.char.last, relation: R.int(40, 90) }));
    }
  };

  S.addFriend = function (base) {
    const s = MV.state;
    const g = base && base.g ? base.g : (R.chance(0.5) ? 'M' : 'F');
    const p = E.makePerson('amigo', {
      g, first: base ? base.first : null, last: base ? base.last : null,
      age: Math.max(1, s.char.age + R.int(-2, 2)), relation: R.int(55, 80)
    });
    if (!p.last) p.last = E.makeName(g).last;
    if (p.age >= 18) p.job = E.g(R.pick(MV.data.npcJobs[R.pick(['low', 'mid', 'mid', 'high'])]), g);
    s.people.push(p);
    return p;
  };

  S.addPartner = function (crush) {
    const s = MV.state;
    if (E.find(p => p.rel === 'parceiro' || p.rel === 'conjuge')) return null;
    const g = crush && crush.g ? crush.g : S.prefGender();
    const a = s.char.age;
    const age = crush && crush.age ? crush.age : a >= 18 ? Math.max(18, a + R.int(-6, 6)) : Math.max(12, a + R.int(-1, 1));
    const p = E.makePerson('parceiro', { g, first: crush ? crush.first : null, last: crush ? crush.last : null, age, relation: R.int(60, 85), looks: crush && crush.looks });
    if (!p.last) p.last = E.makeName(g).last;
    if (crush && crush.job) p.job = crush.job;
    else if (age >= 18) p.job = E.g(R.pick(MV.data.npcJobs[R.pick(['low', 'mid', 'mid', 'high'])]), g);
    s.people.push(p);
    return p;
  };

  S.addPet = function (speciesId) {
    const s = MV.state;
    const sp = speciesId ? MV.data.pets.find(x => x.id === speciesId) : R.pick(MV.data.pets.slice(0, 4));
    const p = E.makePerson('pet', {
      first: R.pick(MV.data.petNames), last: '', g: R.chance(0.5) ? 'M' : 'F', age: R.int(0, 2),
      species: sp.name, icon: sp.icon, lifespan: R.int(sp.life[0], sp.life[1]), relation: R.int(70, 95)
    });
    s.people.push(p);
    return p;
  };

  S.addSibling = function () {
    const s = MV.state;
    const p = E.makePerson('irmao', { age: 0, last: s.char.last, relation: R.int(50, 80) });
    s.people.push(p);
    return p;
  };

  /** Nasce (ou é adotado) um filho. */
  S.haveChild = function (partner, adopted, age) {
    const s = MV.state;
    const p = E.makePerson('filho', { age: age || 0, last: s.char.last, relation: R.int(80, 100) });
    if (adopted) p.adopted = true;
    s.people.push(p);
    E.count('filhos');
    if (adopted) E.count('adocoes');
    if (partner) E.addRel(partner, 6);
    MV.audio.play('birth');
    return p;
  };

  /** Casal que pode ter filho biológico? Retorna o parceiro ou null. */
  S.fertileCouple = function () {
    const s = MV.state;
    const partner = E.find(p => p.rel === 'parceiro' || p.rel === 'conjuge');
    if (!partner || partner.g === s.char.g) return null;
    const womanAge = s.char.g === 'F' ? s.char.age : partner.age;
    const manAge = s.char.g === 'M' ? s.char.age : partner.age;
    if (womanAge < 16 || womanAge > 44 || manAge < 16) return null;
    if (s.crime.prison) return null;
    return partner;
  };

  /** Casa com a pessoa. level: 0 cartório, 1 festa, 2 festão. */
  S.marry = function (p) {
    const s = MV.state;
    p.rel = 'conjuge';
    p.married = s.char.age;
    E.count('casamentos');
    s.flags.saiuDeCasa = true;
    E.addRel(p, 10);
  };

  /** Termina namoro ou casamento (casamento = divórcio com divisão do dinheiro). */
  S.breakup = function (p, silent) {
    const s = MV.state;
    if (p.rel === 'conjuge') {
      const half = s.money > 0 ? Math.round(s.money / 2) : 0;
      s.money -= half;
      E.count('divorcios');
      p.wasMarried = true;
      p.rel = 'ex';
      E.addRel(p, -30);
      if (!silent) E.log('Me divorciei de ' + p.first + '. Dividimos os bens: perdi ' + E.money(half) + '.', 'bad');
      else if (half) E.log('No divórcio, dividimos os bens: perdi ' + E.money(half) + '.', 'bad');
    } else {
      p.rel = 'ex';
      E.addRel(p, -20);
      if (!silent) E.log('Terminei meu namoro com ' + p.first + '.', 'bad');
    }
  };

  /* ---------------------------------------------------------------------
     Passagem do ano
     --------------------------------------------------------------------- */
  S.yearly = function (s) {
    const close = { mae: 1, pai: 1, irmao: 1, filho: 1, conjuge: 1, parceiro: 1 };
    s.people.forEach(p => {
      if (!p.alive) return;
      p.age++;
      // Morte
      let dies = false;
      if (p.rel === 'pet') dies = p.age >= p.lifespan;
      else dies = R.chance(MV.sys.health.baseMortality(p.age) * 1.25);
      if (dies) { S.die(p); return; }
      // Desgaste natural do relacionamento
      const decay = p.rel === 'pet' ? R.int(0, 2) : close[p.rel] ? R.int(0, 3) : R.int(1, 5);
      E.addRel(p, -decay);
      if ((p.rel === 'amigo' || p.rel === 'famoso') && p.relation <= 5) {
        p.alive = false; p.gone = true;
        E.log('Perdi o contato com ' + p.first + '. A amizade esfriou.', 'neutral');
      } else if (p.rel === 'amante' && p.relation <= 10) {
        p.rel = 'ex';
        E.log(p.first + ' cansou de ser segredo e terminou nosso caso.', 'bad');
      } else if (p.rel === 'parceiro' && p.relation <= 10) {
        S.breakup(p, true);
        E.log(p.first + ' terminou comigo. Disse que "não estava mais dando certo".', 'bad');
        E.addStat('felicidade', -8);
      } else if (p.rel === 'conjuge' && p.relation <= 6) {
        E.log(p.first + ' pediu o divórcio.', 'bad');
        S.breakup(p, true);
        E.addStat('felicidade', -12);
      }
      if (p.rel === 'filho' && p.age === 18) E.log((p.g === 'F' ? 'Minha filha ' : 'Meu filho ') + p.first + ' completou 18 anos!', 'good');
      if (p.rel === 'filho' && p.age >= 6 && p.age <= 17 && !p.adopted) { /* criança cresce */ }
    });
    // Remove amizades que acabaram (mantém falecidos para o histórico)
    s.people = s.people.filter(p => !p.gone);
    S.yearlyAffairs(s);
  };

  /* ---------------------------------------------------------------------
     Traição: casos secretos podem ser descobertos; o parceiro também
     pode trair você.
     --------------------------------------------------------------------- */
  S.partner = () => E.find(p => p.rel === 'parceiro' || p.rel === 'conjuge');
  /** Nome curto; famosos usam nome completo ("MC Tufão", "Lívia Montenegro"). */
  S.nm = p => (p.celebId ? p.first + ' ' + p.last : p.first);

  /** O parceiro descobre o caso com a pessoa "lover". */
  S.discover = function (lover, partner) {
    const s = MV.state;
    partner = partner || S.partner();
    if (!partner) return null;
    E.addRel(partner, -R.int(30, 50));
    E.addStat('felicidade', -6);
    const ends = partner.relation < 30 || R.chance(0.5);
    let t;
    if (ends) {
      const wasMarried = partner.rel === 'conjuge';
      S.breakup(partner, true);
      t = partner.first + ' descobriu meu caso com ' + S.nm(lover) + (wasMarried ? ' e pediu o divórcio. 💔' : ' e terminou comigo. 💔');
    } else {
      if (lover.rel === 'amante') lover.rel = 'ex';
      t = partner.first + ' descobriu meu caso com ' + S.nm(lover) + '. Me deu uma última chance, mas tive que terminar o caso.';
    }
    E.log(t, 'bad');
    return { text: t, ended: ends };
  };

  S.yearlyAffairs = function (s) {
    if (s.crime.prison) return;
    const partner = S.partner();
    s.people.filter(p => p.alive && p.rel === 'amante').forEach(p => {
      if (!partner) {
        p.rel = 'parceiro'; p.since = s.char.age;
        E.log('Agora que estou solteir' + (s.char.g === 'F' ? 'a' : 'o') + ', assumi o namoro com ' + S.nm(p) + '.', 'good');
        return;
      }
      const years = s.char.age - (p.affairSince || s.char.age);
      if (partner.alive && R.chance(E.clamp(0.12 + years * 0.05 - (s.stats.inteligencia - 50) / 400, 0.05, 0.6))) S.discover(p, partner);
    });
    // O parceiro trai você
    const pt = S.partner();
    if (pt && s.char.age >= 18 && R.chance(0.02 + (pt.relation < 40 ? 0.04 : 0))) {
      const rival = E.makeName(R.chance(0.5) ? 'M' : 'F');
      E.runEvent({
        id: 'dyn_traido', icon: '💔',
        text: 'Descobri que ' + E.describe(pt) + ' estava me traindo com ' + rival.first + '!',
        choices: [
          { t: 'Perdoar', out: [{ run: () => {
            if (!pt.alive || (pt.rel !== 'parceiro' && pt.rel !== 'conjuge')) return { text: 'Já não importa mais.', tone: 'neutral' };
            E.addRel(pt, -15); E.addStat('felicidade', -6); E.addStat('karma', 2);
            return { text: 'Perdoei ' + pt.first + '. Doeu, mas decidi tentar de novo.', tone: 'neutral', chips: [E.chipStat('felicidade', -6)] };
          } }] },
          { t: 'Terminar tudo', out: [{ run: () => {
            if (!pt.alive || (pt.rel !== 'parceiro' && pt.rel !== 'conjuge')) return { text: 'Já não importa mais.', tone: 'neutral' };
            S.breakup(pt, true); E.addStat('felicidade', -8);
            return { text: 'Terminei com ' + pt.first + '. Traição eu não aceito!', tone: 'bad', chips: [E.chipStat('felicidade', -8)] };
          } }] },
          { t: 'Dar o troco com um caso', out: [{ run: () => {
            if (!pt.alive || (pt.rel !== 'parceiro' && pt.rel !== 'conjuge')) return { text: 'Já não importa mais.', tone: 'neutral' };
            const p = S.addFriend();
            p.rel = 'amante'; p.affairSince = s.char.age; p.relation = R.int(55, 75);
            if (p.age < 18) p.age = 18 + R.int(0, 10);
            E.count('traicoes'); E.addStat('karma', -4); E.addRel(pt, -10);
            return { text: 'Dei o troco: comecei um caso com ' + p.first + '. 😈', tone: 'neutral', chips: [{ t: '🔥 Caso secreto', c: 'bad' }] };
          } }] }
        ]
      });
    }
  };

  /** Uma pessoa faleceu. */
  S.die = function (p) {
    const s = MV.state;
    p.alive = false;
    p.deathAge = p.age;
    const desc = E.describe(p);
    const loss = { mae: 15, pai: 15, conjuge: 22, parceiro: 18, filho: 30, irmao: 12, amigo: 6, pet: 8 }[p.rel] || 4;
    E.addStat('felicidade', -R.int(Math.round(loss * 0.6), loss));
    if (p.rel === 'pet') E.log(desc.charAt(0).toUpperCase() + desc.slice(1) + ' partiu aos ' + p.age + ' anos. Que saudade.', 'bad');
    else E.log(desc.charAt(0).toUpperCase() + desc.slice(1) + ' faleceu aos ' + p.age + ' anos. 🕊️', 'bad');
    if (p.rel === 'conjuge') s.flags.viuvo = true;
    // Herança dos pais
    if ((p.rel === 'mae' || p.rel === 'pai') && s.char.age >= 16) {
      const amount = E.base(R.int(0, s.family.wealth * s.family.wealth * 4000));
      if (amount > 0) {
        s.money += amount;
        E.log('Recebi ' + E.money(amount) + ' de herança.', 'money');
      }
    }
  };

  /* ---------------------------------------------------------------------
     Interface
     --------------------------------------------------------------------- */
  S.icon = function (p) {
    if (p.rel === 'pet') return p.icon || '🐾';
    if (!p.alive) return '🪦';
    const F = p.g === 'F';
    if (p.age < 3) return '👶';
    if (p.age < 13) return F ? '👧' : '👦';
    if (p.age < 18) return F ? '👱‍♀️' : '🧑';
    if (p.age < 60) return F ? '👩' : '👨';
    return F ? '👵' : '👴';
  };

  function personRow(p) {
    const sub = E.relLabel(p) + ' · ' + p.age + (p.age === 1 ? ' ano' : ' anos') + (p.job && p.rel !== 'pet' ? ' · ' + U().esc(p.job) : '');
    return U().row({
      icon: S.icon(p), title: U().esc(p.first + (p.last ? ' ' + p.last : '')), sub,
      act: 'relOpen', arg: p.id, right: p.alive ? U().miniBar(p.relation) : '🕊️'
    });
  }
  const U = () => MV.ui;

  S.render = function () {
    const s = MV.state;
    const alive = s.people.filter(p => p.alive);
    const grp = (title, f) => {
      const list = alive.filter(f);
      return list.length ? U().section(title) + list.map(personRow).join('') : '';
    };
    let h = '';
    h += grp('Família', p => p.rel === 'mae' || p.rel === 'pai' || p.rel === 'irmao');
    h += grp('Amor', p => p.rel === 'parceiro' || p.rel === 'conjuge');
    h += grp('Casos secretos 🤫', p => p.rel === 'amante');
    h += grp('Filhos', p => p.rel === 'filho');
    h += grp('Amigos', p => p.rel === 'amigo');
    h += grp('Famosos ⭐', p => p.rel === 'famoso');
    h += grp('Pets', p => p.rel === 'pet');
    h += grp('Ex-relacionamentos', p => p.rel === 'ex');
    if (!alive.length) h += U().note('Ninguém por aqui... Que tal fazer amizades?');
    const dead = s.people.filter(p => !p.alive);
    if (dead.length) h += U().section('Em memória') + dead.map(personRow).join('');
    return h;
  };

  S.renderPerson = function (id) {
    const s = MV.state;
    const p = s.people.find(x => x.id === +id);
    if (!p) return U().note('Essa pessoa não está mais na sua vida.');
    const esc = U().esc;
    let h = '<div class="person-card"><div class="p-ic">' + S.icon(p) + '</div><div>' +
      '<div class="p-name">' + esc(p.first + (p.last ? ' ' + p.last : '')) + '</div>' +
      '<div class="p-sub">' + E.relLabel(p) + ' · ' + p.age + ' anos' + (p.alive ? '' : ' · falecid' + (p.g === 'F' ? 'a' : 'o')) + '</div>' +
      (p.job && p.rel !== 'pet' ? '<div class="p-sub">💼 ' + esc(p.job) + '</div>' : '') +
      (p.rel !== 'pet' ? '<div class="p-sub">🎭 ' + esc(p.pers) + '</div>' : '') +
      '</div></div>';
    if (!p.alive) return h + U().note('Descanse em paz. 🕊️');
    h += '<div class="rel-bar"><span>Relacionamento</span>' + U().miniBar(p.relation) + '<b>' + p.relation + '%</b></div>';
    h += U().section('Ações');
    ACTS.forEach(a => {
      if (!a.ok(p, s)) return;
      const key = 'rel:' + p.id + ':' + a.id;
      let lock = null;
      if (s.yearActions[key]) lock = 'Você já fez isso este ano.';
      else if (s.crime.prison && a.id !== 'conversar') lock = 'Na prisão, só dá para conversar nas visitas.';
      else if (a.minAge && s.char.age < a.minAge) lock = 'Disponível a partir dos ' + a.minAge + ' anos.';
      h += U().row({ icon: a.icon, title: a.label, sub: a.sub, act: 'relDo', arg: p.id + '|' + a.id, lock });
    });
    return h;
  };

  const notPet = p => p.rel !== 'pet';
  const ACTS = [
    { id: 'conversar', icon: '💬', label: 'Conversar', ok: notPet },
    { id: 'tempo', icon: '🕒', label: 'Passar tempo juntos', ok: () => true },
    { id: 'presente', icon: '🎁', label: 'Dar um presente', ok: notPet, minAge: 5 },
    { id: 'elogiar', icon: '🌟', label: 'Fazer um elogio', ok: notPet },
    { id: 'discutir', icon: '😤', label: 'Discutir', ok: notPet },
    { id: 'insultar', icon: '🤬', label: 'Insultar', ok: notPet },
    { id: 'dinheiro', icon: '💸', label: 'Pedir dinheiro', ok: p => ['mae', 'pai', 'conjuge', 'parceiro', 'irmao'].indexOf(p.rel) >= 0 || (p.rel === 'filho' && p.age >= 18), minAge: 5 },
    { id: 'brincar', icon: '🎾', label: 'Brincar', ok: p => p.rel === 'pet' },
    { id: 'vet', icon: '🩺', label: 'Levar ao veterinário', sub: 'Pode aumentar a vida do pet', ok: p => p.rel === 'pet', minAge: 10 },
    { id: 'casar', icon: '💍', label: 'Pedir em casamento', ok: p => p.rel === 'parceiro', minAge: 18 },
    { id: 'filho', icon: '👶', label: 'Tentar ter um filho', ok: p => p.rel === 'parceiro' || p.rel === 'conjuge', minAge: 18 },
    { id: 'terminar', icon: '💔', label: 'Terminar o namoro', ok: p => p.rel === 'parceiro' },
    { id: 'divorciar', icon: '📝', label: 'Pedir divórcio', ok: p => p.rel === 'conjuge' },
    { id: 'reatar', icon: '🔁', label: 'Tentar reatar', ok: p => p.rel === 'ex', minAge: 14 },
    // Famosos
    { id: 'foto', icon: '🤳', label: 'Pedir selfie e autógrafo', ok: p => p.rel === 'famoso' },
    { id: 'parceria', icon: '🤝', label: 'Propor uma parceria', sub: 'Filme, feat, campanha... dá fama', ok: p => p.rel === 'famoso' || (p.celebId && p.rel !== 'ex'), minAge: 14 },
    // Romance e traição
    { id: 'flertar', icon: '😘', label: 'Chamar para sair', sub: 'Pode virar namoro', ok: p => (p.rel === 'amigo' || p.rel === 'famoso') && p.age >= 14 && !S.partner(), minAge: 14 },
    { id: 'caso', icon: '🔥', label: 'Ter um caso', sub: 'Trair quem você namora... arriscado!', ok: p => (p.rel === 'amigo' || p.rel === 'famoso' || p.rel === 'ex') && p.age >= 18 && !!S.partner(), minAge: 18 },
    { id: 'assumir', icon: '💞', label: 'Largar tudo e assumir o caso', ok: p => p.rel === 'amante', minAge: 18 },
    { id: 'terminarCaso', icon: '🚫', label: 'Terminar o caso', ok: p => p.rel === 'amante' },
    // Lado sombrio
    { id: 'roubar', icon: '🫳', label: 'Roubar dinheiro escondido', ok: p => ['mae', 'pai', 'irmao', 'conjuge', 'parceiro', 'amigo', 'amante'].indexOf(p.rel) >= 0 || (p.rel === 'filho' && p.age >= 18), minAge: 8 },
    { id: 'agredir', icon: '👊', label: 'Partir para a briga', ok: notPet, minAge: 10 },
    { id: 'matar', icon: '🗡️', label: 'Tentar matar', sub: 'Crime gravíssimo. Pena de até 30 anos.', ok: notPet, minAge: 16 },
    { id: 'desfazer', icon: '🚪', label: 'Desfazer amizade', ok: p => p.rel === 'amigo' || p.rel === 'famoso' }
  ];

  const TEMPO = ['fomos ao cinema', 'tomamos sorvete na praça', 'jogamos cartas a tarde toda', 'fizemos um piquenique', 'maratonamos uma série', 'cozinhamos juntos', 'caminhamos no parque', 'fomos a um show'];

  /** Executa uma ação com uma pessoa. */
  S.act = function (id, actId) {
    const s = MV.state;
    const p = s.people.find(x => x.id === +id && x.alive);
    if (!p) return;
    const key = 'rel:' + p.id + ':' + actId;
    if (s.yearActions[key]) { U().toast('Você já fez isso este ano.'); return; }
    const def = ACTS.find(a => a.id === actId);
    if (!def || !def.ok(p, s)) return; // ação não disponível para essa pessoa
    const done = () => { s.yearActions[key] = true; };
    const name = S.nm(p);
    const fin = (text, chips, tone) => {
      E.log(text, tone);
      E.afterAction();
      U().result(text, chips, tone, name);
    };
    const rel = d => { E.addRel(p, d); return { t: (d > 0 ? '+' : '') + d + ' Relacionamento', c: d > 0 ? 'good' : 'bad' }; };

    switch (actId) {
      case 'conversar': {
        done();
        const d = R.int(2, 8);
        fin(R.pick(['Conversei com ' + name + ' sobre a vida.', 'Tive uma conversa longa e boa com ' + name + '.', 'Batemos papo, eu e ' + name + ', até perder a hora.']), [rel(d)], 'good');
        break;
      }
      case 'tempo': {
        done();
        const d = R.int(4, 12), f = R.int(1, 4);
        E.addStat('felicidade', f);
        const what = p.rel === 'pet' ? 'passeamos juntos pelo bairro' : R.pick(TEMPO);
        fin('Eu e ' + name + ' ' + what + '.', [rel(d), E.chipStat('felicidade', f)], 'good');
        break;
      }
      case 'presente': {
        const opts = [['Lembrancinha', 20, [2, 5]], ['Presente legal', 150, [5, 10]], ['Presente caro', 800, [10, 18]]];
        U().ask({
          icon: '🎁', title: 'Presente para ' + name, text: 'Quanto quer gastar?',
          options: opts.map(o => ({
            label: o[0], sub: E.money(E.base(o[1])), disabled: s.money < E.base(o[1]),
            fn: () => {
              done();
              s.money -= E.base(o[1]);
              const d = R.int(o[2][0], o[2][1]);
              fin('Dei um presente para ' + name + ' (' + o[0].toLowerCase() + ').', [rel(d), { t: '−' + E.money(E.base(o[1])), c: 'bad' }], 'good');
            }
          }))
        });
        break;
      }
      case 'elogiar': {
        done();
        if (R.chance(0.2)) fin('Elogiei ' + name + ', mas soou forçado.', [rel(-2)], 'neutral');
        else fin('Elogiei ' + name + ' e ganhei um sorriso enorme.', [rel(R.int(2, 7))], 'good');
        break;
      }
      case 'discutir': {
        done();
        const d = -R.int(5, 15);
        E.addStat('felicidade', -2);
        fin(R.chance(0.3) ? 'Discuti com ' + name + ' e, no fim, ganhei a discussão. Mas a que custo?' : 'Tive uma discussão feia com ' + name + '.', [rel(d), E.chipStat('felicidade', -2)], 'bad');
        break;
      }
      case 'insultar': {
        done();
        const d = -R.int(12, 25);
        E.addStat('karma', -3);
        fin('Insultei ' + name + '. Pegou mal.', [rel(d)], 'bad');
        break;
      }
      case 'dinheiro': {
        done();
        const wealth = (p.rel === 'mae' || p.rel === 'pai') ? s.family.wealth : 3;
        const chance = E.clamp(p.relation / 130 + wealth * 0.04 - (p.rel === 'irmao' ? 0.15 : 0), 0.05, 0.9);
        if (R.chance(chance)) {
          const base = s.char.age < 18 ? R.int(5, 20 * wealth) : R.int(100, 800 * wealth);
          const amount = E.base(base);
          s.money += amount;
          fin(name + ' me deu ' + E.money(amount) + '.', [{ t: '+' + E.money(amount), c: 'good' }, rel(-2)], 'money');
        } else {
          fin(name + ' recusou meu pedido de dinheiro.', [rel(-R.int(3, 8))], 'bad');
        }
        break;
      }
      case 'brincar': {
        done();
        E.addStat('felicidade', 3);
        fin('Brinquei com ' + name + ' até cansar.', [rel(R.int(5, 12)), E.chipStat('felicidade', 3)], 'good');
        break;
      }
      case 'vet': {
        const cost = E.base(100);
        if (s.money < cost) { U().toast('Você precisa de ' + E.money(cost) + '.'); return; }
        done();
        s.money -= cost;
        p.lifespan = (p.lifespan || 10) + (R.chance(0.6) ? 1 : 0);
        fin('Levei ' + name + ' ao veterinário. Está tudo em ordem!', [rel(3), { t: '−' + E.money(cost), c: 'bad' }], 'good');
        break;
      }
      case 'casar': {
        done();
        const years = s.char.age - (p.since || s.char.age);
        const chance = E.clamp(p.relation / 110 + years * 0.05 - 0.15, 0.05, 0.95);
        if (R.chance(chance)) {
          const opts = [['Cerimônia no cartório', 1000, 3], ['Festa para os amigos', 8000, 8], ['Festão dos sonhos', 30000, 14]];
          U().ask({
            icon: '💍', title: name + ' disse SIM!', text: 'Como vai ser o casamento?', cancel: false,
            options: opts.map(o => ({
              label: o[0], sub: E.money(E.base(o[1])), disabled: s.money < E.base(o[1]) && o[1] > 1000,
              fn: () => {
                s.money -= E.base(o[1]);
                S.marry(p);
                E.addStat('felicidade', o[2]);
                fin('Casei com ' + name + '! ' + o[0] + ' inesquecível. 💒', [E.chipStat('felicidade', o[2]), { t: '−' + E.money(E.base(o[1])), c: 'bad' }], 'good');
              }
            }))
          });
        } else {
          E.addStat('felicidade', -5);
          if (R.chance(0.3)) {
            S.breakup(p, true);
            fin(name + ' recusou o pedido e terminou comigo.', [E.chipStat('felicidade', -5), { t: '💔 Fim do namoro', c: 'bad' }], 'bad');
          } else fin(name + ' recusou o pedido: "ainda não estou pront' + (p.g === 'F' ? 'a' : 'o') + '".', [rel(-15), E.chipStat('felicidade', -5)], 'bad');
        }
        break;
      }
      case 'filho': {
        done();
        if (!S.fertileCouple()) {
          fin('Eu e ' + name + ' não podemos ter um filho biológico agora. Que tal adotar? (Atividades → Família)', [], 'neutral');
        } else if (R.chance(0.5)) {
          const kid = S.haveChild(p);
          E.addStat('felicidade', 10);
          fin('Nasceu ' + (kid.g === 'F' ? 'minha filha ' : 'meu filho ') + kid.first + '! 👶', [{ t: '👶 Nasceu!', c: 'good' }, E.chipStat('felicidade', 10)], 'good');
        } else {
          fin('Tentamos ter um bebê, mas não foi dessa vez.', [rel(2)], 'neutral');
        }
        break;
      }
      case 'terminar':
        U().confirm('Terminar o namoro com ' + name + '?', () => {
          done();
          S.breakup(p, true);
          E.addStat('felicidade', -4);
          fin('Terminei com ' + name + '.', [E.chipStat('felicidade', -4)], 'bad');
        }, 'Terminar', true);
        break;
      case 'divorciar':
        U().confirm('Pedir o divórcio de ' + name + '? Os bens em dinheiro serão divididos.', () => {
          done();
          S.breakup(p, true);
          E.addStat('felicidade', -6);
          fin('Me divorciei de ' + name + '.', [E.chipStat('felicidade', -6)], 'bad');
        }, 'Divorciar', true);
        break;
      case 'reatar': {
        done();
        if (E.find(x => x.rel === 'parceiro' || x.rel === 'conjuge')) { fin('Já estou num relacionamento. Melhor não.', [], 'neutral'); break; }
        if (R.chance(p.relation / 120)) {
          p.rel = 'parceiro'; p.since = s.char.age; p.relation = Math.max(p.relation, 60);
          fin('Eu e ' + name + ' voltamos!', [{ t: '❤️ Voltamos', c: 'good' }], 'good');
        } else fin(name + ' não quis voltar.', [rel(-5)], 'bad');
        break;
      }
      case 'foto': {
        done();
        E.addStat('felicidade', 4);
        fin(R.pick(['Pedi uma selfie para ' + name + ' e postei na hora. Bombou! 🤳', name + ' autografou minha camiseta. Nunca mais vou lavar.', 'Tirei foto com ' + name + '. Ainda não acredito!']), [E.chipStat('felicidade', 4), rel(R.int(1, 4))], 'good');
        break;
      }
      case 'parceria': {
        done();
        const ch = E.clamp(p.relation / 150 + s.fame / 150 + (s.job && E.jobData(s.job.id).special ? 0.15 : 0) - 0.1, 0.05, 0.85);
        if (R.chance(ch)) {
          const gain = R.int(3, 8);
          s.fame = E.clamp(s.fame + gain, 0, 100);
          const cash = E.base(R.int(500, 4000) * (1 + s.fame / 40));
          s.money += cash;
          const what = p.area === 'musico' ? 'gravamos uma música juntos' : p.area === 'ator' ? 'fizemos uma cena juntos num filme' : p.area === 'atleta' ? 'estrelamos juntos uma campanha de tênis' : 'fizemos um vídeo juntos que viralizou';
          fin('Eu e ' + name + ' ' + what + '! 🌟', [{ t: '+' + gain + ' Fama', c: 'good' }, { t: '+' + E.money(cash), c: 'good' }, rel(R.int(3, 8))], 'good');
        } else fin(name + ' disse que a agenda está lotada. "Quem sabe ano que vem!"', [rel(-R.int(1, 4))], 'neutral');
        break;
      }
      case 'flertar': {
        done();
        const famous = p.rel === 'famoso';
        const ch = E.clamp(p.relation / 160 + (s.stats.aparencia - 50) / 140 + (famous ? s.fame / 200 - 0.15 : 0.05), 0.04, 0.85);
        if (R.chance(ch)) {
          p.rel = 'parceiro'; p.since = s.char.age;
          E.addRel(p, 10);
          E.addStat('felicidade', 8);
          const chips = [{ t: '❤️ Namorando', c: 'good' }, E.chipStat('felicidade', 8)];
          if (famous) { s.fame = E.clamp(s.fame + 5, 0, 100); E.count('namoroFamoso'); chips.push({ t: '+5 Fama', c: 'good' }); }
          fin('Chamei ' + name + ' para sair e... deu match! Estamos namorando. 💘' + (famous ? ' As revistas piraram!' : ''), chips, 'good');
        } else {
          E.addStat('felicidade', -3);
          fin(name + ' disse que me vê só como amig' + (s.char.g === 'F' ? 'a' : 'o') + '. Ai.', [rel(-R.int(3, 8)), E.chipStat('felicidade', -3)], 'bad');
        }
        break;
      }
      case 'caso': {
        const partner = S.partner();
        if (!partner) { U().toast('Você não está num relacionamento.'); return; }
        U().confirm('Ter um caso com ' + name + '? Se ' + partner.first + ' descobrir, pode ser o fim.', () => {
          done();
          const ch = E.clamp(p.relation / 140 + (s.stats.aparencia - 50) / 150 + (p.rel === 'ex' ? 0.1 : 0) - (p.rel === 'famoso' ? 0.1 : 0), 0.05, 0.85);
          E.addStat('karma', -5);
          if (R.chance(ch)) {
            p.rel = 'amante'; p.affairSince = s.char.age;
            E.addRel(p, 10);
            E.addStat('felicidade', 4);
            E.count('traicoes');
            if (p.celebId) E.count('namoroFamoso');
            if (R.chance(0.15)) {
              const d = S.discover(p, partner);
              fin('Comecei um caso com ' + name + '... e fui pego' + (s.char.g === 'F' ? 'a' : '') + ' no mesmo dia! ' + d.text, [{ t: '💔 Flagrante', c: 'bad' }], 'bad');
            } else fin('Comecei um caso secreto com ' + name + '. Ninguém pode saber. 🤫', [{ t: '🔥 Caso secreto', c: 'bad' }, E.chipStat('felicidade', 4)], 'neutral');
          } else {
            E.addRel(p, -10);
            if (R.chance(0.3)) {
              const d = S.discover(p, partner);
              fin(name + ' recusou e ainda contou tudo para ' + partner.first + '! ' + d.text, [{ t: '💔 Exposto', c: 'bad' }], 'bad');
            } else fin('Dei em cima de ' + name + ', mas levei um fora: "você é comprometid' + (s.char.g === 'F' ? 'a' : 'o') + '!"', [rel(-10)], 'bad');
          }
        }, 'Ter o caso', true);
        break;
      }
      case 'assumir': {
        const partner = S.partner();
        U().confirm(partner ? 'Terminar com ' + partner.first + ' e assumir ' + name + '?' + (partner.rel === 'conjuge' ? ' O divórcio divide os bens.' : '') : 'Assumir o namoro com ' + name + '?', () => {
          done();
          if (partner) S.breakup(partner, true);
          p.rel = 'parceiro'; p.since = s.char.age;
          E.addRel(p, 15);
          E.addStat('felicidade', 3);
          fin((partner ? 'Larguei ' + partner.first + ' e ' : '') + 'assumi meu romance com ' + name + '. Sem mais segredos! 💞', [{ t: '❤️ Namorando', c: 'good' }], 'neutral');
        }, 'Assumir', true);
        break;
      }
      case 'terminarCaso': {
        done();
        p.rel = 'ex';
        E.addRel(p, -15);
        E.addStat('karma', 2);
        fin('Terminei o caso com ' + name + '. Melhor assim.', [rel(-15)], 'neutral');
        break;
      }
      case 'roubar': {
        done();
        E.addStat('karma', -4);
        E.count('crimes');
        const rich = (p.rel === 'mae' || p.rel === 'pai') ? s.family.wealth : 3;
        if (R.chance(E.clamp(0.55 + (s.stats.inteligencia - 50) / 200, 0.2, 0.85))) {
          const amount = E.base(s.char.age < 18 ? R.int(5, 15 * rich) : R.int(80, 500 * rich));
          s.money += amount;
          fin('Peguei ' + E.money(amount) + ' da carteira de ' + name + ' sem ninguém ver. 🤫', [{ t: '+' + E.money(amount), c: 'good' }], 'neutral');
        } else fin(name + ' me pegou mexendo na carteira! Que vergonha.', [rel(-R.int(20, 35)), E.chipStat('karma', -4)], 'bad');
        break;
      }
      case 'agredir': {
        done();
        E.addStat('karma', -4);
        const win = R.chance(E.clamp(0.5 + (s.stats.saude - 50) / 150, 0.15, 0.85));
        const d = -R.int(20, 35);
        if (win) {
          E.addStat('felicidade', 1);
          fin('Parti para cima de ' + name + ' e levei a melhor na briga. Mas a amizade... já era.', [rel(d)], 'bad');
        } else {
          E.addStat('saude', -R.int(4, 9));
          fin('Arrumei briga com ' + name + ' e apanhei feio. 🤕', [rel(d), { t: 'Saúde ↓', c: 'bad' }], 'bad');
        }
        if (s.char.age >= 18 && R.chance(0.25)) {
          E.log(name + ' prestou queixa na polícia.', 'bad');
          // o julgamento abre depois que o pop-up do resultado for fechado
          U().enqueue(() => MV.sys.crime.trial({ name: 'Agressão', pena: [0, 2], fine: 2000 }));
        }
        if (p.rel === 'parceiro' || p.rel === 'conjuge' || p.rel === 'amante') {
          if (R.chance(0.6)) { if (p.rel === 'amante') p.rel = 'ex'; else S.breakup(p, true); E.log(name + ' terminou tudo comigo depois da briga.', 'bad'); }
        }
        break;
      }
      case 'matar': {
        const fee = E.base(20000);
        const methods = [
          { label: '🧪 Veneno no café', sub: 'Depende da sua inteligência', ok: 0.35 + (s.stats.inteligencia - 50) / 150, caught: 0.4 - (s.stats.inteligencia - 50) / 250 },
          { label: '🧗 "Acidente" numa trilha', sub: 'Depende da sua saúde', ok: 0.4 + (s.stats.saude - 50) / 150, caught: 0.45 },
          { label: '🕴️ Contratar um matador', sub: E.money(fee), cost: fee, ok: 0.65, caught: 0.3 }
        ];
        U().ask({
          icon: '🗡️', title: 'Tentar matar ' + name,
          text: 'Tem certeza? Se for pego' + (s.char.g === 'F' ? 'a' : '') + ', a pena é pesada. Escolha o método:',
          options: methods.map(m => ({
            label: m.label, sub: m.sub, disabled: !!m.cost && s.money < m.cost,
            fn: () => {
              done();
              if (m.cost) s.money -= m.cost;
              E.count('crimes');
              E.addStat('karma', -30);
              const success = R.chance(E.clamp(m.ok, 0.08, 0.85));
              const undercover = m.cost && R.chance(0.15);
              const caught = undercover || R.chance(E.clamp(m.caught + (success ? 0 : 0.2) + s.crime.record.length * 0.03, 0.1, 0.9));
              const o = s.char.g === 'F' ? 'a' : 'o';
              if (success) {
                p.alive = false; p.deathAge = p.age; p.killed = true;
                E.count('assassinatos');
                if (p.rel === 'conjuge') s.flags.viuvo = true;
                E.log(E.describe(p).charAt(0).toUpperCase() + E.describe(p).slice(1) + ' morreu em circunstâncias misteriosas. 🕵️', 'death');
              } else {
                p.relation = 0;
                if (p.rel === 'parceiro' || p.rel === 'conjuge') S.breakup(p, true);
                else if (p.rel === 'amante') p.rel = 'ex';
                E.log('Tentei acabar com ' + name + ', mas ' + (p.g === 'F' ? 'ela' : 'ele') + ' sobreviveu... e desconfia de mim.', 'bad');
              }
              if (caught) {
                E.log(undercover ? 'O "matador" era policial disfarçado! Fui pres' + o + ' na hora. 🚓' : 'A polícia investigou e chegou até mim. Fui pres' + o + '! 🚓', 'bad');
                MV.sys.crime.trial(success ? { name: 'Homicídio', pena: [15, 30], fine: 0, absolve: 0.45 } : { name: 'Tentativa de homicídio', pena: [5, 12], fine: 0, absolve: 0.6 });
                U().backSheet();
                return;
              }
              if (success) E.count('assassinatosImpunes');
              E.addStat('felicidade', -R.int(2, 6));
              const t = success ? name + ' morreu em circunstâncias misteriosas. A polícia arquivou o caso. 🕵️' : name + ' sobreviveu, mas ninguém conseguiu provar nada contra mim.';
              E.afterAction();
              U().result(t, [{ t: '☯️ Karma despencou', c: 'bad' }], success ? 'bad' : 'neutral', success ? 'Crime perfeito?' : 'Deu errado');
              if (success) U().backSheet();
            }
          }))
        });
        break;
      }
      case 'desfazer':
        U().confirm('Desfazer a amizade com ' + name + '?', () => {
          s.people = s.people.filter(x => x !== p);
          fin('Desfiz a amizade com ' + name + '.', [], 'neutral');
          U().backSheet();
        }, 'Desfazer', true);
        break;
    }
  };

  /* ---------------------------------------------------------------------
     Ações registradas
     --------------------------------------------------------------------- */
  MV.actions.relOpen = function (id) {
    const p = MV.state.people.find(x => x.id === +id);
    if (!p) return;
    U().openSheet(S.nm(p), () => S.renderPerson(id));
  };
  MV.actions.relDo = function (arg) {
    const [id, act] = String(arg).split('|');
    S.act(id, act);
  };
})();
