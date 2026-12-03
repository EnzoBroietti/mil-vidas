/* =========================================================================
   BitDuda — engine.js
   Núcleo do jogo: estado, atributos, textos com marcadores, motor genérico
   de eventos (condições, escolhas, resultados probabilísticos e efeitos),
   avanço de ano, finanças e conquistas.
   A interface (ui.js) só é chamada através de MV.ui — o motor não mexe no DOM.
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const R = MV.rng;
  const E = MV.engine = {};

  /* ---------------------------------------------------------------------
     Constantes e utilidades
     --------------------------------------------------------------------- */
  const STATS = ['felicidade', 'saude', 'inteligencia', 'aparencia', 'karma'];
  E.STATS = STATS;
  E.LABEL = { felicidade: 'Felicidade', saude: 'Saúde', inteligencia: 'Inteligência', aparencia: 'Aparência', karma: 'Karma' };
  E.ICON = { felicidade: '😊', saude: '❤️', inteligencia: '🧠', aparencia: '✨', karma: '☯️' };

  E.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  E.phase = age => age <= 4 ? 'bebe' : age <= 12 ? 'infancia' : age <= 17 ? 'adolescencia' : age <= 59 ? 'adulto' : 'idoso';
  E.PHASE_LABEL = { bebe: 'Bebê', infancia: 'Infância', adolescencia: 'Adolescência', adulto: 'Vida adulta', idoso: 'Terceira idade' };

  E.country = (s) => {
    s = s || MV.state;
    const id = s ? s.char.country : 'br';
    return MV.data.countries.find(c => c.id === id) || MV.data.countries[0];
  };
  E.k = () => E.country().k;
  /** Converte valor base em moeda local (inteiro). */
  E.base = n => Math.round(n * E.k());
  E.year = (s) => { s = s || MV.state; return s.char.birthYear + s.char.age; };
  E.jobData = id => MV.data.jobs.find(j => j.id === id) || null;

  /** Formata dinheiro na moeda do país do personagem. */
  const fmtCache = {};
  E.money = function (n, cur) {
    cur = cur || E.country().currency;
    let f = fmtCache[cur];
    if (!f) {
      try {
        f = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: cur, minimumFractionDigits: 0, maximumFractionDigits: 0 });
      } catch (e) {
        f = { format: x => cur + ' ' + Math.round(x).toLocaleString('pt-BR') };
      }
      fmtCache[cur] = f;
    }
    return f.format(Math.round(n));
  };

  /** Escolhe a forma de gênero em textos do tipo "Professor/Professora". */
  E.g = function (str, g) {
    if (!str) return str;
    return String(str).replace(/([^\s/()"]+)\/([^\s/()"]+)/g, (m, a, b) => (g === 'F' ? b : a));
  };

  /* ---------------------------------------------------------------------
     Pessoas e nomes
     --------------------------------------------------------------------- */
  E.makeName = function (g) {
    g = g || (R.chance(0.5) ? 'M' : 'F');
    const nm = MV.data.names[E.country().names] || MV.data.names.pt;
    return { first: R.pick(g === 'F' ? nm.f : nm.m), last: R.pick(nm.last), g };
  };

  /** Cria uma pessoa (familiar, amigo, parceiro, filho, pet...). */
  E.makePerson = function (rel, o) {
    o = o || {};
    const s = MV.state;
    const g = o.g || (R.chance(0.5) ? 'M' : 'F');
    const nm = o.first ? null : E.makeName(g);
    return {
      id: s.nextPid++,
      rel,
      first: o.first || nm.first,
      last: o.last || (nm ? nm.last : ''),
      g,
      age: o.age || 0,
      alive: true,
      relation: o.relation != null ? o.relation : R.int(50, 85),
      job: o.job || null,
      pers: E.g(R.pick(MV.data.personalities), g),
      species: o.species || null,
      icon: o.icon || null,
      lifespan: o.lifespan || null,
      since: s.char.age,
      looks: o.looks != null ? o.looks : R.int(20, 95),
      wealth: o.wealth || null
    };
  };

  /** Encontra a primeira pessoa viva (por tipo de relação ou por função). */
  E.find = function (pred) {
    const f = typeof pred === 'string' ? (p => p.rel === pred) : pred;
    return MV.state.people.find(p => p.alive && f(p)) || null;
  };

  /** Descrição em 1ª pessoa: "minha mãe Ana", "meu irmão Leo"... */
  E.describe = function (p) {
    const F = p.g === 'F';
    switch (p.rel) {
      case 'mae': return 'minha mãe ' + p.first;
      case 'pai': return 'meu pai ' + p.first;
      case 'irmao': return (F ? 'minha irmã ' : 'meu irmão ') + p.first;
      case 'amigo': return (F ? 'minha amiga ' : 'meu amigo ') + p.first;
      case 'parceiro': return (F ? 'minha namorada ' : 'meu namorado ') + p.first;
      case 'conjuge': return (F ? 'minha esposa ' : 'meu marido ') + p.first;
      case 'filho': return (F ? 'minha filha ' : 'meu filho ') + p.first;
      case 'pet': return 'meu ' + (p.species || 'bichinho') + ' ' + p.first;
      case 'ex': return (F ? 'minha ex ' : 'meu ex ') + p.first;
      case 'amante': return (F ? 'minha amante ' : 'meu amante ') + p.first;
      case 'famoso': return (F ? 'a ' : 'o ') + (p.job ? p.job.charAt(0).toLowerCase() + p.job.slice(1) + ' ' : 'famos' + (F ? 'a ' : 'o ')) + p.first + ' ' + p.last;
      default: return p.first;
    }
  };

  /** Rótulo curto do tipo de relação (para a interface). */
  E.relLabel = function (p) {
    const F = p.g === 'F';
    const map = {
      mae: 'Mãe', pai: 'Pai', irmao: F ? 'Irmã' : 'Irmão', amigo: F ? 'Amiga' : 'Amigo',
      parceiro: F ? 'Namorada' : 'Namorado', conjuge: F ? 'Esposa' : 'Marido', filho: F ? 'Filha' : 'Filho',
      ex: F ? 'Ex-namorada' : 'Ex-namorado', pet: 'Pet',
      amante: 'Amante', famoso: (F ? 'Famosa' : 'Famoso')
    };
    if (p.rel === 'famoso' && p.flag) return map.famoso + ' ' + p.flag;
    if (p.rel === 'ex' && p.wasMarried) return F ? 'Ex-esposa' : 'Ex-marido';
    if (p.rel === 'pet') return (p.species || 'pet').replace(/^./, c => c.toUpperCase());
    return map[p.rel] || 'Conhecido';
  };

  /* ---------------------------------------------------------------------
     Funções de papéis nos eventos ({mae}, {amigo}, {parceiro}...)
     --------------------------------------------------------------------- */
  const ROLE = {
    mae: p => p.rel === 'mae',
    pai: p => p.rel === 'pai',
    irmao: p => p.rel === 'irmao',
    amigo: p => p.rel === 'amigo',
    parceiro: p => p.rel === 'parceiro' || p.rel === 'conjuge',
    namorado: p => p.rel === 'parceiro',
    conjuge: p => p.rel === 'conjuge',
    filho: p => p.rel === 'filho',
    pet: p => p.rel === 'pet',
    ex: p => p.rel === 'ex'
  };
  E.ROLE = ROLE;

  /** Pessoas que podem ocupar um papel num evento (respeitando condições). */
  E.candidates = function (role, ev) {
    const s = MV.state;
    const c = (ev && ev.cond) || {};
    if (!ROLE[role]) return [];
    return s.people.filter(p => {
      if (!p.alive || !ROLE[role](p)) return false;
      if (role === 'filho') {
        if (c.filhoAdulto && p.age < 18) return false;
        if (c.filhoEscola && (p.age < 6 || p.age > 17)) return false;
      }
      if (role === 'namorado' && c.namoroAnos && (s.char.age - (p.since || 0)) < c.namoroAnos) return false;
      return true;
    });
  };

  /** Pessoa que ocupa um papel no contexto (sorteia e memoriza se preciso). */
  E.who = function (role, ctx) {
    ctx = ctx || {};
    ctx.roles = ctx.roles || {};
    const cur = ctx.roles[role];
    if (cur && cur.alive && ROLE[role] && ROLE[role](cur)) return cur;
    const c = E.candidates(role, ctx.ev);
    if (!c.length) return null;
    ctx.roles[role] = R.pick(c);
    return ctx.roles[role];
  };

  /** Pré-processa os eventos: descobre quais papéis cada um exige. */
  E.prepareEvents = function () {
    const roleRe = /\{\^?(mae|pai|irmao|amigo|parceiro|namorado|conjuge|filho|pet|ex)(?:\.n)?\}/g;
    const fxRe = /"(?:terminar|remover|reatar)":"(\w+)"/g;
    const ids = {};
    MV.data.events.forEach(ev => {
      if (ids[ev.id]) console.warn('[BitDuda] Evento com id repetido:', ev.id);
      ids[ev.id] = true;
      const json = JSON.stringify(ev);
      const roles = new Set();
      let m;
      while ((m = roleRe.exec(json))) roles.add(m[1]);
      while ((m = fxRe.exec(json))) roles.add(m[1]);
      ev._roles = Array.from(roles);
    });
  };

  /* ---------------------------------------------------------------------
     Textos com marcadores
     --------------------------------------------------------------------- */
  E.fmt = function (str, ctx) {
    ctx = ctx || {};
    if (str == null) return '';
    if (Array.isArray(str)) str = R.pick(str);
    return String(str).replace(/\{(\^?)([a-zA-Z_]+)(?:\.(n))?\}/g, (m, cap, key, short) => {
      let v = E.token(key, !!short, ctx);
      if (v == null) return m;
      if (cap) v = v.charAt(0).toUpperCase() + v.slice(1);
      return v;
    });
  };

  E.token = function (key, short, ctx) {
    const s = MV.state;
    switch (key) {
      case 'nome': return s.char.first;
      case 'sobrenome': return s.char.last;
      case 'idade': return String(s.char.age);
      case 'cidade': return s.char.city;
      case 'pais': return E.country().name;
      case 'o': return s.char.g === 'F' ? 'a' : 'o';
      case 'valor': return ctx.valor || '';
      case 'npc':
        if (!ctx.npc) ctx.npc = E.makeName();
        return ctx.npc.first;
      case 'crush':
        if (!ctx.crush) ctx.crush = E.makeName(MV.sys.relations.prefGender());
        return ctx.crush.first;
      case 'novo':
        if (!ctx.novo) return 'alguém';
        return short ? ctx.novo.first : E.describe(ctx.novo);
    }
    if (ROLE[key]) {
      const p = E.who(key, ctx);
      if (!p) return 'alguém';
      return short ? p.first : E.describe(p);
    }
    return null;
  };

  /* ---------------------------------------------------------------------
     Atributos, contadores e linha do tempo
     --------------------------------------------------------------------- */
  E.addStat = function (k, d) {
    const s = MV.state;
    s.stats[k] = E.clamp(Math.round((s.stats[k] || 0) + d), 0, 100);
  };
  E.addRel = function (p, d) { p.relation = E.clamp(Math.round(p.relation + d), 0, 100); };
  E.count = function (k, n) { const c = MV.state.counters; c[k] = (c[k] || 0) + (n == null ? 1 : n); };

  /** Adiciona uma linha ao feed do ano atual. tipo: good | bad | neutral | money | death */
  E.log = function (text, type) {
    if (!text) return;
    const s = MV.state;
    let blk = s.log[s.log.length - 1];
    if (!blk || blk.age !== s.char.age) {
      blk = { age: s.char.age, year: E.year(s), items: [] };
      s.log.push(blk);
    }
    blk.items.push({ t: text, k: type || 'neutral' });
  };

  /** Classifica um conjunto de efeitos como bom, ruim ou neutro. */
  E.tone = function (fx) {
    if (!fx) return 'neutral';
    const mid = v => Array.isArray(v) ? (v[0] + v[1]) / 2 : (v || 0);
    let sc = 0;
    ['felicidade', 'saude', 'inteligencia', 'aparencia'].forEach(k => { sc += mid(fx[k]); });
    if (fx.dinheiro) sc += mid(fx.dinheiro) > 0 ? 3 : -3;
    if (fx.dinheiroPct) sc += fx.dinheiroPct > 0 ? 3 : -3;
    if (fx.doenca || fx.demitido || fx.terminar || fx.prisao || fx.morte) sc -= 6;
    if (fx.novoAmigo || fx.novoParceiro || fx.filho || fx.novoPet || fx.promocao) sc += 4;
    return sc > 0 ? 'good' : sc < 0 ? 'bad' : 'neutral';
  };

  E.chipStat = function (k, d) {
    return { t: (d > 0 ? '+' : '') + d + ' ' + E.LABEL[k], c: d > 0 ? 'good' : 'bad' };
  };

  /* ---------------------------------------------------------------------
     Condições
     --------------------------------------------------------------------- */
  E.condOk = function (c) {
    if (!c) return true;
    const s = MV.state;
    const rels = MV.sys.relations;
    if (c.g && s.char.g !== c.g) return false;
    if (c.flag && ![].concat(c.flag).every(f => s.flags[f])) return false;
    if (c.noflag && [].concat(c.noflag).some(f => s.flags[f])) return false;
    if (c.stat) {
      for (const k in c.stat) {
        const r = c.stat[k];
        const v = k === 'dinheiro' ? s.money / E.k() : s.stats[k];
        if (v < r[0] || v > r[1]) return false;
      }
    }
    if (c.job != null && !!s.job !== c.job) return false;
    if (c.notSpecial && s.job && (E.jobData(s.job.id) || {}).special) return false;
    if (c.jobSpecial && (!s.job || (E.jobData(s.job.id) || {}).special !== c.jobSpecial)) return false;
    if (c.escola != null) {
      const studying = s.edu.stage !== 'none';
      if (c.escola === true && !studying) return false;
      if (c.escola === false && studying) return false;
    }
    if (c.edu && !MV.sys.education.has(c.edu)) return false;
    if (c.semMedio && MV.sys.education.has('medio')) return false;
    if (c.casado != null && !!E.find('conjuge') !== c.casado) return false;
    if (c.solteiro && E.find(p => p.rel === 'parceiro' || p.rel === 'conjuge')) return false;
    if (c.casa != null && s.assets.some(a => a.type === 'casa') !== c.casa) return false;
    if (c.carro != null && s.assets.some(a => a.type === 'carro') !== c.carro) return false;
    if (c.aposentado != null && !!s.retired !== c.aposentado) return false;
    if (c.fama != null && s.fame < c.fama) return false;
    if (c.maeMax != null) { const m = E.find('mae'); if (!m || m.age > c.maeMax || !E.find('pai')) return false; }
    if (c.casalFertil && !rels.fertileCouple()) return false;
    if (c.filhoAdulto && !E.candidates('filho', { cond: { filhoAdulto: true } }).length) return false;
    if (c.filhoEscola && !E.candidates('filho', { cond: { filhoEscola: true } }).length) return false;
    if (c.namoroAnos && !E.candidates('namorado', { cond: c }).length) return false;
    if (c.pais && s.char.country !== c.pais) return false;
    return true;
  };

  /** O evento pode acontecer agora? */
  E.eligible = function (ev) {
    const s = MV.state;
    const a = s.char.age;
    if (ev.min != null && a < ev.min) return false;
    if (ev.max != null && a > ev.max) return false;
    if (!!ev.prisao !== !!s.crime.prison) return false;
    const last = s.seen[ev.id];
    if (last != null) {
      if (ev.once) return false;
      if (a - last < (ev.cd || 6)) return false;
    }
    if (!E.condOk(ev.cond)) return false;
    for (const r of (ev._roles || [])) if (!E.candidates(r, ev).length) return false;
    return true;
  };

  /* ---------------------------------------------------------------------
     Motor de eventos
     --------------------------------------------------------------------- */
  /** Sorteio ponderado de resultado, influenciado pelos atributos (campo b). */
  E.pickOutcome = function (outs) {
    if (!Array.isArray(outs)) return outs;
    if (outs.length === 1) return outs[0];
    const s = MV.state;
    return R.weighted(outs, o => {
      let f = 1;
      if (o.b) for (const k in o.b) { const v = s.stats[k]; if (v != null) f += o.b[k] * (v - 50) / 50; }
      return (o.w == null ? 1 : o.w) * E.clamp(f, 0.05, 3);
    });
  };

  E.makeCtx = function (ev) {
    const ctx = { roles: {}, ev };
    (ev._roles || []).forEach(r => {
      const c = E.candidates(r, ev);
      if (c.length) ctx.roles[r] = R.pick(c);
    });
    // Se o evento usa {parceiro} e {namorado}, é a mesma pessoa.
    if (ctx.roles.namorado && ctx.roles.parceiro) ctx.roles.parceiro = ctx.roles.namorado;
    if (ev.vars && ev.vars.valor != null) ctx.valor = E.money(E.base(ev.vars.valor));
    return ctx;
  };

  /** Escolha disponível? Retorna 'hidden', 'disabled' ou 'ok'. */
  E.choiceState = function (ch) {
    if (ch.cond && !E.condOk(ch.cond)) return 'hidden';
    if (ch.req && ch.req.dinheiro && MV.state.money < E.base(ch.req.dinheiro)) return 'disabled';
    return 'ok';
  };

  /** Executa um evento: automático (registra direto) ou com escolhas (abre pop-up). */
  E.runEvent = function (ev) {
    const s = MV.state;
    if (ev.id) s.seen[ev.id] = s.char.age;
    const ctx = E.makeCtx(ev);
    if (!ev.choices) {
      const out = ev.out ? E.pickOutcome(ev.out) : { text: ev.text, fx: ev.fx };
      E.apply(out.fx, ctx);
      const extra = out.run ? out.run(ctx) : null;
      E.log(E.fmt((extra && extra.text) || out.text || ev.text, ctx), (extra && extra.tone) || out.type || E.tone(out.fx));
      return;
    }
    ctx.intro = E.fmt(ev.text, ctx);
    MV.ui.enqueue(() => MV.ui.eventModal(ev, ctx));
  };

  /** Resolve a escolha i de um evento. Devolve {text, chips, tone}. */
  E.choose = function (ev, i, ctx) {
    const ch = ev.choices[i];
    const out = E.pickOutcome(ch.out);
    const chips = E.apply(out.fx, ctx);
    // Eventos criados por código podem ter run(ctx) que devolve {text, tone, chips}
    const extra = out.run ? out.run(ctx) : null;
    if (extra && extra.chips) chips.push.apply(chips, extra.chips);
    const text = E.fmt(extra && extra.text ? extra.text : out.text, ctx);
    const tone = (extra && extra.tone) || out.type || E.tone(out.fx);
    if (text) E.log(text, tone);
    E.afterAction();
    return { text, chips, tone };
  };

  /** Sorteia de 1 a 4 eventos do ano. */
  E.rollEvents = function () {
    const s = MV.state;
    const age = s.char.age;
    const n = age <= 2 ? R.pick([1, 1, 2]) : s.crime.prison ? R.pick([1, 1, 2]) : R.pick([1, 1, 2, 2, 2, 3, 3, 4]);
    const pool = MV.data.events.filter(E.eligible);
    for (let i = 0; i < n && pool.length; i++) {
      const ev = R.weighted(pool, e => (e.w == null ? 1 : e.w));
      pool.splice(pool.indexOf(ev), 1);
      // um evento anterior pode ter mudado a situação (ex.: término de namoro)
      if (E.eligible(ev)) E.runEvent(ev);
    }
  };

  /* ---------------------------------------------------------------------
     Efeitos
     --------------------------------------------------------------------- */
  E.apply = function (fx, ctx) {
    ctx = ctx || { roles: {} };
    ctx.roles = ctx.roles || {};
    const s = MV.state;
    const chips = [];
    if (!fx) return chips;
    const rels = MV.sys.relations;
    const val = v => Array.isArray(v) ? R.int(v[0], v[1]) : v;

    // Pessoas novas primeiro, para que {novo} funcione nos textos.
    if (fx.novoAmigo) {
      ctx.novo = rels.addFriend(fx.novoAmigo === 'npc' ? ctx.npc : null);
      chips.push({ t: '🤝 Nova amizade', c: 'good' });
    }
    if (fx.novoParceiro) {
      const p = rels.addPartner(ctx.crush);
      if (p) { ctx.novo = p; chips.push({ t: '❤️ Novo amor', c: 'good' }); }
    }
    if (fx.novoPet) {
      ctx.novo = rels.addPet(fx.novoPet === 'aleatorio' ? null : fx.novoPet);
      chips.push({ t: '🐾 Novo pet', c: 'good' });
    }
    if (fx.novoIrmao) {
      ctx.novo = rels.addSibling();
      chips.push({ t: '👶 Bebê na família', c: 'good' });
    }
    if (fx.filho) {
      const partner = ctx.roles.parceiro || E.find(p => p.rel === 'parceiro' || p.rel === 'conjuge');
      const kid = rels.haveChild(partner);
      if (kid) { ctx.novo = kid; chips.push({ t: '👶 Nasceu!', c: 'good' }); }
    }

    for (const k of STATS) {
      if (fx[k] != null) {
        const d = val(fx[k]);
        if (d) { E.addStat(k, d); if (k !== 'karma') chips.push(E.chipStat(k, d)); }
      }
    }
    if (fx.dinheiro != null) {
      const d = Math.round(val(fx.dinheiro) * E.k());
      s.money += d;
      ctx.valor = E.money(Math.abs(d));
      if (d) chips.push({ t: (d > 0 ? '+' : '−') + E.money(Math.abs(d)), c: d > 0 ? 'good' : 'bad' });
    }
    if (fx.dinheiroPct != null) {
      const d = Math.round(Math.max(0, s.money) * fx.dinheiroPct / 100);
      s.money += d;
      ctx.valor = E.money(Math.abs(d));
      if (d) chips.push({ t: (d > 0 ? '+' : '−') + E.money(Math.abs(d)), c: d > 0 ? 'good' : 'bad' });
    }
    if (fx.fama) {
      const d = val(fx.fama);
      s.fame = E.clamp(s.fame + d, 0, 100);
      chips.push({ t: (d > 0 ? '+' : '') + d + ' Fama', c: d > 0 ? 'good' : 'bad' });
    }
    if (fx.flag) [].concat(fx.flag).forEach(f => { s.flags[f] = true; });
    if (fx.unflag) [].concat(fx.unflag).forEach(f => { delete s.flags[f]; });
    if (fx.count) [].concat(fx.count).forEach(c => E.count(c));
    if (fx.rel) {
      [].concat(fx.rel).forEach(r => {
        const p = r.who === 'novo' ? ctx.novo : E.who(r.who, ctx);
        if (p) E.addRel(p, val(r.d));
      });
    }
    if (fx.nota != null && s.edu.stage !== 'none') {
      const d = val(fx.nota);
      s.edu.perf = E.clamp(s.edu.perf + d, 0, 100);
      chips.push({ t: (d > 0 ? '+' : '') + d + ' Nota', c: d > 0 ? 'good' : 'bad' });
    }
    if (fx.desempenho != null && s.job) {
      const d = val(fx.desempenho);
      s.job.perf = E.clamp(s.job.perf + d, 0, 100);
      chips.push({ t: (d > 0 ? '+' : '') + d + ' Desempenho', c: d > 0 ? 'good' : 'bad' });
    }
    if (fx.doenca) {
      const d = MV.sys.health.contract(fx.doenca === 'aleatoria' ? null : fx.doenca, true);
      if (d) chips.push({ t: '🦠 ' + d.name, c: 'bad' });
    }
    if (fx.curar) MV.sys.health.cureRandom();
    if (fx.terminar) { const p = E.who(fx.terminar, ctx); if (p) { rels.breakup(p, true); chips.push({ t: '💔 Fim do relacionamento', c: 'bad' }); } }
    if (fx.reatar) {
      const p = E.who(fx.reatar, ctx);
      if (p) { p.rel = 'parceiro'; p.since = s.char.age; p.relation = Math.max(p.relation, 60); chips.push({ t: '❤️ Voltamos!', c: 'good' }); }
    }
    if (fx.remover) { const p = E.who(fx.remover, ctx); if (p) s.people = s.people.filter(x => x !== p); }
    if (fx.demitido && s.job) { MV.sys.career.leave('demitido', true); chips.push({ t: '📦 Sem emprego', c: 'bad' }); }
    if (fx.promocao && s.job) MV.sys.career.promote(true);
    if (fx.expulso) MV.sys.education.expel(true);
    if (fx.prisao) MV.sys.crime.imprison(val(fx.prisao));
    if (fx.especial) {
      const fn = E.specials[fx.especial];
      if (fn) fn(ctx, fx, chips);
      else console.warn('[BitDuda] Efeito especial desconhecido:', fx.especial);
    }
    if (fx.conquista) E.unlock(fx.conquista);
    if (fx.morte) E.kill(fx.morte);
    return chips;
  };

  /** Efeitos especiais referenciados pelos eventos (fx.especial). */
  E.specials = {
    casar(ctx) {
      const p = E.who('namorado', ctx);
      if (p) MV.sys.relations.marry(p, 0, true);
    },
    empregoPublico() {
      MV.state.flags.servidor = true;
      MV.sys.career.hire('servidor', true);
    },
    mudarCidade() {
      const c = E.country();
      const opts = c.cities.filter(x => x !== MV.state.char.city);
      if (opts.length) MV.state.char.city = R.pick(opts);
    },
    reduzirPena(ctx, fx, chips) { MV.sys.crime.changeSentence(-1); if (chips) chips.push({ t: '⚖️ −1 ano de pena', c: 'good' }); },
    aumentarPena(ctx, fx, chips) { MV.sys.crime.changeSentence(R.int(1, 2)); if (chips) chips.push({ t: '⚖️ Pena aumentada', c: 'bad' }); },
    fuga(ctx, fx, chips) { MV.sys.crime.escape(); if (chips) chips.push({ t: '🏃 Fuga!', c: 'good' }); },
    supletivo() { MV.sys.education.addDegree('medio'); }
  };

  /** Marca a morte (a tela de morte aparece quando os pop-ups terminam). */
  E.kill = function (cause) {
    const s = MV.state;
    if (s.dead) return;
    s.dead = true;
    s.death = { cause, age: s.char.age, year: E.year(s), finalized: false };
  };

  /* ---------------------------------------------------------------------
     Conquistas
     --------------------------------------------------------------------- */
  E.unlock = function (id) {
    const s = MV.state;
    if (s.achievements.indexOf(id) >= 0) return;
    const a = MV.data.achievements.find(x => x.id === id);
    if (!a) return;
    s.achievements.push(id);
    const isNew = MV.storage.unlockGlobal(id);
    MV.ui.toast(a.icon + ' Conquista: ' + a.name + (isNew ? ' (nova!)' : ''));
    MV.audio.play('achieve');
  };

  E.checkAchievements = function () {
    const s = MV.state;
    if (!s) return;
    MV.data.achievements.forEach(a => {
      if (s.achievements.indexOf(a.id) >= 0) return;
      let ok = false;
      try { ok = a.check(s); } catch (e) { ok = false; }
      if (ok) E.unlock(a.id);
    });
  };

  /* ---------------------------------------------------------------------
     Nova vida
     --------------------------------------------------------------------- */
  /**
   * opts: { first, last, g, pref, country, city, day, month, birthYear, seed }
   */
  E.newLife = function (o) {
    R.seed(o.seed);
    const s = {
      v: 1,
      id: o.id || ('v' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36)),
      seed: o.seed,
      rngState: 0,
      generation: o.generation || 1,
      lineage: o.lineage || [],
      char: {
        first: o.first, last: o.last, g: o.g, pref: o.pref || (o.g === 'F' ? 'M' : 'F'),
        country: o.country, city: o.city, birthYear: o.birthYear, birthDay: o.day, birthMonth: o.month, age: 0
      },
      stats: { felicidade: R.int(60, 95), saude: R.int(70, 100), inteligencia: R.int(15, 95), aparencia: R.int(15, 95), karma: R.int(40, 70) },
      money: 0,
      fame: 0,
      flags: {}, counters: {}, seen: {}, yearActions: {},
      people: [], nextPid: 1,
      edu: { stage: 'none', year: 0, perf: 60, course: null, degrees: [], paid: null, school: null },
      job: null, jobHistory: [], retired: false, pension: 0,
      assets: [], loans: [], market: null,
      diseases: [],
      crime: { record: [], prison: null, fugitive: false },
      log: [], achievements: [],
      family: { wealth: R.int(1, 5) },
      dead: false, death: null
    };
    MV.state = s;
    MV.sys.relations.generateFamily(s);
    MV.sys.assets.market();
    const mae = E.find('mae'), pai = E.find('pai');
    const date = String(o.day).padStart(2, '0') + '/' + String(o.month).padStart(2, '0') + '/' + o.birthYear;
    E.log('Nasci em ' + s.char.city + ', ' + E.country().name + ', no dia ' + date + '. Me chamaram de ' + s.char.first + '.', 'good');
    if (mae && pai) E.log('Meus pais são ' + mae.first + ' (' + mae.job + ') e ' + pai.first + ' (' + pai.job + ').', 'neutral');
    const sibs = s.people.filter(p => p.rel === 'irmao');
    if (sibs.length) E.log('Tenho ' + sibs.length + (sibs.length > 1 ? ' irmãos mais velhos: ' : ' irmão mais velho: ') + sibs.map(p => p.first).join(', ') + '.', 'neutral');
    return s;
  };

  /* ---------------------------------------------------------------------
     Finanças anuais
     --------------------------------------------------------------------- */
  E.finances = function (s) {
    const age = s.char.age;
    if (age < 18 || s.crime.prison) return;
    const k = E.k();
    const ownsHouse = s.assets.some(a => a.type === 'casa');
    const parentAlive = s.people.some(p => p.alive && (p.rel === 'mae' || p.rel === 'pai'));
    const withParents = !ownsHouse && !s.flags.saiuDeCasa && parentAlive && age <= 26;
    let cost;
    if (withParents) cost = s.job ? 1200 : 0; // sem renda, os pais bancam
    else cost = 3500 + (ownsHouse ? 0 : 6500);
    const spouse = E.find('conjuge');
    if (spouse && spouse.job && !withParents) cost *= 0.6;
    const minors = s.people.filter(p => p.alive && p.rel === 'filho' && p.age < 18).length;
    cost += minors * 2500;
    if (s.char.age >= 27 && !ownsHouse) s.flags.saiuDeCasa = true;
    cost = Math.round(cost * k);
    s.money -= cost;
    let msg = withParents
      ? (cost ? 'Ajudei em casa com ' + E.money(cost) + ' de despesas.' : 'Ainda moro com meus pais, que bancam as despesas.')
      : 'Gastei ' + E.money(cost) + ' com o custo de vida' + (ownsHouse ? '' : ' (incluindo aluguel)') + '.';
    // Empréstimos e financiamentos
    let paidLoans = false;
    s.loans.forEach(l => {
      if (l.start && s.char.age < l.start) return; // ainda em carência
      paidLoans = true;
      const pay = Math.min(l.yearly, l.remaining);
      s.money -= pay;
      l.remaining -= pay;
      if (l.remaining <= 0) E.log('Quitei o ' + l.name + '! 🎉', 'good');
    });
    s.loans = s.loans.filter(l => l.remaining > 0);
    if (paidLoans) msg += ' Também paguei parcelas de financiamentos.';
    E.log(msg, 'money');
    if (s.money < 0) {
      E.addStat('felicidade', -4);
      E.log('Estou no vermelho: devo ' + E.money(-s.money) + '. Isso tira meu sono.', 'bad');
    }
  };

  /* ---------------------------------------------------------------------
     Avançar um ano
     --------------------------------------------------------------------- */
  E.ageUp = function () {
    const s = MV.state;
    if (!s || s.dead || MV.ui.busy()) return;
    s.char.age++;
    s.yearActions = {};
    // garante o cabeçalho do ano no feed
    s.log.push({ age: s.char.age, year: E.year(s), items: [] });

    const sys = MV.sys;
    sys.health.yearly(s);
    sys.relations.yearly(s);
    if (sys.celebs) sys.celebs.yearly(s);
    sys.crime.yearly(s);
    sys.education.yearly(s);
    sys.career.yearly(s);
    sys.assets.yearly(s);
    E.finances(s);
    if (!s.dead) sys.health.checkDeath(s);
    if (!s.dead) E.rollEvents();
    E.checkAchievements();
    // remove o bloco do ano se ficou vazio (não deveria, mas por segurança)
    const last = s.log[s.log.length - 1];
    if (last && !last.items.length) last.items.push({ t: 'Um ano tranquilo, sem grandes novidades.', k: 'neutral' });
    MV.storage.save();
    MV.audio.play('age');
    MV.ui.refresh(true);
    MV.ui.runQueue();
  };

  /** Chamado após qualquer ação do jogador. */
  E.afterAction = function () {
    E.checkAchievements();
    MV.storage.save();
  };

  /** Chamado pela interface quando todos os pop-ups foram fechados. */
  E.afterQueue = function () {
    const s = MV.state;
    if (s && s.dead && s.death && !s.death.finalized) {
      MV.sys.death.finalize();
    }
  };
})();
