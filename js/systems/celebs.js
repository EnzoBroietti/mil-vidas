/* =========================================================================
   BitDuda — systems/celebs.js
   Pessoas famosas (fictícias): conhecer em sorteios, eventos VIP, shows,
   no set de filmagem, em parcerias musicais e no esporte. Carreira
   internacional abre o elenco de fora do Brasil.
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const R = MV.rng;
  const E = MV.engine;
  const F = MV.sys.celebs = {};

  F.age = c => E.year() - c.nasc;
  F.met = id => MV.state.people.some(p => p.celebId === id);

  /** Famosos ainda não conhecidos que combinam com o filtro. */
  F.pool = function (f) {
    f = f || {};
    return MV.data.celebs.filter(c => !F.met(c.id) && F.age(c) >= 16 &&
      (!f.area || c.area === f.area) && (!f.scope || c.scope === f.scope));
  };

  /** Escopo do elenco: só Brasil, ou também internacional após a carreira lá fora. */
  F.scope = () => (MV.state.flags.internacional && R.chance(0.7) ? 'int' : 'br');

  /** Conhece um famoso: vira contato na aba Relações (grupo Famosos). */
  F.meet = function (f, relation) {
    let pool = F.pool(f);
    if (!pool.length && f && f.scope) pool = F.pool({ area: f.area });
    if (!pool.length) pool = F.pool({});
    if (!pool.length) return null;
    const c = R.pick(pool);
    const p = E.makePerson('famoso', {
      g: c.g, first: c.n, last: c.l, age: F.age(c), job: E.g(c.t, c.g),
      relation: relation != null ? relation : R.int(35, 60), looks: R.int(70, 99)
    });
    p.celebId = c.id; p.area = c.area; p.scope = c.scope; p.flag = c.flag;
    MV.state.people.push(p);
    E.count('famosos');
    return p;
  };

  F.chip = p => ({ t: '🌟 ' + p.first + ' ' + p.last, c: 'good' });
  F.film = scope => R.pick(MV.data.films[scope === 'int' ? 'int' : 'br']);

  /** Passagem do ano: namorar famoso dá fama; encontros por acaso. */
  F.yearly = function (s) {
    if (s.crime.prison) return;
    const love = s.people.find(p => p.alive && p.celebId && (p.rel === 'parceiro' || p.rel === 'conjuge'));
    if (love) {
      s.fame = E.clamp(s.fame + R.int(1, 3), 0, 100);
      if (R.chance(0.25)) E.log('Paparazzi me fotografaram com ' + love.first + ' ' + love.last + '. Saímos em todas as revistas! 📸', 'neutral');
    }
    if (s.char.age >= 12 && R.chance(0.03 + s.fame / 500)) {
      const p = F.meet({ scope: F.scope() }, R.int(25, 45));
      if (p) E.log(R.pick([
        'Esbarrei em ' + p.first + ' ' + p.last + ' (' + p.job.toLowerCase() + ') no aeroporto e tiramos uma selfie! 🤳',
        'Sentei do lado de ' + p.first + ' ' + p.last + ' num restaurante e puxei conversa. Trocamos contato!',
        p.first + ' ' + p.last + ' (' + p.job.toLowerCase() + ') curtiu meu post e começamos a conversar. 😱'
      ]), 'good');
    }
  };
})();
