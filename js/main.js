/* =========================================================================
   Mil Vidas — main.js
   Inicialização, abas, menu, saves, cemitério, conquistas, configurações
   e registro do service worker (modo offline).
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const E = MV.engine;
  const U = MV.ui;
  const A = MV.actions;

  /* ---------------------------------------------------------------------
     Barra inferior (abas)
     --------------------------------------------------------------------- */
  U.ocupTab = null;

  function renderOcupacao() {
    const s = MV.state;
    if (s.crime.prison) return MV.sys.crime.renderPrison();
    if (!U.ocupTab) U.ocupTab = (s.char.age < 18 || s.edu.stage === 'faculdade' || s.edu.stage === 'pos') && !s.job ? 'edu' : 'job';
    return U.seg([{ id: 'edu', label: '🎓 Educação' }, { id: 'job', label: '💼 Carreira' }], U.ocupTab, 'ocupTab') +
      (U.ocupTab === 'edu' ? MV.sys.education.render() : MV.sys.career.render());
  }

  A.tab = function (tab) {
    if (!MV.state || MV.state.dead) return;
    switch (tab) {
      case 'ocupacao': U.ocupTab = null; U.openSheet(() => (MV.state.crime.prison ? 'Prisão' : 'Ocupação'), renderOcupacao, true); break;
      case 'relacoes': U.openSheet('Relacionamentos', MV.sys.relations.render, true); break;
      case 'atividades': U.openSheet('Atividades', MV.sys.activities.render, true); break;
      case 'bens': U.openSheet('Bens', MV.sys.assets.render, true); break;
    }
  };
  A.ocupTab = t => { U.ocupTab = t; };

  A.ageUp = function () {
    if (!MV.state || MV.state.dead) return;
    if (U.busy()) return;
    U.closeSheet();
    E.ageUp();
  };

  A.locked = reason => U.toast('🔒 ' + reason);

  /* ---------------------------------------------------------------------
     Menu principal
     --------------------------------------------------------------------- */
  function renderMenu() {
    const s = MV.state;
    const set = MV.storage.settings();
    const total = MV.data.achievements.length;
    const got = Object.keys(MV.storage.achievements()).length;
    let h = '';
    if (s) {
      h += U.card('<div class="kv"><span>👤 Vida atual</span><b>' + U.esc(s.char.first + ' ' + s.char.last) + '</b></div>' +
        '<div class="kv"><span>🎲 Seed</span><b class="mono">' + U.esc(s.seed) + '</b></div>' +
        '<div class="kv"><span>🌳 Geração</span><b>' + s.generation + 'ª</b></div>');
    }
    h += U.section('Jogo');
    h += U.row({ icon: '💾', title: 'Vidas salvas', sub: MV.storage.slots().length + ' de ' + MV.storage.MAX_SLOTS, act: 'savesMenu' });
    h += U.row({ icon: '✨', title: 'Nova vida', act: 'newLifeScreen' });
    h += U.row({ icon: '🏆', title: 'Conquistas', sub: got + ' de ' + total, act: 'achievementsMenu' });
    h += U.row({ icon: '🪦', title: 'Cemitério', sub: MV.storage.graveyard().length + ' vidas', act: 'graveyard' });
    h += U.row({ icon: '🏠', title: 'Tela inicial', act: 'homeScreen' });
    h += U.section('Configurações');
    h += U.row({ icon: set.mute ? '🔇' : '🔊', title: 'Som', right: set.mute ? 'Desligado' : 'Ligado', act: 'toggleMute' });
    h += U.row({ icon: '🌓', title: 'Tema', right: { auto: 'Automático', light: 'Claro', dark: 'Escuro' }[set.theme], act: 'cycleTheme' });
    h += U.row({ icon: '❓', title: 'Como jogar', act: 'howTo' });
    h += U.row({ icon: '🗑️', title: 'Apagar todos os dados', act: 'wipeAll', cls: 'danger' });
    h += '<p class="credits">Mil Vidas · v1.0 · feito com HTML, CSS e JavaScript puro.</p>';
    return h;
  }
  A.menu = () => U.openSheet('Menu', renderMenu, true);

  A.toggleMute = function () {
    const set = MV.storage.settings();
    set.mute = !set.mute;
    MV.storage.saveSettings(set);
    MV.audio.setMuted(set.mute);
    U.toast(set.mute ? '🔇 Som desligado' : '🔊 Som ligado');
  };
  A.cycleTheme = function () {
    const set = MV.storage.settings();
    set.theme = { auto: 'light', light: 'dark', dark: 'auto' }[set.theme] || 'auto';
    MV.storage.saveSettings(set);
    U.applyTheme(set.theme);
  };
  A.wipeAll = function () {
    U.confirm('Apagar TODAS as vidas, conquistas e o cemitério? Isso não pode ser desfeito.', () => {
      MV.storage.wipe();
      MV.state = null;
      U.closeSheet();
      U.renderStart();
      U.toast('Tudo apagado. Uma página em branco! 📄');
    }, 'Apagar tudo', true);
  };

  /* ---------------------------------------------------------------------
     Saves
     --------------------------------------------------------------------- */
  function renderSaves() {
    const slots = MV.storage.slots();
    const cur = MV.state ? MV.state.id : null;
    if (!slots.length) return U.note('Nenhuma vida salva ainda.');
    return U.note('O jogo salva automaticamente. Até ' + MV.storage.MAX_SLOTS + ' vidas ao mesmo tempo.') + slots.map(x =>
      '<div class="save-item">' +
      U.row({ icon: x.alive ? (x.g === 'F' ? '👩' : '👨') : '🪦', title: U.esc(x.name) + (x.id === cur ? ' <small class="tag">atual</small>' : ''), sub: x.flag + ' ' + x.age + ' anos · ' + x.gen + 'ª geração · ' + new Date(x.updated).toLocaleDateString('pt-BR'), act: 'loadSave', arg: x.id }) +
      '<button class="mini-btn danger" data-act="deleteSave" data-arg="' + U.esc(x.id) + '" aria-label="Apagar">🗑️</button></div>'
    ).join('');
  }
  A.savesMenu = () => U.openSheet('Vidas salvas', renderSaves, !MV.state);

  A.loadSave = function (id) {
    const st = MV.storage.load(id);
    if (!st) { U.toast('Não foi possível carregar essa vida.'); return; }
    if (MV.state && MV.state.id !== id && !MV.state.dead) MV.storage.save();
    MV.state = st;
    MV.rng.s = st.rngState || 1;
    MV.storage.setActive(id);
    U.closeSheet();
    U.enterGame();
  };
  A.continueLife = id => A.loadSave(id);

  A.deleteSave = function (id) {
    U.confirm('Apagar essa vida salva?', () => {
      MV.storage.remove(id);
      if (MV.state && MV.state.id === id) {
        MV.state = null;
        U.closeSheet();
        U.renderStart();
      }
    }, 'Apagar', true);
  };

  /* ---------------------------------------------------------------------
     Cemitério e conquistas
     --------------------------------------------------------------------- */
  function renderGraveyard() {
    const g = MV.storage.graveyard();
    if (!g.length) return U.note('Ninguém descansa aqui ainda. 🌿');
    return g.map(x =>
      '<div class="grave"><div class="grave-h">🪦 <b>' + U.esc(x.name) + '</b> <span>' + x.flag + '</span></div>' +
      '<div class="grave-s">' + x.birth + ' – ' + x.deathYear + ' · ' + x.age + ' anos · ' + x.generation + 'ª geração</div>' +
      '<div class="grave-s">Causa: ' + U.esc(x.cause) + (x.job ? ' · ' + U.esc(x.job) : '') + '</div>' +
      '<div class="grave-s">Patrimônio: ' + U.esc(x.netWorth) + ' · 🏆 ' + x.achievements + ' · 🎲 ' + U.esc(x.seed) + '</div>' +
      '<p class="grave-e">“' + U.esc(x.epitaph) + '”</p></div>'
    ).join('') + '<button class="btn ghost" data-act="clearGraveyard">Limpar cemitério</button>';
  }
  A.graveyard = () => U.openSheet('Cemitério', renderGraveyard, true);
  A.clearGraveyard = () => U.confirm('Limpar o cemitério?', () => { MV.storage.clearGraveyard(); U.renderSheet(); }, 'Limpar', true);

  function renderAchievements() {
    const got = MV.storage.achievements();
    const n = Object.keys(got).length;
    return U.note(n + ' de ' + MV.data.achievements.length + ' conquistas desbloqueadas (somando todas as vidas).') +
      '<div class="ach-grid">' + MV.data.achievements.map(a =>
        '<div class="ach' + (got[a.id] ? ' on' : '') + '"><span class="ach-ic">' + (got[a.id] ? a.icon : '🔒') + '</span><b>' + U.esc(a.name) + '</b><small>' + U.esc(a.desc) + '</small></div>'
      ).join('') + '</div>';
  }
  A.achievementsMenu = () => U.openSheet('Conquistas', renderAchievements, true);

  function renderHowTo() {
    return '<div class="howto">' +
      '<p><b>Mil Vidas</b> é um simulador de vida: você nasce, cresce e faz escolhas até o fim — e pode continuar como seu filho ou filha.</p>' +
      '<p>⏩ <b>Envelhecer</b> (botão central) avança um ano. Coisas acontecem sozinhas e alguns eventos pedem uma decisão.</p>' +
      '<p>📊 <b>Atributos</b>: felicidade, saúde, inteligência e aparência (de 0 a 100%). Existe também um <b>karma</b> escondido: boas ações abrem portas.</p>' +
      '<p>🎓💼 <b>Ocupação</b>: estude, preste vestibular, procure emprego, peça promoção ou siga uma carreira especial.</p>' +
      '<p>❤️ <b>Relações</b>: converse, presenteie, namore, case, tenha filhos. Relacionamentos esfriam se você sumir.</p>' +
      '<p>⭐ <b>Atividades</b>: academia, viagens, festas, saúde, loteria, cassino, pets... e o lado sombrio do crime.</p>' +
      '<p>🏠 <b>Bens</b>: compre imóveis e carros à vista ou financiados. Imóveis valorizam; carros desvalorizam.</p>' +
      '<p>🎲 <b>Seed</b>: a mesma seed com as mesmas escolhas reproduz a mesma vida. Você a vê no menu.</p>' +
      '<p>💾 O jogo salva sozinho. Instale na tela inicial do celular para jogar offline!</p></div>';
  }
  A.howTo = () => U.openSheet('Como jogar', renderHowTo, true);

  /* ---------------------------------------------------------------------
     Telas inicial e de criação
     --------------------------------------------------------------------- */
  A.homeScreen = function () {
    if (MV.state && !MV.state.dead) MV.storage.save();
    U.closeSheet();
    U.renderStart();
  };
  A.backToStart = () => U.renderStart();
  A.newLifeScreen = function () {
    U.closeSheet();
    U.renderCreate();
  };

  A.createSet = function (arg) {
    const [field, val] = String(arg).split(':');
    U.readCreate();
    const c = U.create;
    const oldG = c.g;
    c[field] = val;
    if (field === 'g' && val !== oldG) {
      c.first = U.randomFirst(val, c.country);
      if (c.pref === val) c.pref = val === 'M' ? 'F' : 'M';
    }
    U.renderCreate(c);
  };
  A.createRandName = function (which) {
    U.readCreate();
    const c = U.create;
    if (which === 'first') c.first = U.randomFirst(c.g, c.country);
    else c.last = U.randomLast(c.country);
    U.renderCreate(c);
  };
  A.createRandSeed = function () {
    U.readCreate();
    U.create.seed = MV.randomSeed();
    U.renderCreate(U.create);
  };
  A.createRandom = function () {
    const cs = MV.data.countries;
    const country = cs[Math.floor(Math.random() * cs.length)];
    const g = Math.random() < 0.5 ? 'M' : 'F';
    const r = Math.random();
    U.renderCreate({
      g, pref: r < 0.88 ? (g === 'M' ? 'F' : 'M') : r < 0.95 ? g : 'A',
      country: country.id, city: country.cities[Math.floor(Math.random() * country.cities.length)],
      first: U.randomFirst(g, country.id), last: U.randomLast(country.id),
      day: 1 + Math.floor(Math.random() * 28), month: 1 + Math.floor(Math.random() * 12),
      birthYear: new Date().getFullYear(), seed: MV.randomSeed()
    });
  };

  A.createBirth = function () {
    const c = U.readCreate();
    if (!c.first) { U.toast('Escolha um nome!'); return; }
    if (!c.last) c.last = U.randomLast(c.country);
    c.first = c.first.slice(0, 20);
    const go = () => {
      if (MV.state && !MV.state.dead) MV.storage.save();
      E.newLife({
        first: c.first, last: c.last, g: c.g, pref: c.pref, country: c.country, city: c.city,
        day: c.day, month: c.month, birthYear: c.birthYear, seed: c.seed
      });
      E.checkAchievements();
      MV.storage.save();
      MV.audio.play('birth');
      U.enterGame();
      U.toast('👶 ' + c.first + ' nasceu! Seed: ' + c.seed);
    };
    const slots = MV.storage.slots();
    if (slots.length >= MV.storage.MAX_SLOTS) {
      const victim = slots.filter(x => !x.alive).pop() || slots[slots.length - 1];
      U.confirm('Você já tem ' + slots.length + ' vidas salvas (o máximo). Apagar "' + victim.name + '" para abrir espaço?', () => {
        MV.storage.remove(victim.id);
        go();
      }, 'Apagar e continuar', true);
      return;
    }
    go();
  };

  /* ---------------------------------------------------------------------
     Inicialização
     --------------------------------------------------------------------- */
  function boot() {
    const set = MV.storage.settings();
    U.applyTheme(set.theme);
    MV.audio.setMuted(set.mute);
    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = () => U.applyTheme(MV.storage.settings().theme);
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
    E.prepareEvents();
    U.bind();

    const active = MV.storage.active();
    const st = active ? MV.storage.load(active) : null;
    if (st && !st.dead) {
      MV.state = st;
      MV.rng.s = st.rngState || 1;
      U.enterGame();
    } else {
      U.renderStart();
    }

    // Service worker para funcionar offline (só em http/https)
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js').catch(() => { /* offline indisponível */ });
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
