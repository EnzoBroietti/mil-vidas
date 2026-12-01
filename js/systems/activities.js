/* =========================================================================
   Mil Vidas — systems/activities.js
   Academia, meditação, biblioteca, viagens, festas, aplicativo de namoro,
   loteria, cassino, salão, cirurgias estéticas, adoção de pets e crianças.
   Também dá acesso aos painéis de Saúde e Crime.
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const R = MV.rng;
  const E = MV.engine;
  const A = MV.sys.activities = {};
  const U = () => MV.ui;
  const o = () => (MV.state.char.g === 'F' ? 'a' : 'o');

  /* Lista de atividades: id, seção, ícone, rótulo, descrição, idade mínima, custo base. */
  const LIST = [
    { id: 'academia', sec: 'Corpo e mente', icon: '🏋️', label: 'Academia', sub: 'Saúde e aparência', min: 12, cost: 30 },
    { id: 'meditar', sec: 'Corpo e mente', icon: '🧘', label: 'Meditação', sub: 'Felicidade e paz interior', min: 8 },
    { id: 'biblioteca', sec: 'Corpo e mente', icon: '📚', label: 'Biblioteca', sub: 'Inteligência', min: 6 },
    { id: 'saude', sec: 'Corpo e mente', icon: '🩺', label: 'Saúde e médico', sub: 'Doenças, tratamentos e check-up', min: 0, open: 'healthOpen' },
    { id: 'viagem', sec: 'Lazer', icon: '✈️', label: 'Viajar', sub: 'Conhecer o mundo', min: 0, open: 'actTrips' },
    { id: 'festa', sec: 'Lazer', icon: '🎉', label: 'Ir a uma festa', sub: 'Diversão (e confusão)', min: 14 },
    { id: 'app', sec: 'Amor', icon: '📱', label: 'Aplicativo de namoro', sub: 'Encontre alguém especial', min: 18 },
    { id: 'paquerar', sec: 'Amor', icon: '😉', label: 'Sair para paquerar', sub: 'Ao vivo e a cores', min: 15 },
    { id: 'loteria', sec: 'Sorte', icon: '🎟️', label: 'Jogar na loteria', sub: 'Até 3 bilhetes por ano', min: 18, cost: 5, max: 3 },
    { id: 'cassino', sec: 'Sorte', icon: '🎰', label: 'Cassino', sub: 'A casa sempre ganha... quase', min: 18, max: 3 },
    { id: 'salao', sec: 'Aparência', icon: '💇', label: 'Salão de beleza', sub: 'Um trato no visual', min: 10, cost: 50 },
    { id: 'cirurgia', sec: 'Aparência', icon: '💉', label: 'Cirurgia estética', sub: 'Resultado não garantido', min: 18, cost: 5000 },
    { id: 'pet', sec: 'Família', icon: '🐾', label: 'Adotar um pet', sub: 'Um amigo de quatro patas (ou asas)', min: 6, open: 'actPets' },
    { id: 'adotar', sec: 'Família', icon: '🤲', label: 'Adotar uma criança', sub: 'Exige estabilidade', min: 25, cost: 5000 },
    { id: 'crime', sec: 'Lado sombrio', icon: '🦹', label: 'Crime', sub: 'Pequenos delitos e grandes problemas', min: 8, open: 'crimeOpen' }
  ];

  const key = id => 'act:' + id;
  const used = id => MV.state.yearActions[key(id)] || 0;

  A.lockReason = function (a) {
    const s = MV.state;
    if (s.char.age < a.min) return 'Disponível a partir dos ' + a.min + ' anos.';
    if (a.open) return null;
    if (used(a.id) >= (a.max || 1)) return 'Você já fez isso este ano.';
    return null;
  };

  A.render = function () {
    const s = MV.state;
    const u = U();
    if (s.crime.prison) {
      return u.note('Na prisão as atividades são limitadas. ⛓️') + MV.sys.crime.renderPrison() +
        u.section('Saúde') + u.row({ icon: '🩺', title: 'Enfermaria da prisão', sub: 'Doenças e cuidados', act: 'healthOpen' });
    }
    let h = '', sec = '';
    LIST.forEach(a => {
      if (a.sec !== sec) { sec = a.sec; h += u.section(sec); }
      const lock = A.lockReason(a);
      let sub = a.sub;
      if (a.cost) sub += ' · ' + (s.char.age < 18 && a.id === 'academia' ? 'pago pelos pais' : E.money(E.base(a.cost)));
      h += u.row({ icon: a.icon, title: a.label, sub, act: a.open || 'actDo', arg: a.id, lock });
    });
    return h;
  };

  /* ---------------------------------------------------------------------
     Execução das atividades simples
     --------------------------------------------------------------------- */
  A.act = function (id) {
    const s = MV.state;
    const a = LIST.find(x => x.id === id);
    if (!a) return;
    const why = A.lockReason(a);
    if (why) { U().toast(why); return; }
    const cost = a.cost ? (s.char.age < 18 && id === 'academia' ? 0 : E.base(a.cost)) : 0;
    if (cost && s.money < cost) { U().toast('Dinheiro insuficiente (' + E.money(cost) + ').'); return; }
    const mark = () => { s.yearActions[key(id)] = used(id) + 1; };
    const pay = () => { if (cost) s.money -= cost; return cost ? [{ t: '−' + E.money(cost), c: 'bad' }] : []; };
    const st = (k, d) => { E.addStat(k, d); return E.chipStat(k, d); };
    const fin = (t, chips, tone, title) => { E.log(t, tone); E.afterAction(); U().result(t, chips, tone, title || a.label); };

    switch (id) {
      case 'academia': {
        mark(); const c = pay(); E.count('academia');
        fin(R.pick(['Malhei pesado na academia o ano todo.', 'Virei frequentador' + (o() === 'a' ? 'a' : '') + ' assídu' + o() + ' da academia.', 'Fiz aulas de spinning e quase morri, mas voltei.']),
          [st('saude', R.int(2, 5)), st('aparencia', R.int(1, 3))].concat(c), 'good');
        break;
      }
      case 'meditar':
        mark(); E.addStat('karma', 1);
        fin('Meditei todos os dias. Ommmm.', [st('felicidade', R.int(3, 6)), st('saude', 1)], 'good');
        break;
      case 'biblioteca':
        mark(); E.count('biblioteca');
        fin(R.pick(['Li uma pilha de livros na biblioteca.', 'Passei tardes na biblioteca lendo de tudo.', 'Devorei uma coleção inteira de clássicos.']), [st('inteligencia', R.int(2, 5))], 'good');
        break;
      case 'festa': {
        mark();
        const r = R.next();
        if (r < 0.4) fin('Fui a uma festa incrível e dancei até o sol nascer.', [st('felicidade', R.int(4, 8))], 'good');
        else if (r < 0.6) { const p = MV.sys.relations.addFriend(); fin('Na festa, fiz amizade com ' + p.first + '.', [st('felicidade', 4), { t: '🤝 Nova amizade', c: 'good' }], 'good'); }
        else if (r < 0.75 && !E.find(p => p.rel === 'parceiro' || p.rel === 'conjuge') && R.chance(0.5)) {
          const p = MV.sys.relations.addPartner(null);
          fin('Conheci ' + p.first + ' na festa e começamos a namorar! 💘', [st('felicidade', 8), { t: '❤️ Novo amor', c: 'good' }], 'good');
        } else if (r < 0.9 && s.char.age >= 16) fin('Exagerei na festa e acordei com uma ressaca monumental.', [st('saude', -3), st('felicidade', 1)], 'bad');
        else fin('A festa acabou cedo: os vizinhos chamaram a polícia por causa do som.', [st('felicidade', -2)], 'neutral');
        break;
      }
      case 'paquerar': {
        mark();
        if (E.find(p => p.rel === 'parceiro' || p.rel === 'conjuge')) {
          E.addStat('karma', -2);
          fin('Saí para paquerar mesmo estando comprometid' + o() + '. Me senti culpad' + o() + '.', [st('felicidade', -2)], 'bad');
          break;
        }
        const ch = E.clamp(0.25 + (s.stats.aparencia - 50) / 120 + (s.stats.felicidade - 50) / 300, 0.05, 0.85);
        if (R.chance(ch)) {
          const p = MV.sys.relations.addPartner(null);
          fin('Saí para paquerar e conheci ' + p.first + '. Estamos namorando! 💘', [st('felicidade', 8), { t: '❤️ Novo amor', c: 'good' }], 'good');
        } else fin(R.pick(['Saí para paquerar e só levei fora.', 'Tentei uma cantada infalível. Falhou.', 'Paquerei a noite toda e voltei para casa sozinh' + o() + '.']), [st('felicidade', -3)], 'bad');
        break;
      }
      case 'app':
        if (E.find(p => p.rel === 'parceiro' || p.rel === 'conjuge')) { U().toast('Você já está num relacionamento.'); return; }
        mark();
        A.dating(0);
        break;
      case 'loteria': {
        mark(); const c = pay();
        const r = R.next();
        if (r < 0.0008) {
          const prize = E.base(R.int(500000, 5000000));
          s.money += prize; s.flags.loteria = true;
          fin('GANHEI NA LOTERIA! O prêmio foi de ' + E.money(prize) + '! 🤑🎉', [{ t: '+' + E.money(prize), c: 'good' }, st('felicidade', 30)], 'good', 'Loteria');
        } else if (r < 0.03) {
          const prize = E.base(R.int(10, 600));
          s.money += prize;
          fin('Acertei alguns números na loteria e ganhei ' + E.money(prize) + '.', [{ t: '+' + E.money(prize), c: 'good' }, st('felicidade', 3)], 'money', 'Loteria');
        } else fin('Joguei na loteria e não acertei nada. Quem sabe na próxima.', c, 'neutral', 'Loteria');
        break;
      }
      case 'cassino':
        A.casino();
        break;
      case 'salao': {
        mark(); const c = pay();
        fin('Dei um trato no visual no salão.', [st('aparencia', R.int(1, 3)), st('felicidade', 2)].concat(c), 'good');
        break;
      }
      case 'cirurgia':
        U().confirm('Fazer uma cirurgia estética por ' + E.money(cost) + '? O resultado pode não sair como o esperado.', () => {
          mark(); const c = pay(); E.count('cirurgias');
          if (R.chance(0.7)) fin('Fiz uma cirurgia estética e adorei o resultado! 💅', [st('aparencia', R.int(8, 15)), st('felicidade', 5)].concat(c), 'good', 'Cirurgia');
          else fin('A cirurgia estética deu errado. Fiquei parecendo outra pessoa (e não no bom sentido).', [st('aparencia', -R.int(5, 12)), st('felicidade', -8), st('saude', -3)].concat(c), 'bad', 'Cirurgia');
        }, 'Fazer cirurgia');
        break;
      case 'adotar': {
        if (s.money < cost) { U().toast('O processo custa ' + E.money(cost) + '.'); return; }
        const married = !!E.find('conjuge');
        const ch = E.clamp(0.35 + (s.stats.karma - 50) / 100 + (married ? 0.25 : 0) + (s.job ? 0.1 : -0.1) - (s.crime.record.length ? 0.3 : 0), 0.03, 0.95);
        U().confirm('Entrar na fila de adoção? O processo custa ' + E.money(cost) + '. Chance de aprovação: ~' + Math.round(ch * 100) + '%.', () => {
          mark(); const c = pay();
          if (R.chance(ch)) {
            const kid = MV.sys.relations.haveChild(E.find('conjuge'), true, R.int(0, 10));
            fin('Adotei ' + kid.first + ', de ' + kid.age + (kid.age === 1 ? ' ano' : ' anos') + '. Nossa família cresceu! 🤲', [{ t: '👶 Novo membro', c: 'good' }, st('felicidade', 12)].concat(c), 'good', 'Adoção');
          } else fin('Meu pedido de adoção foi negado desta vez.', [st('felicidade', -5)].concat(c), 'bad', 'Adoção');
        }, 'Adotar');
        break;
      }
    }
  };

  /* ---------------------------------------------------------------------
     Aplicativo de namoro: até 3 perfis por uso
     --------------------------------------------------------------------- */
  A.dating = function (n) {
    const s = MV.state;
    if (n >= 3) {
      const t = 'Passei a noite deslizando perfis no aplicativo, sem match.';
      E.log(t, 'neutral'); E.afterAction();
      U().result(t, [], 'neutral', 'Aplicativo de namoro');
      return;
    }
    const g = MV.sys.relations.prefGender();
    const nm = E.makeName(g);
    const cand = {
      first: nm.first, last: nm.last, g,
      age: Math.max(18, s.char.age + R.int(-7, 7)),
      looks: R.int(15, 98),
      job: E.g(R.pick(MV.data.npcJobs[R.pick(['low', 'mid', 'mid', 'high'])]), g),
      bio: R.pick(['Amo viajar e comer bem 🍕', 'Procuro alguém para dividir a pipoca 🍿', 'Pai/mãe de pet 🐶', 'Fã de trilhas e cachoeiras ⛰️', 'Se não gostar de café, nem chama ☕', 'Cozinho mal, mas danço bem 💃', 'Só respondo de noite 🌙', 'Leitor(a) compulsivo(a) 📚'])
    };
    const stars = '⭐'.repeat(Math.max(1, Math.round(cand.looks / 20)));
    U().ask({
      icon: g === 'F' ? '👩' : '👨', title: cand.first + ', ' + cand.age,
      text: cand.job + ' · Aparência ' + stars + '\n"' + cand.bio + '"',
      cancelLabel: 'Sair do aplicativo',
      options: [
        {
          label: '💚 Dar match', fn: () => {
            const ch = E.clamp(0.45 + (s.stats.aparencia - cand.looks) / 130, 0.08, 0.9);
            if (R.chance(ch)) {
              MV.sys.relations.addPartner(cand);
              E.addStat('felicidade', 8);
              const t = 'Dei match com ' + cand.first + ' no aplicativo. Marcamos um encontro e começamos a namorar! 💘';
              E.log(t, 'good'); E.afterAction();
              U().result(t, [{ t: '❤️ Novo amor', c: 'good' }, E.chipStat('felicidade', 8)], 'good', 'É um match!');
            } else {
              E.addStat('felicidade', -2);
              const t = 'Dei match em ' + cand.first + ', mas não fui correspondid' + o() + '.';
              E.log(t, 'neutral'); E.afterAction();
              U().result(t, [E.chipStat('felicidade', -2)], 'bad', 'Sem match');
            }
          }
        },
        { label: '➡️ Próximo perfil', fn: () => A.dating(n + 1) }
      ]
    });
  };

  /* ---------------------------------------------------------------------
     Cassino
     --------------------------------------------------------------------- */
  A.casino = function () {
    const s = MV.state;
    const min = E.base(10);
    if (s.money < min) { U().toast('Você precisa de pelo menos ' + E.money(min) + '.'); return; }
    const bets = [0.1, 0.25, 0.5].map(p => Math.max(min, Math.round(s.money * p)));
    U().ask({
      icon: '🎰', title: 'Cassino', text: 'Quanto apostar na roleta? (Chance de dobrar: 47%)',
      options: bets.map((b, i) => ({
        label: ['Aposta tímida', 'Aposta ousada', 'Tudo ou quase tudo'][i], sub: E.money(b), disabled: s.money < b,
        fn: () => {
          s.yearActions[key('cassino')] = used('cassino') + 1;
          const r = R.next();
          let t, chips, tone;
          if (r < 0.02) {
            const win = b * 10;
            s.money += win; s.flags.cassinoGrande = true;
            E.addStat('felicidade', 15);
            t = 'JACKPOT no cassino! Ganhei ' + E.money(win) + '! 🎰🎰🎰'; chips = [{ t: '+' + E.money(win), c: 'good' }]; tone = 'good';
          } else if (r < 0.47) {
            s.money += b;
            E.addStat('felicidade', 5);
            t = 'Ganhei ' + E.money(b) + ' na roleta!'; chips = [{ t: '+' + E.money(b), c: 'good' }]; tone = 'money';
          } else {
            s.money -= b;
            E.addStat('felicidade', -5);
            t = 'Perdi ' + E.money(b) + ' no cassino. A casa sempre ganha.'; chips = [{ t: '−' + E.money(b), c: 'bad' }]; tone = 'bad';
          }
          E.log(t, tone); E.afterAction();
          U().result(t, chips, tone, 'Cassino');
        }
      }))
    });
  };

  /* ---------------------------------------------------------------------
     Viagens
     --------------------------------------------------------------------- */
  A.renderTrips = function () {
    const s = MV.state;
    const u = U();
    const lock = s.yearActions[key('viagem')] ? 'Você já viajou este ano.' : null;
    if (s.char.age < 16) {
      return u.note('Antes dos 16, as viagens são com a família.') +
        u.row({ icon: '🚗', title: 'Viagem em família', sub: 'Pago pelos responsáveis', act: 'actTrip', arg: 'familia', lock });
    }
    return MV.data.trips.map(t => u.row({ icon: '🧳', title: t.name, sub: E.money(E.base(t.cost)), act: 'actTrip', arg: t.id, lock: lock || (s.money < E.base(t.cost) ? 'Dinheiro insuficiente.' : null) })).join('');
  };

  A.trip = function (id) {
    const s = MV.state;
    if (s.yearActions[key('viagem')]) { U().toast('Você já viajou este ano.'); return; }
    const st = (k, d) => { E.addStat(k, d); return E.chipStat(k, d); };
    if (id === 'familia') {
      s.yearActions[key('viagem')] = 1;
      E.count('viagens');
      ['mae', 'pai'].forEach(r => { const p = E.find(r); if (p) E.addRel(p, 3); });
      const t = R.pick(['Viajei com a família para a praia. Construí o maior castelo de areia da história.', 'Fomos de carro visitar parentes no interior. "Já chegamos?" — perguntei 400 vezes.', 'Viajamos para um hotel-fazenda. Andei de pônei!']);
      E.log(t, 'good'); E.afterAction();
      U().result(t, [st('felicidade', R.int(4, 8))], 'good', 'Viagem');
      return;
    }
    const tr = MV.data.trips.find(x => x.id === id);
    if (!tr) return;
    const cost = E.base(tr.cost);
    if (s.money < cost) { U().toast('Dinheiro insuficiente.'); return; }
    s.money -= cost;
    s.yearActions[key('viagem')] = 1;
    E.count('viagens');
    const chips = [st('felicidade', R.int(tr.happy[0], tr.happy[1])), { t: '−' + E.money(cost), c: 'bad' }];
    let t = 'Viajei: ' + tr.name.toLowerCase() + '. Voltei com mil fotos e o coração cheio.';
    if (R.chance(0.15)) { const p = MV.sys.relations.addFriend(); t += ' Fiz amizade com ' + p.first + ' na viagem.'; chips.push({ t: '🤝 Nova amizade', c: 'good' }); }
    if (id === 'espaco') t = 'Fui ao espaço num voo turístico! Vi a Terra redondinha lá de cima. 🚀';
    E.log(t, 'good'); E.afterAction();
    U().result(t, chips, 'good', 'Viagem');
  };

  /* ---------------------------------------------------------------------
     Adoção de pets
     --------------------------------------------------------------------- */
  A.renderPets = function () {
    const s = MV.state;
    const u = U();
    const lock = s.yearActions[key('pet')] ? 'Você já adotou um pet este ano.' : null;
    return u.note(s.char.age < 18 ? 'Menores de idade precisam convencer os pais!' : 'Escolha seu novo companheiro:') +
      MV.data.pets.map(p => u.row({ icon: p.icon, title: p.name.charAt(0).toUpperCase() + p.name.slice(1), sub: (s.char.age < 18 ? 'Pais decidem' : E.money(E.base(p.cost))) + ' · vive ~' + p.life[0] + '–' + p.life[1] + ' anos', act: 'actPet', arg: p.id, lock })).join('');
  };

  A.adoptPet = function (id) {
    const s = MV.state;
    if (s.yearActions[key('pet')]) { U().toast('Você já adotou um pet este ano.'); return; }
    const sp = MV.data.pets.find(x => x.id === id);
    const minor = s.char.age < 18;
    const cost = minor ? 0 : E.base(sp.cost);
    if (s.money < cost) { U().toast('Dinheiro insuficiente.'); return; }
    s.yearActions[key('pet')] = 1;
    if (minor) {
      const parent = E.find('mae') || E.find('pai');
      if (!parent || !R.chance(E.clamp(parent.relation / 140, 0.1, 0.7))) {
        const t = 'Pedi um ' + sp.name + ' para os meus pais, mas a resposta foi "não".';
        E.log(t, 'bad'); E.afterAction(); U().result(t, [], 'bad', 'Pet');
        return;
      }
    }
    s.money -= cost;
    const p = MV.sys.relations.addPet(id);
    E.addStat('felicidade', 6);
    const t = 'Adotei um ' + sp.name + ' e dei o nome de ' + p.first + '! ' + sp.icon;
    E.log(t, 'good'); E.afterAction();
    U().result(t, [{ t: '🐾 Novo pet', c: 'good' }, E.chipStat('felicidade', 6)].concat(cost ? [{ t: '−' + E.money(cost), c: 'bad' }] : []), 'good', 'Pet');
    U().backSheet();
  };

  MV.actions.actDo = id => A.act(id);
  MV.actions.actTrips = () => U().openSheet('Viagens', A.renderTrips);
  MV.actions.actTrip = id => A.trip(id);
  MV.actions.actPets = () => U().openSheet('Adotar um pet', A.renderPets);
  MV.actions.actPet = id => A.adoptPet(id);
})();
