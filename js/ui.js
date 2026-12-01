/* =========================================================================
   BitDuda — ui.js
   Interface: telas, cabeçalho, barras de atributos, feed, painéis (sheets),
   pop-ups em fila, toasts e criação de personagem.
   Botões usam data-act / data-arg; as ações ficam em MV.actions.
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const U = MV.ui = {};
  const $ = sel => document.querySelector(sel);
  U.$ = $;

  /* ---------------------------------------------------------------------
     Utilidades de HTML
     --------------------------------------------------------------------- */
  U.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /** Linha clicável grande (padrão de lista do jogo). */
  U.row = function (o) {
    const act = o.lock ? 'locked' : o.act;
    const arg = o.lock ? o.lock : o.arg;
    return '<button class="row' + (o.lock ? ' locked' : '') + (o.cls ? ' ' + o.cls : '') + '" data-act="' + U.esc(act || '') + '" data-arg="' + U.esc(arg == null ? '' : arg) + '">' +
      '<span class="row-ic">' + (o.icon || '•') + '</span>' +
      '<span class="row-main"><span class="row-t">' + o.title + '</span>' + (o.sub ? '<span class="row-s">' + o.sub + '</span>' : '') + '</span>' +
      (o.right != null ? '<span class="row-r">' + o.right + '</span>' : '<span class="row-chev">' + (o.lock ? '🔒' : '›') + '</span>') +
      '</button>';
  };
  U.section = t => '<h3 class="sec">' + t + '</h3>';
  U.note = t => '<p class="note">' + t + '</p>';
  U.card = h => '<div class="card">' + h + '</div>';
  U.miniBar = function (v, cls) {
    v = Math.max(0, Math.min(100, Math.round(v)));
    const c = cls || (v < 30 ? 'low' : v < 60 ? 'mid' : 'high');
    return '<span class="mini"><span class="mini-fill ' + c + '" style="width:' + v + '%"></span></span>';
  };
  /** Controle segmentado (abas internas de um painel). */
  U.seg = function (opts, cur, act) {
    return '<div class="seg" role="tablist">' + opts.map(o =>
      '<button role="tab" aria-selected="' + (o.id === cur) + '" class="' + (o.id === cur ? 'on' : '') + '" data-act="' + act + '" data-arg="' + o.id + '">' + o.label + '</button>'
    ).join('') + '</div>';
  };

  /* ---------------------------------------------------------------------
     Telas
     --------------------------------------------------------------------- */
  U.show = function (id) {
    document.querySelectorAll('.screen').forEach(el => { el.hidden = el.id !== id; });
    if (id !== 'screen-game') U.closeSheet();
  };

  /* ---------------------------------------------------------------------
     Tela inicial
     --------------------------------------------------------------------- */
  U.renderStart = function () {
    const slots = MV.storage.slots();
    const act = MV.storage.active();
    const cur = slots.find(x => x.id === act);
    let html = '<div class="start-wrap">' +
      '<img class="logo" src="icons/icon.svg" alt="" width="112" height="112">' +
      '<h1 class="brand">BitDuda</h1>' +
      '<p class="tagline">Cada escolha, uma história.</p>' +
      '<div class="start-btns">';
    if (cur) {
      html += '<button class="btn primary big" data-act="continueLife" data-arg="' + U.esc(cur.id) + '">▶ Continuar: ' + U.esc(cur.name) + ' (' + cur.age + ' anos' + (cur.alive ? '' : ', †') + ')</button>';
    }
    html += '<button class="btn ' + (cur ? '' : 'primary ') + 'big" data-act="newLifeScreen">✨ Nova vida</button>';
    if (slots.length) html += '<button class="btn big" data-act="savesMenu">💾 Vidas salvas (' + slots.length + ')</button>';
    html += '<button class="btn" data-act="graveyard">🪦 Cemitério</button>' +
      '<button class="btn" data-act="achievementsMenu">🏆 Conquistas</button>' +
      '<button class="btn ghost" data-act="howTo">❓ Como jogar</button>' +
      '</div></div>';
    $('#screen-start').innerHTML = html;
    U.show('screen-start');
  };

  /* ---------------------------------------------------------------------
     Criação de personagem
     --------------------------------------------------------------------- */
  U.create = null; // estado do formulário

  function randomFirst(g, countryId) {
    const c = MV.data.countries.find(x => x.id === countryId) || MV.data.countries[0];
    const nm = MV.data.names[c.names];
    const list = g === 'F' ? nm.f : nm.m;
    return list[Math.floor(Math.random() * list.length)];
  }
  function randomLast(countryId) {
    const c = MV.data.countries.find(x => x.id === countryId) || MV.data.countries[0];
    const nm = MV.data.names[c.names];
    return nm.last[Math.floor(Math.random() * nm.last.length)];
  }

  U.renderCreate = function (preset) {
    const now = new Date();
    const g = Math.random() < 0.5 ? 'M' : 'F';
    const c = U.create = preset || {
      g, pref: g === 'M' ? 'F' : 'M', country: 'br', city: 'São Paulo',
      first: randomFirst(g, 'br'), last: randomLast('br'),
      day: 1 + Math.floor(Math.random() * 28), month: 1 + Math.floor(Math.random() * 12),
      birthYear: now.getFullYear(), seed: MV.randomSeed()
    };
    const country = MV.data.countries.find(x => x.id === c.country);
    const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    const opt = (v, label, sel) => '<option value="' + U.esc(v) + '"' + (sel ? ' selected' : '') + '>' + U.esc(label) + '</option>';
    const tog = (field, val, label) => '<button type="button" class="tog' + (c[field] === val ? ' on' : '') + '" data-act="createSet" data-arg="' + field + ':' + val + '">' + label + '</button>';

    let h = '<div class="create-wrap">' +
      '<div class="create-head"><button class="icon-btn" data-act="backToStart" aria-label="Voltar">‹</button><h2>Nova vida</h2><button class="icon-btn" data-act="createRandom" aria-label="Tudo aleatório">🎲</button></div>' +
      '<form id="create-form" autocomplete="off" onsubmit="return false">' +
      '<label class="fld"><span>Nome</span><div class="inrow"><input id="cf-first" maxlength="20" value="' + U.esc(c.first) + '"><button type="button" class="icon-btn" data-act="createRandName" data-arg="first" aria-label="Nome aleatório">🎲</button></div></label>' +
      '<label class="fld"><span>Sobrenome</span><div class="inrow"><input id="cf-last" maxlength="24" value="' + U.esc(c.last) + '"><button type="button" class="icon-btn" data-act="createRandName" data-arg="last" aria-label="Sobrenome aleatório">🎲</button></div></label>' +
      '<div class="fld"><span>Gênero</span><div class="tog-row">' + tog('g', 'M', '👦 Masculino') + tog('g', 'F', '👧 Feminino') + '</div></div>' +
      '<div class="fld"><span>Interesse amoroso</span><div class="tog-row">' + tog('pref', 'M', 'Homens') + tog('pref', 'F', 'Mulheres') + tog('pref', 'A', 'Ambos') + '</div></div>' +
      '<label class="fld"><span>País</span><select id="cf-country">' + MV.data.countries.map(x => opt(x.id, x.flag + ' ' + x.name, x.id === c.country)).join('') + '</select></label>' +
      '<label class="fld"><span>Cidade</span><select id="cf-city">' + country.cities.map(x => opt(x, x, x === c.city)).join('') + '</select></label>' +
      '<div class="fld"><span>Data de nascimento</span><div class="date-row">' +
      '<select id="cf-day" aria-label="Dia">' + Array.from({ length: 31 }, (_, i) => opt(i + 1, i + 1, i + 1 === c.day)).join('') + '</select>' +
      '<select id="cf-month" aria-label="Mês">' + months.map((m, i) => opt(i + 1, m, i + 1 === c.month)).join('') + '</select>' +
      '<input id="cf-year" type="number" inputmode="numeric" min="1900" max="2200" value="' + c.birthYear + '" aria-label="Ano">' +
      '</div></div>' +
      '<label class="fld"><span>Seed (semente da sorte)</span><div class="inrow"><input id="cf-seed" maxlength="24" value="' + U.esc(c.seed) + '" autocapitalize="characters"><button type="button" class="icon-btn" data-act="createRandSeed" aria-label="Nova seed">🎲</button></div>' +
      '<small>Mesma seed + mesmas escolhas = mesma vida.</small></label>' +
      '<button type="button" class="btn primary big" data-act="createBirth">👶 Nascer!</button>' +
      '</form></div>';
    $('#screen-create').innerHTML = h;
    U.show('screen-create');

    // Campos que dependem de "change"
    $('#cf-country').addEventListener('change', e => {
      U.readCreate();
      const cc = MV.data.countries.find(x => x.id === e.target.value);
      U.create.country = cc.id;
      U.create.city = cc.cities[0];
      U.create.first = randomFirst(U.create.g, cc.id);
      U.create.last = randomLast(cc.id);
      U.renderCreate(U.create);
    });
  };

  /** Lê os campos do formulário para U.create. */
  U.readCreate = function () {
    const c = U.create;
    if (!c || !$('#cf-first')) return c;
    c.first = $('#cf-first').value.trim();
    c.last = $('#cf-last').value.trim();
    c.country = $('#cf-country').value;
    c.city = $('#cf-city').value;
    c.day = parseInt($('#cf-day').value, 10) || 1;
    c.month = parseInt($('#cf-month').value, 10) || 1;
    c.birthYear = parseInt($('#cf-year').value, 10) || new Date().getFullYear();
    c.seed = $('#cf-seed').value.trim().toUpperCase() || MV.randomSeed();
    return c;
  };
  U.randomFirst = randomFirst;
  U.randomLast = randomLast;

  /* ---------------------------------------------------------------------
     Tela do jogo
     --------------------------------------------------------------------- */
  U.avatar = function (s) {
    const a = s.char.age, F = s.char.g === 'F';
    if (s.dead) return '🪦';
    if (a < 2) return '👶';
    if (a < 13) return F ? '👧' : '👦';
    if (a < 18) return F ? '👱‍♀️' : '🧑';
    if (a < 60) return F ? '👩' : '👨';
    return F ? '👵' : '👴';
  };

  U.statusLine = function (s) {
    const o = s.char.g === 'F' ? 'a' : 'o';
    if (s.crime.prison) return '⛓️ Na prisão · faltam ' + Math.max(0, s.crime.prison.years - s.crime.prison.served) + ' ano(s)';
    if (s.crime.fugitive) return '🏃 Foragid' + o;
    if (s.job) return '💼 ' + U.esc(s.job.title);
    const ed = MV.sys.education.stageLabel(s);
    if (ed) return '🎓 ' + ed;
    if (s.retired) return '🏖️ Aposentad' + o;
    if (s.char.age < 6) return '🧸 Primeira infância';
    if (s.char.age < 18) return '🎒 Sem escola';
    return '📭 Desempregad' + o;
  };

  U.renderHeader = function () {
    const s = MV.state;
    if (!s) return;
    const E = MV.engine;
    $('#hd-avatar').textContent = U.avatar(s);
    $('#hd-name').textContent = s.char.first + ' ' + s.char.last;
    $('#hd-sub').innerHTML = s.char.age + (s.char.age === 1 ? ' ano' : ' anos') + ' · ' + E.country().flag + ' ' + U.esc(s.char.city) + '<br>' + U.statusLine(s);
    const m = $('#hd-money');
    m.textContent = E.money(s.money);
    m.classList.toggle('neg', s.money < 0);
  };

  U.renderStats = function () {
    const s = MV.state;
    if (!s) return;
    const E = MV.engine;
    $('#stats').innerHTML = ['felicidade', 'saude', 'inteligencia', 'aparencia'].map(k => {
      const v = s.stats[k];
      const c = v < 30 ? 'low' : v < 60 ? 'mid' : 'high';
      return '<div class="stat"><span class="stat-l">' + E.ICON[k] + ' ' + E.LABEL[k] + '</span>' +
        '<span class="bar"><span class="fill ' + c + '" style="width:' + v + '%"></span></span><span class="stat-v">' + v + '%</span></div>';
    }).join('');
  };

  U.renderFeed = function (scroll) {
    const s = MV.state;
    if (!s) return;
    const feed = $('#feed');
    const blocks = s.log.slice(-150);
    feed.innerHTML = blocks.map(b => {
      const head = b.age === 0 ? '🍼 Nascimento · ' + b.year : 'Aos ' + b.age + (b.age === 1 ? ' ano' : ' anos') + ' · ' + b.year;
      return '<section class="year"><h4>' + head + '</h4>' +
        b.items.map(it => '<p class="ev ' + it.k + '">' + U.esc(it.t) + '</p>').join('') + '</section>';
    }).join('');
    if (scroll) requestAnimationFrame(() => { feed.scrollTop = feed.scrollHeight; });
  };

  U.renderNav = function () {
    const s = MV.state;
    const btn = $('#btn-age');
    if (!btn || !s) return;
    btn.disabled = !!s.dead;
    $('#btn-age-label').textContent = s.char.age === 0 ? 'Crescer' : 'Envelhecer';
  };

  /** Atualiza tudo que depende do estado. */
  U.refresh = function (scroll) {
    if (!MV.state) return;
    U.renderHeader();
    U.renderStats();
    U.renderFeed(scroll);
    U.renderNav();
    U.renderSheet();
  };

  U.enterGame = function () {
    U.show('screen-game');
    U.refresh(true);
    if (MV.state.dead) {
      if (MV.state.death && MV.state.death.finalized) MV.sys.death.showScreen();
      else MV.engine.afterQueue();
    }
  };

  /* ---------------------------------------------------------------------
     Painéis (sheets) com pilha de navegação
     --------------------------------------------------------------------- */
  U.stack = [];

  /** Abre um painel. root=true limpa a pilha (abas da barra inferior). */
  U.openSheet = function (title, render, root) {
    if (root) U.stack = [];
    U.stack.push({ title, render });
    const el = $('#sheet');
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add('open'));
    U.renderSheet();
    $('#sheet-body').scrollTop = 0;
    MV.audio.play('open');
  };

  U.renderSheet = function () {
    const top = U.stack[U.stack.length - 1];
    if (!top || $('#sheet').hidden) return;
    const body = $('#sheet-body');
    const y = body.scrollTop;
    $('#sheet-title').textContent = typeof top.title === 'function' ? top.title() : top.title;
    $('#sheet-back').style.visibility = U.stack.length > 1 ? 'visible' : 'hidden';
    try {
      body.innerHTML = top.render();
    } catch (e) {
      console.error(e);
      body.innerHTML = U.note('Ops, algo deu errado ao abrir este painel.');
    }
    body.scrollTop = y;
  };

  U.backSheet = function () {
    if (U.stack.length > 1) { U.stack.pop(); U.renderSheet(); $('#sheet-body').scrollTop = 0; }
    else U.closeSheet();
  };

  U.closeSheet = function () {
    const el = $('#sheet');
    if (!el || el.hidden) return;
    U.stack = [];
    el.classList.remove('open');
    setTimeout(() => { if (!U.stack.length) el.hidden = true; }, 220);
  };

  /* ---------------------------------------------------------------------
     Pop-ups (modais) em fila
     --------------------------------------------------------------------- */
  U.q = [];
  U.modalOpen = false;
  U._replaced = false;

  U.busy = () => U.modalOpen || U.q.length > 0;
  U.enqueue = fn => { U.q.push(fn); };

  U.runQueue = function () {
    if (U.modalOpen) return;
    const fn = U.q.shift();
    if (fn) {
      fn();
      if (!U.modalOpen) U.runQueue();
    } else if (MV.engine && MV.state) {
      MV.engine.afterQueue();
    }
  };

  /**
   * Abre (ou substitui) o pop-up.
   * o: { icon, title, text, html, chips:[{t,c}], buttons:[{label, sub, cls, disabled, onClick}] }
   */
  U.modal = function (o) {
    const wrap = $('#modal');
    const box = wrap.querySelector('.modal');
    if (U.modalOpen) U._replaced = true;
    U.modalOpen = true;
    let h = '';
    if (o.icon) h += '<div class="m-icon">' + o.icon + '</div>';
    if (o.title) h += '<h3 class="m-title">' + U.esc(o.title) + '</h3>';
    if (o.text) h += '<p class="m-text">' + U.esc(o.text) + '</p>';
    if (o.html) h += o.html;
    if (o.chips && o.chips.length) h += '<div class="chips">' + o.chips.map(c => '<span class="chip ' + (c.c || '') + '">' + U.esc(c.t) + '</span>').join('') + '</div>';
    h += '<div class="m-btns"></div>';
    box.innerHTML = h;
    const btns = o.buttons && o.buttons.length ? o.buttons : [{ label: 'OK', cls: 'primary' }];
    const holder = box.querySelector('.m-btns');
    btns.forEach(b => {
      const el = document.createElement('button');
      el.className = 'btn ' + (b.cls || '');
      el.innerHTML = U.esc(b.label) + (b.sub ? '<small>' + U.esc(b.sub) + '</small>' : '');
      if (b.disabled) { el.disabled = true; el.classList.add('disabled'); }
      el.addEventListener('click', () => {
        if (el.disabled) return;
        MV.audio.play('click');
        U._replaced = false;
        if (b.onClick) {
          try { b.onClick(); } catch (e) { console.error(e); }
        }
        if (!U._replaced) U.closeModal();
      });
      holder.appendChild(el);
    });
    wrap.hidden = false;
    requestAnimationFrame(() => wrap.classList.add('open'));
    const first = holder.querySelector('button:not([disabled])');
    if (first) first.focus({ preventScroll: true });
  };

  U.closeModal = function () {
    const wrap = $('#modal');
    wrap.classList.remove('open');
    wrap.hidden = true;
    U.modalOpen = false;
    U.refresh();
    U.runQueue();
  };

  /** Resultado de uma ação: texto + chips de efeitos. */
  U.result = function (text, chips, tone, title) {
    const icon = tone === 'good' ? '🎉' : tone === 'bad' ? '😬' : tone === 'money' ? '💰' : '📝';
    MV.audio.play(tone === 'good' ? 'good' : tone === 'bad' ? 'bad' : tone === 'money' ? 'money' : 'click');
    U.modal({ icon, title: title || '', text, chips });
  };

  /** Pergunta com várias opções. options: [{label, sub, disabled, cls, fn}] */
  U.ask = function (o) {
    const buttons = o.options.map(op => ({ label: op.label, sub: op.sub, disabled: op.disabled, cls: op.cls, onClick: op.fn }));
    if (o.cancel !== false) buttons.push({ label: o.cancelLabel || 'Cancelar', cls: 'ghost' });
    U.modal({ icon: o.icon, title: o.title, text: o.text, html: o.html, buttons });
  };

  U.confirm = function (text, onYes, yesLabel, danger) {
    U.modal({
      icon: danger ? '⚠️' : '❔', text,
      buttons: [{ label: yesLabel || 'Sim', cls: danger ? 'danger' : 'primary', onClick: onYes }, { label: 'Cancelar', cls: 'ghost' }]
    });
  };

  /** Pop-up de um evento aleatório com escolhas. */
  U.eventModal = function (ev, ctx) {
    const E = MV.engine;
    const buttons = [];
    ev.choices.forEach((ch, i) => {
      const st = E.choiceState(ch);
      if (st === 'hidden') return;
      let sub = '';
      if (ch.req && ch.req.dinheiro) sub = 'Custa ' + E.money(E.base(ch.req.dinheiro));
      buttons.push({
        label: E.fmt(ch.t, ctx), sub, disabled: st === 'disabled',
        onClick: () => {
          const r = E.choose(ev, i, ctx);
          U.result(r.text, r.chips, r.tone);
        }
      });
    });
    MV.audio.play('open');
    U.modal({ icon: ev.icon || '✨', title: 'Aos ' + MV.state.char.age + ' anos...', text: ctx.intro, buttons });
  };

  /* ---------------------------------------------------------------------
     Toasts
     --------------------------------------------------------------------- */
  U.toast = function (msg) {
    const box = $('#toasts');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }, 3200);
  };

  /* ---------------------------------------------------------------------
     Tema
     --------------------------------------------------------------------- */
  U.applyTheme = function (theme) {
    const root = document.documentElement;
    // 'light' (padrão, rosa), 'dark' (azul) ou 'auto' (segue o sistema)
    const t = theme === 'dark' || theme === 'auto' ? theme : 'light';
    root.setAttribute('data-theme', t);
    const dark = t === 'dark' || (t === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    root.style.colorScheme = dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (meta) meta.setAttribute('content', dark ? '#001D39' : '#FB6F92');
  };

  /* ---------------------------------------------------------------------
     Despachante de cliques (delegação)
     --------------------------------------------------------------------- */
  U.bind = function () {
    document.addEventListener('click', e => {
      const el = e.target.closest('[data-act]');
      if (!el) return;
      if (el.closest('#modal')) return; // modais têm seus próprios listeners
      const fn = MV.actions[el.dataset.act];
      if (!fn) return;
      e.preventDefault();
      if (!el.dataset.silent) MV.audio.play('click');
      try {
        fn(el.dataset.arg, el);
      } catch (err) {
        console.error(err);
        U.toast('Ops! Algo deu errado.');
      }
      if (MV.state && !$('#screen-game').hidden) {
        U.renderHeader(); U.renderStats(); U.renderNav();
        if (!U.modalOpen) { U.renderFeed(false); U.renderSheet(); }
      }
    });
    $('#sheet-back').addEventListener('click', () => U.backSheet());
    $('#sheet-close').addEventListener('click', () => U.closeSheet());
    $('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') U.closeSheet(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !U.modalOpen) U.backSheet();
    });
  };
})();
