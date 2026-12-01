/* =========================================================================
   Mil Vidas — systems/relations.js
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
      if (p.rel === 'amigo' && p.relation <= 5) {
        p.alive = false; p.gone = true;
        E.log('Perdi o contato com ' + p.first + '. A amizade esfriou.', 'neutral');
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
    h += grp('Filhos', p => p.rel === 'filho');
    h += grp('Amigos', p => p.rel === 'amigo');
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
    { id: 'desfazer', icon: '🚪', label: 'Desfazer amizade', ok: p => p.rel === 'amigo' }
  ];

  const TEMPO = ['fomos ao cinema', 'tomamos sorvete na praça', 'jogamos cartas a tarde toda', 'fizemos um piquenique', 'maratonamos uma série', 'cozinhamos juntos', 'caminhamos no parque', 'fomos a um show'];

  /** Executa uma ação com uma pessoa. */
  S.act = function (id, actId) {
    const s = MV.state;
    const p = s.people.find(x => x.id === +id && x.alive);
    if (!p) return;
    const key = 'rel:' + p.id + ':' + actId;
    if (s.yearActions[key]) { U().toast('Você já fez isso este ano.'); return; }
    const done = () => { s.yearActions[key] = true; };
    const name = p.first;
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
    U().openSheet(p.first, () => S.renderPerson(id));
  };
  MV.actions.relDo = function (arg) {
    const [id, act] = String(arg).split('|');
    S.act(id, act);
  };
})();
