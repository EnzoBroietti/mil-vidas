/* =========================================================================
   Mil Vidas — audio.js
   Efeitos sonoros simples gerados com a Web Audio API (sem arquivos).
   O contexto de áudio só é criado após um toque do usuário (exigência
   dos navegadores móveis).
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const A = MV.audio = { ctx: null, muted: false };

  function ensure() {
    if (A.muted) return null;
    try {
      if (!A.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        A.ctx = new AC();
      }
      if (A.ctx.state === 'suspended') A.ctx.resume();
      return A.ctx;
    } catch (e) { return null; }
  }

  /** Toca uma nota: frequência, início (s), duração (s), forma de onda, volume, deslize. */
  function tone(ctx, freq, start, dur, type, vol, slideTo) {
    const t = ctx.currentTime + start;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.07, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  const SOUNDS = {
    click: c => tone(c, 660, 0, 0.06, 'sine', 0.04),
    open: c => tone(c, 520, 0, 0.08, 'triangle', 0.05, 700),
    age: c => { tone(c, 440, 0, 0.12, 'triangle'); tone(c, 554, 0.08, 0.12, 'triangle'); tone(c, 659, 0.16, 0.2, 'triangle'); },
    good: c => { tone(c, 660, 0, 0.12, 'sine'); tone(c, 880, 0.09, 0.18, 'sine'); },
    bad: c => tone(c, 320, 0, 0.3, 'triangle', 0.07, 180),
    money: c => { tone(c, 1200, 0, 0.07, 'square', 0.03); tone(c, 1600, 0.07, 0.12, 'square', 0.03); },
    death: c => { tone(c, 392, 0, 0.4, 'sine', 0.08); tone(c, 330, 0.35, 0.4, 'sine', 0.08); tone(c, 262, 0.7, 0.8, 'sine', 0.08); },
    achieve: c => { [523, 659, 784, 1046].forEach((f, i) => tone(c, f, i * 0.07, 0.16, 'triangle', 0.06)); },
    birth: c => { [784, 988, 1175].forEach((f, i) => tone(c, f, i * 0.1, 0.2, 'sine', 0.06)); }
  };

  A.play = function (name) {
    const c = ensure();
    if (!c || !SOUNDS[name]) return;
    try { SOUNDS[name](c); } catch (e) { /* sem som, sem problema */ }
  };

  A.setMuted = function (m) {
    A.muted = !!m;
    if (A.muted && A.ctx && A.ctx.state === 'running') { try { A.ctx.suspend(); } catch (e) { /* ignora */ } }
  };
})();
