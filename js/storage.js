/* =========================================================================
   BitDuda — storage.js
   Salvamento automático no localStorage: vários saves (vidas), cemitério,
   conquistas globais e configurações. Tudo protegido com try/catch para o
   jogo continuar funcionando mesmo em modo privado.
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const S = MV.storage = {};

  const K = {
    slots: 'mv_slots',
    active: 'mv_active',
    grave: 'mv_graveyard',
    ach: 'mv_achievements',
    settings: 'mv_settings',
    save: 'mv_save_'
  };
  S.MAX_SLOTS = 6;

  function get(key, def) {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? def : JSON.parse(raw);
    } catch (e) { return def; }
  }
  function set(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      if (MV.ui && MV.ui.toast) MV.ui.toast('⚠️ Não foi possível salvar (armazenamento cheio ou bloqueado).');
      return false;
    }
  }
  function del(key) { try { localStorage.removeItem(key); } catch (e) { /* ignora */ } }

  /* ---------------- Saves ---------------- */
  S.slots = () => get(K.slots, []);

  /** Salva a vida atual (ou a passada) e atualiza a lista de saves. */
  S.save = function (state) {
    state = state || MV.state;
    if (!state) return;
    state.rngState = MV.rng.s;
    state.updated = Date.now();
    set(K.save + state.id, state);
    const slots = S.slots().filter(x => x.id !== state.id);
    const c = MV.data.countries.find(x => x.id === state.char.country) || {};
    slots.unshift({
      id: state.id,
      name: state.char.first + ' ' + state.char.last,
      age: state.char.age,
      g: state.char.g,
      flag: c.flag || '',
      alive: !state.dead,
      gen: state.generation,
      updated: state.updated
    });
    set(K.slots, slots);
    set(K.active, state.id);
  };

  S.load = function (id) {
    const st = get(K.save + id, null);
    if (st && st.char) return st;
    return null;
  };

  S.remove = function (id) {
    del(K.save + id);
    set(K.slots, S.slots().filter(x => x.id !== id));
    if (S.active() === id) del(K.active);
  };

  S.active = () => get(K.active, null);
  S.setActive = id => set(K.active, id);

  /* ---------------- Cemitério ---------------- */
  S.graveyard = () => get(K.grave, []);
  S.addGrave = function (entry) {
    const g = S.graveyard();
    g.unshift(entry);
    set(K.grave, g.slice(0, 200));
  };
  S.clearGraveyard = () => set(K.grave, []);

  /* ---------------- Conquistas globais ---------------- */
  S.achievements = () => get(K.ach, {});
  /** Retorna true se a conquista é nova (nunca desbloqueada antes). */
  S.unlockGlobal = function (id) {
    const a = S.achievements();
    if (a[id]) return false;
    a[id] = Date.now();
    set(K.ach, a);
    return true;
  };

  /* ---------------- Configurações ---------------- */
  // Tema claro é o padrão. Saves antigos (v1) tinham 'auto' como padrão: migra uma vez para 'light'.
  S.settings = () => {
    const s = Object.assign({ mute: false, theme: 'light' }, get(K.settings, {}));
    if (!s.themeV2) { s.theme = 'light'; s.themeV2 = true; set(K.settings, s); }
    return s;
  };
  S.saveSettings = s => set(K.settings, s);

  /** Apaga absolutamente tudo do jogo. */
  S.wipe = function () {
    try {
      Object.keys(localStorage).filter(k => k.indexOf('mv_') === 0).forEach(k => localStorage.removeItem(k));
    } catch (e) { /* ignora */ }
  };
})();
