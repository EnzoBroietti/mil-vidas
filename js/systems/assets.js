/* =========================================================================
   Mil Vidas — systems/assets.js
   Compra e venda de imóveis e veículos, financiamento, manutenção,
   valorização/desvalorização e moradia.
   ========================================================================= */
(function () {
  'use strict';
  const MV = window.MV;
  const R = MV.rng;
  const E = MV.engine;
  const A = MV.sys.assets = {};
  const U = () => MV.ui;

  A.model = (type, id) => (type === 'casa' ? MV.data.houses : MV.data.cars).find(m => m.id === id);

  /** Valor de venda considerando o estado de conservação. */
  A.saleValue = a => Math.round(a.value * (0.6 + 0.4 * a.cond / 100));

  /** Patrimônio total (dinheiro + bens − dívidas). */
  A.netWorth = function (s) {
    s = s || MV.state;
    const assets = s.assets.reduce((t, a) => t + A.saleValue(a), 0);
    const debts = s.loans.reduce((t, l) => t + l.remaining, 0);
    return s.money + assets - debts;
  };

  /** Mercado do ano (gerado uma vez por ano). */
  A.market = function () {
    const s = MV.state;
    const y = E.year(s);
    if (!s.market || s.market.year !== y) {
      const gen = (list, type) => R.shuffle(list).slice(0, 6).map(m => ({
        type, model: m.id,
        price: Math.round(E.base(m.base) * R.range(0.75, 1.3)),
        cond: type === 'carro' && R.chance(0.4) ? 100 : R.int(45, 100)
      })).sort((x, z) => x.price - z.price);
      s.market = { year: y, casa: gen(MV.data.houses, 'casa'), carro: gen(MV.data.cars, 'carro') };
    }
    return s.market;
  };

  /* ---------------------------------------------------------------------
     Passagem do ano
     --------------------------------------------------------------------- */
  A.yearly = function (s) {
    A.market(); // gera o mercado do ano aqui (e não ao abrir a aba) para a seed ser reproduzível
    if (!s.assets.length) return;
    let upkeep = 0;
    s.assets.forEach(a => {
      const m = A.model(a.type, a.model) || { trend: 0, upkeep: 2 };
      const noise = a.type === 'casa' ? R.int(-4, 4) : R.int(-3, 3);
      a.value = Math.max(0, Math.round(a.value * (1 + (m.trend + noise) / 100)));
      a.cond = E.clamp(a.cond - (a.type === 'casa' ? R.int(1, 4) : R.int(3, 8)), 0, 100);
      upkeep += Math.round(a.value * m.upkeep / 100);
    });
    if (s.crime.prison) upkeep = Math.round(upkeep / 2);
    s.money -= upkeep;
    E.log('Gastei ' + E.money(upkeep) + ' com manutenção, impostos e seguro dos meus bens.', 'money');
    const broken = s.assets.find(a => a.type === 'carro' && a.cond < 20);
    if (broken && R.chance(0.4)) {
      const cost = Math.round(broken.value * 0.1) + E.base(200);
      s.money -= cost;
      E.log('Meu ' + broken.name.toLowerCase() + ' quebrou de novo. Conserto: ' + E.money(cost) + '.', 'bad');
    }
  };

  /* ---------------------------------------------------------------------
     Compra e venda
     --------------------------------------------------------------------- */
  A.buy = function (type, idx) {
    const s = MV.state;
    if (s.char.age < 18) { U().toast('Você precisa ter 18 anos.'); return; }
    if (s.crime.prison) { U().toast('Não dá para fazer compras na prisão.'); return; }
    const item = A.market()[type][+idx];
    if (!item) return;
    const m = A.model(type, item.model);
    const down = Math.round(item.price * 0.2);
    const years = type === 'casa' ? 15 : 5;
    const total = Math.round(item.price * 0.8 * (type === 'casa' ? 1.45 : 1.25));
    const hasIncome = !!s.job || s.retired;
    const finish = (financed) => {
      s.market[type].splice(+idx, 1);
      const asset = { uid: 'a' + Date.now().toString(36) + R.int(0, 9999), type, model: m.id, name: m.name, icon: m.icon, value: item.price, cond: item.cond, bought: s.char.age, price: item.price };
      s.assets.push(asset);
      if (financed) {
        s.money -= down;
        s.loans.push({ kind: type, assetUid: asset.uid, name: 'financiamento do ' + m.name.toLowerCase(), remaining: total, yearly: Math.round(total / years) });
      } else s.money -= item.price;
      if (type === 'casa') s.flags.saiuDeCasa = true;
      E.addStat('felicidade', type === 'casa' ? 10 : 6);
      const t = 'Comprei ' + (type === 'casa' ? 'um imóvel: ' : 'um veículo: ') + m.name.toLowerCase() + ' por ' + E.money(item.price) + (financed ? ' (financiado)' : '') + '. ' + m.icon;
      E.log(t, 'good');
      E.afterAction();
      U().result(t, [E.chipStat('felicidade', type === 'casa' ? 10 : 6), { t: '−' + E.money(financed ? down : item.price), c: 'bad' }], 'good', 'Compra feita!');
    };
    U().ask({
      icon: m.icon, title: m.name, text: 'Preço: ' + E.money(item.price) + ' · Conservação: ' + item.cond + '%',
      options: [
        { label: 'Pagar à vista', sub: E.money(item.price), disabled: s.money < item.price, fn: () => finish(false) },
        { label: 'Financiar em ' + years + ' anos', sub: 'Entrada ' + E.money(down) + ' + ' + E.money(Math.round(total / years)) + '/ano' + (hasIncome ? '' : ' · exige renda'), disabled: s.money < down || !hasIncome, fn: () => finish(true) }
      ]
    });
  };

  A.sell = function (uid) {
    const s = MV.state;
    const a = s.assets.find(x => x.uid === uid);
    if (!a) return;
    const loan = s.loans.find(l => l.assetUid === uid);
    const val = A.saleValue(a);
    const net = val - (loan ? loan.remaining : 0);
    U().confirm('Vender ' + a.name.toLowerCase() + ' por ' + E.money(val) + '?' + (loan ? ' O financiamento restante (' + E.money(loan.remaining) + ') será quitado com a venda.' : ''), () => {
      s.assets = s.assets.filter(x => x !== a);
      if (loan) s.loans = s.loans.filter(l => l !== loan);
      s.money += net;
      const t = 'Vendi ' + a.name.toLowerCase() + ' por ' + E.money(val) + '.';
      E.log(t, 'money');
      E.afterAction();
      U().result(t, [{ t: (net >= 0 ? '+' : '−') + E.money(Math.abs(net)), c: net >= 0 ? 'good' : 'bad' }], 'money', 'Venda');
      U().backSheet();
    }, 'Vender');
  };

  A.repair = function (uid) {
    const s = MV.state;
    const a = s.assets.find(x => x.uid === uid);
    if (!a) return;
    const cost = Math.round(a.value * (100 - a.cond) / 100 * 0.3);
    if (cost <= 0) { U().toast('Está tudo em perfeito estado!'); return; }
    if (s.money < cost) { U().toast('Você precisa de ' + E.money(cost) + '.'); return; }
    s.money -= cost;
    a.cond = 100;
    a.value = Math.round(a.value * 1.03);
    const t = (a.type === 'casa' ? 'Reformei ' : 'Consertei ') + a.name.toLowerCase() + ' por ' + E.money(cost) + '. Ficou novinho!';
    E.log(t, 'good');
    E.afterAction();
    U().result(t, [{ t: '−' + E.money(cost), c: 'bad' }], 'good', a.type === 'casa' ? 'Reforma' : 'Conserto');
  };

  A.moveOut = function () {
    const s = MV.state;
    s.flags.saiuDeCasa = true;
    const t = 'Saí da casa dos meus pais e fui morar de aluguel. Liberdade (e boletos)!';
    E.addStat('felicidade', 5);
    E.log(t, 'good');
    E.afterAction();
    U().result(t, [E.chipStat('felicidade', 5)], 'good', 'Mudança');
  };

  A.moveBack = function () {
    const s = MV.state;
    delete s.flags.saiuDeCasa;
    const t = 'Voltei a morar com meus pais para economizar.';
    E.addStat('felicidade', -3);
    E.log(t, 'neutral');
    E.afterAction();
    U().result(t, [E.chipStat('felicidade', -3)], 'neutral', 'Mudança');
  };

  /* ---------------------------------------------------------------------
     Interface
     --------------------------------------------------------------------- */
  A.render = function () {
    const s = MV.state;
    const u = U();
    const a = s.char.age;
    let h = '';
    const parentAlive = s.people.some(p => p.alive && (p.rel === 'mae' || p.rel === 'pai'));
    const owns = s.assets.some(x => x.type === 'casa');
    let moradia = 'Com a família';
    if (s.crime.prison) moradia = 'Cela da prisão ⛓️';
    else if (owns) moradia = 'Imóvel próprio';
    else if (a >= 18 && (s.flags.saiuDeCasa || !parentAlive || a > 26)) moradia = 'Aluguel';
    const debts = s.loans.reduce((t, l) => t + l.remaining, 0);
    h += '<div class="card"><div class="kv"><span>🏠 Moradia</span><b>' + moradia + '</b></div>' +
      '<div class="kv"><span>💰 Dinheiro</span><b>' + E.money(s.money) + '</b></div>' +
      (debts ? '<div class="kv"><span>🧾 Dívidas</span><b>' + E.money(debts) + '</b></div>' : '') +
      '<div class="kv"><span>📊 Patrimônio líquido</span><b>' + E.money(A.netWorth(s)) + '</b></div></div>';
    if (a >= 18 && !owns && !s.crime.prison && parentAlive) {
      if (!s.flags.saiuDeCasa && a <= 26) h += u.row({ icon: '📦', title: 'Sair da casa dos pais', sub: 'Morar de aluguel (custo de vida maior)', act: 'assetMoveOut' });
      else if (s.flags.saiuDeCasa && a <= 30) h += u.row({ icon: '🏡', title: 'Voltar para a casa dos pais', sub: 'Economiza o aluguel', act: 'assetMoveBack' });
    }
    h += u.section('Meus bens');
    if (!s.assets.length) h += u.note('Você ainda não tem bens.');
    s.assets.forEach(x => {
      h += u.row({ icon: x.icon, title: u.esc(x.name), sub: 'Vale ' + E.money(A.saleValue(x)) + ' · conservação ' + x.cond + '%', act: 'assetOpen', arg: x.uid });
    });
    if (s.loans.length) {
      h += u.section('Financiamentos');
      s.loans.forEach(l => { h += '<div class="pill">🧾 ' + u.esc(l.name) + ': faltam ' + E.money(l.remaining) + ' (' + E.money(l.yearly) + '/ano' + (l.start && a < l.start ? ', começa aos ' + l.start : '') + ')</div>'; });
    }
    const lock = a < 18 ? 'Disponível a partir dos 18 anos.' : s.crime.prison ? 'Você está na prisão.' : null;
    const mk = A.market();
    ['casa', 'carro'].forEach(type => {
      h += u.section(type === 'casa' ? 'Imóveis à venda' : 'Veículos à venda');
      mk[type].forEach((it, i) => {
        const m = A.model(type, it.model);
        h += u.row({ icon: m.icon, title: m.name, sub: E.money(it.price) + ' · conservação ' + it.cond + '%' + (type === 'carro' && it.cond === 100 ? ' · 0 km' : ''), act: 'assetBuy', arg: type + '|' + i, lock });
      });
      if (!mk[type].length) h += u.note('Nada à venda este ano. Volte no ano que vem!');
    });
    return h;
  };

  A.renderAsset = function (uid) {
    const s = MV.state;
    const u = U();
    const a = s.assets.find(x => x.uid === uid);
    if (!a) return u.note('Este bem não é mais seu.');
    const loan = s.loans.find(l => l.assetUid === uid);
    const m = A.model(a.type, a.model) || { upkeep: 2, trend: 0 };
    return '<div class="person-card"><div class="p-ic">' + a.icon + '</div><div><div class="p-name">' + u.esc(a.name) + '</div>' +
      '<div class="p-sub">Comprado aos ' + a.bought + ' anos por ' + E.money(a.price) + '</div></div></div>' +
      '<div class="card"><div class="kv"><span>Valor de mercado</span><b>' + E.money(a.value) + '</b></div>' +
      '<div class="kv"><span>Valor de venda</span><b>' + E.money(A.saleValue(a)) + '</b></div>' +
      '<div class="kv"><span>Conservação</span>' + u.miniBar(a.cond) + '<b>' + a.cond + '%</b></div>' +
      '<div class="kv"><span>Manutenção anual</span><b>' + E.money(Math.round(a.value * m.upkeep / 100)) + '</b></div>' +
      '<div class="kv"><span>Tendência</span><b>' + (m.trend >= 0 ? '📈 valoriza' : '📉 desvaloriza') + '</b></div>' +
      (loan ? '<div class="kv"><span>Financiamento</span><b>faltam ' + E.money(loan.remaining) + '</b></div>' : '') + '</div>' +
      u.section('Ações') +
      u.row({ icon: '🛠️', title: a.type === 'casa' ? 'Reformar' : 'Consertar', sub: 'Custa ' + E.money(Math.round(a.value * (100 - a.cond) / 100 * 0.3)), act: 'assetRepair', arg: uid }) +
      u.row({ icon: '🏷️', title: 'Vender', sub: E.money(A.saleValue(a)), act: 'assetSell', arg: uid });
  };

  MV.actions.assetBuy = arg => { const [t, i] = String(arg).split('|'); A.buy(t, i); };
  MV.actions.assetOpen = uid => { const a = MV.state.assets.find(x => x.uid === uid); if (a) U().openSheet(a.name, () => A.renderAsset(uid)); };
  MV.actions.assetSell = uid => A.sell(uid);
  MV.actions.assetRepair = uid => A.repair(uid);
  MV.actions.assetMoveOut = () => A.moveOut();
  MV.actions.assetMoveBack = () => A.moveBack();
})();
