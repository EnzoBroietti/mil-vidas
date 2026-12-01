/* =========================================================================
   Mil Vidas — rng.js
   Gerador de números pseudoaleatórios com SEED (mulberry32).
   Toda a aleatoriedade que afeta a vida do personagem passa por aqui, então
   a mesma seed + as mesmas escolhas reproduzem exatamente a mesma vida.
   O estado interno (MV.rng.s) é salvo junto com o save.
   ========================================================================= */
window.MV = window.MV || {};
MV.data = MV.data || {};
MV.sys = MV.sys || {};
MV.actions = MV.actions || {};

(function () {
  'use strict';

  /** Converte qualquer texto em um inteiro de 32 bits (hash simples e estável). */
  function hashSeed(str) {
    str = String(str);
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^ (h >>> 16)) | 0;
  }

  const RNG = {
    s: 1,

    /** Define a seed a partir de um texto (ex.: "ABC123"). */
    seed(str) { this.s = hashSeed(str) || 1; },

    /** Número em [0, 1). */
    next() {
      this.s = (this.s + 0x6D2B79F5) | 0;
      let t = Math.imul(this.s ^ (this.s >>> 15), 1 | this.s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },

    /** Inteiro entre a e b (inclusive). */
    int(a, b) { return a + Math.floor(this.next() * (b - a + 1)); },

    /** Decimal entre a e b. */
    range(a, b) { return a + this.next() * (b - a); },

    /** true com probabilidade p (0–1). */
    chance(p) { return this.next() < p; },

    /** Elemento aleatório de um array. */
    pick(arr) { return arr[Math.floor(this.next() * arr.length)]; },

    /** Escolha ponderada: wfn(item) devolve o peso. */
    weighted(items, wfn) {
      let total = 0;
      const ws = items.map(it => { const w = Math.max(0, wfn(it)); total += w; return w; });
      if (total <= 0) return items[0];
      let r = this.next() * total;
      for (let i = 0; i < items.length; i++) { r -= ws[i]; if (r < 0) return items[i]; }
      return items[items.length - 1];
    },

    /** Cópia embaralhada (Fisher–Yates). */
    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(this.next() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }
  };

  MV.rng = RNG;
  MV.hashSeed = hashSeed;

  /** Seed nova para a interface (não usa o RNG do jogo de propósito). */
  MV.randomSeed = function () {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  };
})();
