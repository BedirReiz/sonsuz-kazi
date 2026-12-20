'use strict';
/* ===== OYUN KURALLARI (çizimden bağımsız; Node üzerinde de test edilir) ===== */
let S, B;
const VERSION = 1;
const newState = seed => ({
  v: VERSION, seed: seed === undefined ? (Math.random() * 4294967296) | 0 : seed | 0, money: 0, rp: 0, world: 'dunya', unk: 1, x: 0, y: -1, max: 0,
  inv: {}, dep: {}, tier: 0, plv: 0, gear: { bag: 0, scan: 0, coll: 0, lamp: 0 }, mods: {}, bld: {}, base: null, mach: [], research: {}, lines: [null, null, null, null, null], auto: {}, skip: {},
  finds: {}, setDone: {}, pity: 0, poi: {}, rooms: {}, worlds: { dunya: { on: 1, max: 0, x: 0, y: -1, deep: null, lay: {} } }, seen: {}, got: {}, craft: {}, ach: {}, q: 0, side: [], mk: { m: {}, t: 0, buy: {}, news: '' },
  co: null, st: { dug: 0, sales: 0, earned: 0, scans: 0, chests: 0, crits: 0, crafts: 0, deals: 0, rooms: 0, play: 0, findsAll: 0, mdug: 0, sideDone: 0 }, set: { snd: 1, amb: 1, vib: 1, q: 'auto', lefty: 0, shake: 1 }, made: Date.now(), saved: 0
});
const bus = {}; const on = (e, f) => (bus[e] = bus[e] || []).push(f), emit = (e, ...a) => { if (bus[e]) for (const f of bus[e]) f(...a); };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

function rebuild() { // kalıcı bonusların toplamı
  B = { pow: 1, spd: 1, crit: 0, luck: 1, sell: 1, bag: 1, mach: 1, ore: 1, craft: 0, rp: 1, deal: 1, light: 1 };
  for (const k in S.research) { const r = RESEARCH[k]; B[r.b] += r.v * S.research[k]; } for (const k in S.mods) { const m = MODS[k]; B[m.b] += m.v * S.mods[k]; }
  for (const s in S.setDone) B[SETS[s].b] += SETS[s].v; B.pow += (S.bld.ekipman || 0) * .08;
  if (S.co) { B.mach += S.co.e * .05; B.sell += S.co.p * .03; B.deal += colv() * .02; }
}
/* --- kazma --- */
const pickPow = (t = S.tier, l = S.plv) => PICKS[t].pow * Math.pow(1.14, l) * B.pow;
const pickSpd = () => PICKS[S.tier].spd * B.spd * (G.haste > 0 ? 2 : 1);
const pickCrit = () => Math.min(.75, PICKS[S.tier].crit + B.crit);
const pickMaxLv = () => S.tier === 9 ? Infinity : PICK_MAX;
const pickCost = () => Math.round(PICKS[S.tier].cost * .12 * Math.pow(1.32, S.plv));
const gearCost = g => Math.round(GEAR[g].cost * Math.pow(GEAR[g].g, S.gear[g]) * (g === 'bag' && S.gear.bag > 12 ? Math.pow(1.12, S.gear.bag - 12) : 1));
const bagCap = () => Math.round(GEAR.bag.val(S.gear.bag) * B.bag);
const count = o => { let n = 0; for (const k in o) n += o[k]; return n; };
const have = id => (S.inv[id] || 0) + (S.dep[id] || 0);
const take = (id, n) => { const a = Math.min(n, S.inv[id] || 0); S.inv[id] = (S.inv[id] || 0) - a; if (!S.inv[id]) delete S.inv[id]; if (n > a) { S.dep[id] -= n - a; if (S.dep[id] <= 0) delete S.dep[id]; } };
const canPay = (m, mats) => { if (S.money < m) return false; for (const k in mats) if (have(k) < mats[k]) return false; return true; };
const pay = (m, mats) => { if (!canPay(m, mats)) return false; S.money -= m; for (const k in mats) take(k, mats[k]); return true; };
const earn = n => { n = Math.round(n); S.money += n; S.st.earned += n; emit('money', n); };
const gainRp = n => { n = n * B.rp; S.rp += n; return n; };
/* Bir derinlikteki ortalama maden değeri: ödüller buna göre ölçeklenir */
const avgVal = l => { if (l.avg) return l.avg; let s = 0; for (const o in l.ores) s += RES[o].v * l.ores[o]; return l.avg = s / l.oreTot; };

const G = {
  haste: 0, swings: 0, dmg: new Map(), reveal: [], t: 0, acc: 0, scanT: 0, marks: new Map(), full: 0,
  init(st) { S = st; rebuild(); W.set(S.seed, S.world, S.unk); this.dmg.clear(); this.reveal.length = 0; this.marks.clear(); if (!Object.keys(S.mk.m).length) marketTick(true); while (S.side.length < 3) S.side.push(newSide()); },
  /* --- kaynak ekleme --- */
  gain(id, n, x, y, m) {
    if (S.skip[id]) return 0; if (!S.seen[id]) { S.seen[id] = 1; emit('newres', id, x, y); }
    if (m) { const c = hopCap(m) - count(m.hop); n = Math.min(n, c); if (n > 0) m.hop[id] = (m.hop[id] || 0) + n; }
    else if (RES[id].r < 2) { const room = bagCap() - count(S.inv); if (room <= 0) { this.full = 1; emit('full'); return 0; } n = Math.min(n, room); S.inv[id] = (S.inv[id] || 0) + n; } else S.inv[id] = (S.inv[id] || 0) + n; // nadir ve üstü her zaman sığar
    if (n > 0) { S.got[id] = (S.got[id] || 0) + n; emit('gain', id, n, x, y, m); } return n;
  },
  oreYield(id) { const l = S.gear.coll; let n = 1 + (Math.random() < .5 ? 1 : 0); let p = l * .12 + (B.ore - 1) + (W.n - 1) * .5; n += Math.floor(p); if (Math.random() < p % 1) n++; return n; },
  /* --- hasar ve kırma --- */
  hit(x, y, d, m) {
    const c = W.get(x, y); if (!c) return 0; if ((c & 255) === HIDDEN) { this.open(x, y); return 1; }
    const k = x + ',' + y, hp = W.hp(x, y, c), t = (this.dmg.get(k) || 0) + d;
    if (t >= hp * .999) { this.dmg.delete(k); this.breakCell(x, y, c, m); return 2; } if (this.dmg.size > 500) this.dmg.delete(this.dmg.keys().next().value); this.dmg.set(k, t); emit('hit', x, y, c, t / hp, m); return 1;
  },
  breakCell(x, y, c, m) {
    W.clear(x, y); const ore = c >> 8, ly = MATS[c & 255].layer; emit('break', x, y, c, m); if (m) S.st.mdug++; else { S.st.dug++; S.pity++; }
    if (ore === ORE_FIND) this.find(x, y); else if (ore === ORE_CHEST) this.chest(x, y, ly);
    else if (ore) { const id = RES_IDS[ore - 1]; this.gain(id, this.oreYield(id), x, y, m); }
    else if (!m) for (let i = 0; i < ly.fill.length; i += 2) if (Math.random() < ly.fill[i + 1]) { this.gain(ly.fill[i], 1, x, y); break; }
    if (!m && S.pity > 650 / B.luck) this.find(x, y); // şanssızlık koruması
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (W.get(x + dx, y + dy) === HIDDEN) this.open(x + dx, y + dy);
  },
  open(x, y) { if (W.get(x, y) !== HIDDEN) return; W.clear(x, y); this.reveal.push(x, y); const r = W.roomAt(x, y); if (r) this.enterRoom(r); emit('open', x, y); },
  flow(n) { while (n-- > 0 && this.reveal.length) { const x = this.reveal.shift(), y = this.reveal.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (W.get(x + dx, y + dy) === HIDDEN) this.open(x + dx, y + dy); } },
  /* --- kazma vuruşu --- */
  strike(x, y, dx, dy) {
    const c = W.get(x, y); if (!c) return null; const P = PICKS[S.tier]; this.swings++; const every = [10, 10, 10, 10, 9, 8, 8, 8, 7, 7][S.tier], sp = this.swings % every === 0;
    let crit = Math.random() < pickCrit(), d = pickPow(), mul = crit ? 2.5 : 1; if (sp && S.tier === 0) mul *= 3; if (sp && S.tier === 4) { mul *= 4; crit = true; } if (crit) S.st.crits++;
    let res = this.hit(x, y, d * mul), a = AREAS[P.area], side = d * .75 * (crit ? 1.6 : 1); const s = (i, j, e) => this.hit(x + i, y + j, e); const ax = Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : 0, ay = ax ? 0 : Math.sign(dy) || 1;
    if (a === 'line2') s(ax, ay, side); else for (const [i, j] of a) s(i, j, side);
    if (sp) {
      if (S.tier === 1) for (let i = 1; i <= 4; i++) s(ax * i, ay * i, d); if (S.tier === 2) for (const [i, j] of AREAS.uc) s(i, j, d); if (S.tier === 3) this.haste = 3;
      if (S.tier === 5) { let n = 6; for (let r = 1; r <= 5 && n; r++) for (let j = -r; j <= r && n; j++) for (let i = -r; i <= r && n; i++) { const q = W.get(x + i, y + j) >> 8; if (q) { emit('zap', x, y, x + i, y + j); s(i, j, d * 3); n--; } } }
      if (S.tier === 6) for (let i = 1; i <= 12; i++) { s(ax * i, ay * i, d * 3); s(ax * i + ay, ay * i + ax, d * 2); s(ax * i - ay, ay * i - ax, d * 2); }
      if (S.tier === 7 || S.tier === 9) { const r = S.tier === 7 ? 4 : 5; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r) s(i, j, d * 2.5); }
      if (S.tier === 8) for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const q = W.get(x + i, y + j); if (q >> 8) { emit('zap', x, y, x + i, y + j); this.breakCell(x + i, y + j, q); } }
      emit('special', x, y, S.tier, ax, ay);
    }
    emit('swing', x, y, c, crit, sp); return { res, crit, sp };
  },
  mineable(x, y) { const c = W.get(x, y); return c && y >= 0 && W.exposed(x, y); },
  /* --- keşifler --- */
  pool(y) { const w = W.id; return FINDS.filter(f => f.min >= 0 ? (w === 'dunya' ? y >= f.min : f.min <= y + 8000) : f.min === -1 && f.w === w); },
  find(x, y, force) {
    S.pity = 0; const all = this.pool(y), un = all.filter(f => !S.finds[f.id]); let f; if (force !== undefined) f = FINDS[force]; else if (un.length && Math.random() < .8) f = un[Math.random() * un.length | 0]; else f = all[Math.random() * all.length | 0] || FINDS[0];
    const isNew = !S.finds[f.id]; S.finds[f.id] = (S.finds[f.id] || 0) + 1; S.st.findsAll++; const l = W.layerAt(Math.max(0, y)), cash = Math.round(avgVal(l) * (isNew ? 24 : 12) * (f.set === 'mekan' ? 1.5 : 1)), rp = gainRp((isNew ? 3 : 1) + Math.ceil(l.i * (isNew ? .8 : .4))); earn(cash);
    let done = null; if (isNew) { const s = SETS[f.set]; if (!S.setDone[f.set] && s.items.every(i => S.finds[i])) { S.setDone[f.set] = 1; done = s; rebuild(); } } emit('find', f, isNew, cash, rp, x, y, done); return f;
  },
  chest(x, y, ly) { S.st.chests++; const a = avgVal(ly), cash = Math.round(a * (14 + Math.random() * 22)); earn(cash); const ids = Object.keys(ly.ores), loot = []; for (let i = 0; i < 2; i++) { const id = ids[Math.random() * ids.length | 0], n = 2 + (Math.random() * 5 | 0); S.inv[id] = (S.inv[id] || 0) + n; S.got[id] = (S.got[id] || 0) + n; S.seen[id] = 1; loot.push([id, n]); } const rp = Math.random() < .4 ? gainRp(2) : 0; emit('chest', x, y, cash, loot, rp); },
  poiKey(r, o) { return W.key + ':' + r.key + (o ? ':' + o.id : ''); },
  enterRoom(r) {
    const k = this.poiKey(r); if (S.poi[k]) return; S.poi[k] = 1; S.st.rooms++; S.rooms[r.type] = (S.rooms[r.type] || 0) + 1; emit('room', r);
    const f = FINDS.find(f => f.set === 'mekan' && f.w === r.type); if (f && !S.finds[f.id]) this.find(r.cx, r.cy, f.id); else { gainRp(2); }
  },
  touch(r, o) { // gizli mekândaki nesneyle etkileşim
    const k = this.poiKey(r, o); if (o.t === 'gate') { emit('gate', r.gate); return true; } if (S.poi[k]) return false; S.poi[k] = 1; const ly = W.layerAt(o.y);
    if (o.t === 'chest') this.chest(o.x, o.y, ly); else if (o.t === 'creature') { this.find(o.x, o.y, creatureOf(r)); } else this.find(o.x, o.y); emit('poi', r, o); return true;
  },
  /* --- tarama --- */
  scanR() { return GEAR.scan.val(S.gear.scan); },
  scan(x, y, r, quiet) {
    if (!quiet) { S.st.scans++; } const lv = S.gear.scan, out = []; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { if (i * i + j * j > r * r) continue; const c = W.get(x + i, y + j); if (!c) continue; const o = c >> 8; if (o && o < 200) out.push([x + i, y + j, 1]); else if (o && lv >= 5) out.push([x + i, y + j, 2]); else if (c === HIDDEN && lv >= 3) out.push([x + i, y + j, 3]); }
    for (const m of out) this.marks.set(m[0] + ',' + m[1], { x: m[0], y: m[1], k: m[2], t: quiet ? 1.5 : 9, d: quiet ? 0 : Math.hypot(m[0] - x, m[1] - y) }); if (!quiet) emit('scan', x, y, r, this.signal(x, y)); return out.length;
  },
  signal(x, y) { // en yakın keşfedilmemiş gizli mekân
    const R = 60 + S.gear.scan * 40; let best = null, bd = R; const a = Math.floor(x / RW), b = Math.floor(Math.max(0, y) / RH), n = Math.ceil(R / RH);
    for (let j = b - n; j <= b + n; j++) for (let i = a - n; i <= a + n; i++) { if (j < 1) continue; const r = W.room(i, j); if (!r || S.poi[this.poiKey(r)]) continue; const d = Math.hypot(r.cx - x, r.cy - y) * (r.gate ? .5 : 1); if (d < bd) { bd = d; best = r; } } return best;
  },
  moved(x, y) { // oyuncu yeni hücrede: derinlik kayıtları
    S.x = x; S.y = y; const w = S.worlds[S.world], d = y + 1; if (d > w.max) { w.max = d; w.deep = { x, y }; if (S.world === 'dunya') S.max = d; const l = W.layerAt(y); if (y >= 0 && !w.lay[l.i]) { w.lay[l.i] = { x, y }; const cash = l.i ? Math.round(avgVal(l) * 30) : 0, rp = l.i ? gainRp(4 + l.i * 2) : 0; if (cash) earn(cash); emit('layer', l, cash, rp); } }
  },
  /* --- her karede; dt saniye. Oyun gizliyken çağrılmaz, bu yüzden çevrimdışı üretim olmaz. --- */
  tick(dt) {
    dt = Math.min(dt, .25); this.t += dt; S.st.play += dt; if (this.haste > 0) this.haste -= dt; this.flow(4); for (const [k, m] of this.marks) { m.t -= dt; if (m.t <= 0) this.marks.delete(k); }
    this.acc += dt; while (this.acc >= .25) { this.acc -= .25; tickMachines(.25); tickLines(.25); tickCompany(.25); S.mk.t += .25; if (S.mk.t >= 75) { S.mk.t = 0; marketTick(); } }
    this.slow = (this.slow || 0) + dt; if (this.slow > .5) { this.slow = 0; checkGoals(); autoSell(); }
  }
};

const creatureOf = r => { const un = CREATURES.filter(i => !S.finds[i]), a = un.length ? un : CREATURES; return a[(r.s >>> 3) % a.length]; };

/* ===== Pazar ===== */
function marketTick(first) {
  const M = S.mk; M.buy = {}; for (const id in RES) { let m = M.m[id] || 1; m += (1 - m) * .3 + (Math.random() - .5) * .42; M.m[id] = first ? 1 : clamp(m, .6, 1.7); }
  if (!first) { const known = Object.keys(S.seen); if (known.length && Math.random() < .6) { const id = known[Math.random() * known.length | 0], up = Math.random() < .65; M.m[id] = up ? 1.5 + Math.random() * .2 : .62; M.news = up ? pickOne(['{} talebi patladı, fiyat yükseldi.', 'Tüccarlar {} topluyor.', '{} için alıcılar sırada.'], RES[id].name) : pickOne(['{} bolluğu fiyatı düşürdü.', 'Depolar {} dolu, talep az.'], RES[id].name); } else M.news = 'Piyasa sakin.'; emit('market'); }
}
const pickOne = (a, n) => a[Math.random() * a.length | 0].replace('{}', n);
const atHub = () => S.world === 'dunya' && S.y < 2 || (S.base && S.base.w === W.key && Math.abs(S.x - S.base.x) < 16 && Math.abs(S.y - S.base.y) < 6);
const fee = () => atHub() ? 0 : Math.max(0, .15 - (S.bld.nakliye || 0) * .03);
const price = id => RES[id].v * (S.mk.m[id] || 1) * B.sell;
function sell(id, n, from) {
  const o = from === 'dep' ? S.dep : S.inv; n = Math.min(n, o[id] || 0); if (!(n > 0)) return 0; o[id] -= n; if (!o[id]) delete o[id]; const c = Math.max(1, Math.round(price(id) * n * (1 - fee()))); S.st.sales++; earn(c); G.full = 0; return c;
}
const sellAll = (rawOnly = true) => { let t = 0, f = fee(), any = 0; for (const id in S.inv) { if (S.lock && S.lock[id]) continue; if (rawOnly && !RES[id].raw) continue; t += price(id) * S.inv[id]; any = 1; delete S.inv[id]; } if (!any) return 0; t = Math.max(1, Math.round(t * (1 - f))); S.st.sales++; earn(t); G.full = 0; return t; };
const BUY_MAX = 50; const buyPrice = id => price(id) * 3;
function buy(id, n) { const left = BUY_MAX - (S.mk.buy[id] || 0); n = Math.min(n, left); if (!RES[id].raw || !S.seen[id] || n <= 0) return 0; const c = Math.ceil(buyPrice(id) * n); if (S.money < c) return 0; S.money -= c; S.mk.buy[id] = (S.mk.buy[id] || 0) + n; S.inv[id] = (S.inv[id] || 0) + n; return n; }
function autoSell() { if ((S.bld.nakliye || 0) < 2) return; for (const id in S.auto) { if (S.auto[id]) { if (S.inv[id]) sell(id, S.inv[id]); if (S.dep[id]) sell(id, S.dep[id], 'dep'); } } }
function stash(ids) { if (!S.bld.depo) return 0; let room = depoCap(S.bld.depo) - count(S.dep), n = 0; for (const id of ids || Object.keys(S.inv)) { const k = Math.min(S.inv[id] || 0, room); if (k <= 0) continue; S.dep[id] = (S.dep[id] || 0) + k; S.inv[id] -= k; if (!S.inv[id]) delete S.inv[id]; room -= k; n += k; } if (n) G.full = 0; return n; }

/* ===== Üretim ===== */
const maxCraft = id => { let n = Infinity; for (const k in RES[id].need) n = Math.min(n, Math.floor(have(k) / RES[id].need[k])); return n; };
const recipeOpen = id => RES[id].t <= (S.bld.atolye || 0);
function craft(id, n) { n = Math.min(n, maxCraft(id)); if (n < 1 || !recipeOpen(id)) return 0; for (const k in RES[id].need) take(k, RES[id].need[k] * n); let g = n; for (let i = 0; i < Math.min(n, 200); i++) if (Math.random() < B.craft) g++; S.inv[id] = (S.inv[id] || 0) + g; S.craft[id] = (S.craft[id] || 0) + g; S.st.crafts += g; S.seen[id] = 1; emit('craft', id, g); return g; }
function tickLines(dt) { const l = S.bld.isleme || 0; if (!l) return; G.lt = G.lt || [0, 0, 0, 0, 0]; const T = 6 / (1 + l * .5); for (let i = 0; i < l; i++) { const id = S.lines[i]; if (!id || !recipeOpen(id)) continue; let ok = 1; for (const k in RES[id].need) if ((S.dep[k] || 0) < RES[id].need[k]) ok = 0; if (!ok) { G.lt[i] = 0; continue; } G.lt[i] += dt; if (G.lt[i] >= T) { G.lt[i] = 0; for (const k in RES[id].need) { S.dep[k] -= RES[id].need[k]; if (!S.dep[k]) delete S.dep[k]; } S.dep[id] = (S.dep[id] || 0) + 1; S.craft[id] = (S.craft[id] || 0) + 1; S.st.crafts++; S.seen[id] = 1; } } }

/* ===== Geliştirmeler ===== */
function upPick() { if (S.plv >= pickMaxLv() || !pay(pickCost(), {})) return false; S.plv++; emit('up'); return true; }
const pickLock = t => { const q = PICKS[t].eq || 0; return q > (S.bld.ekipman || 0) ? q : 0; };
function nextPick() { const t = S.tier + 1; if (t > 9 || pickLock(t) || !pay(PICKS[t].cost, PICKS[t].mats)) return false; S.tier = t; S.plv = 0; emit('newpick', t); return true; }
function upGear(g) { const d = GEAR[g]; if (d.max && S.gear[g] >= d.max || !pay(gearCost(g), {})) return false; S.gear[g]++; emit('up'); return true; }
const modCost = k => Math.round(MODS[k].cost * Math.pow(3, S.mods[k] || 0)), modNeed = k => ({ [k]: 2 + (S.mods[k] || 0) * 2 });
function upMod(k) { if (!S.bld.ekipman || (S.mods[k] || 0) >= MOD_MAX || !pay(modCost(k), modNeed(k))) return false; S.mods[k] = (S.mods[k] || 0) + 1; rebuild(); emit('up'); return true; }
const resCost = k => Math.ceil(RESEARCH[k].c * Math.pow(1.35, S.research[k] || 0));
function doResearch(k) { const l = S.research[k] || 0; if (l >= (S.bld.lab || 0) * 4 || S.rp < resCost(k)) return false; S.rp -= resCost(k); S.research[k] = l + 1; rebuild(); emit('up'); return true; }

/* ===== Üs ===== */
const bldCost = k => { const l = Math.min(BLD_MAX - 1, S.bld[k] || 0), m = {}; for (const i in BLDS[k].mats) m[i] = Math.ceil(BLDS[k].mats[i] * (1 + l * 1.2)); if (l) { const [i, n] = BLD_EXTRA[l]; m[i] = (m[i] || 0) + n * l; } return { money: Math.round(BLDS[k].cost * Math.pow(7, l)), mats: m }; };
function build(k) { const l = S.bld[k] || 0; if (!S.base || l >= BLD_MAX) return false; const c = bldCost(k); if (!pay(c.money, c.mats)) return false; S.bld[k] = l + 1; rebuild(); if (k === 'sirket' && !S.co) foundCo(); emit('build', k); return true; }
const BASE_W = 13, BASE_H = 4; // yarı genişlik, yükseklik
function foundBase(x, y) { if (y < 20) return false; S.base = { w: W.key, wid: W.id, n: W.n, x, y }; for (let j = 0; j < BASE_H; j++) for (let i = -BASE_W; i <= BASE_W; i++) { const c = W.get(x + i, y - j); if (c) { if (c >> 8 && c >> 8 < 200) G.gain(RES_IDS[(c >> 8) - 1], 1, x + i, y - j); else if (c >> 8 === ORE_FIND) G.find(x + i, y - j); else if (c >> 8 === ORE_CHEST) G.chest(x + i, y - j, MATS[c & 255].layer); W.clear(x + i, y - j); emit('open', x + i, y - j); } } emit('base'); return true; }
const isBaseFloor = (x, y) => S.base && S.base.w === W.key && y === S.base.y + 1 && Math.abs(x - S.base.x) <= BASE_W;

/* ===== Makineler ===== */
const slots = () => 2 + (S.bld.robot || 0) * 2 + (S.co ? Math.floor(S.co.f / 2) : 0);
const hopCap = m => 40 + m.l * 15; const machPow = m => MACH[m.t].pow * Math.pow(1.28, m.l) * B.mach;
const machCost = t => Math.round(MACH[t].cost * Math.pow(1.9, S.mach.filter(m => m.t === t).length)); const machUp = m => Math.round(MACH[m.t].cost * .3 * Math.pow(1.34, m.l));
const machMax = () => 10 + (S.bld.robot || 0) * 10;
function buyMach(t) { const d = MACH[t]; if (S.mach.length >= slots() || d.rm > (S.bld.robot || 0) || S.y < 0 || !pay(machCost(t), d.mats)) return false; const m = { t, l: 0, x: S.x, y: S.y, w: W.key, hop: {}, on: 1, dir: S.mach.length & 1 ? 1 : -1, n: (S.mn = (S.mn || 0) + 1) }; S.mach.push(m); emit('mach', m); return true; }
function upMach(m) { if (m.l >= machMax() || !pay(machUp(m), {})) return false; m.l++; emit('up'); return true; }
function callMach(m) { m.x = S.x; m.y = Math.max(0, S.y); m.w = W.key; m.tg = null; if (S.y < 0) return false; return true; }
function emptyHop(m) { let n = 0; for (const id in m.hop) { const k = m.hop[id]; if (RES[id].r >= 2) { S.inv[id] = (S.inv[id] || 0) + k; n += k; delete m.hop[id]; } else { const r = Math.max(0, bagCap() - count(S.inv)), q = Math.min(k, r); if (q > 0) { S.inv[id] = (S.inv[id] || 0) + q; n += q; m.hop[id] -= q; if (!m.hop[id]) delete m.hop[id]; } } } return n; }
function tickMachines(dt) {
  for (const m of S.mach) {
    m.busy = 0; if (!m.on || m.w !== W.key) continue; const D = machPow(m) * dt; const floor = y => isBaseFloor(m.x, y);
    if (m.t === 'tasiyici') { tickCarrier(m, dt); continue; } if (m.t === 'tarayici') { m.st = (m.st || 0) + dt; if (m.st > 1) { m.st = 0; G.scan(S.x, S.y, 7 + m.l, true); } m.busy = 1; continue; }
    if (count(m.hop) >= hopCap(m)) { m.full = 1; continue; } m.full = 0; m.busy = 1; const H = (x, y, d = D) => isBaseFloor(x, y) ? 0 : G.hit(x, y, d, m);
    if (m.t === 'matkap') { if (floor(m.y + 1)) m.x += BASE_W + 2; H(m.x, m.y + 1); if (!W.get(m.x, m.y + 1)) m.y++; }
    else if (m.t === 'mini') { H(m.x + m.dir, m.y); if (!W.get(m.x + m.dir, m.y)) m.x += m.dir; }
    else if (m.t === 'endustri') { if (floor(m.y + 1)) m.x += BASE_W + 3; let o = 1; for (let i = -1; i <= 1; i++) { H(m.x + i, m.y + 1); if (W.get(m.x + i, m.y + 1)) o = 0; } if (o) m.y++; }
    else if (m.t === 'tunel') { let o = 1; for (let i = -1; i <= 1; i++) { if (m.y + i < 0) continue; H(m.x + m.dir, m.y + i); if (W.get(m.x + m.dir, m.y + i) && !isBaseFloor(m.x + m.dir, m.y + i)) o = 0; } if (o) m.x += m.dir; }
    else if (m.t === 'lazer') { if (floor(m.y + 1)) m.x += BASE_W + 2; for (let i = 1; i <= 6; i++) H(m.x, m.y + i, D * .6); if (!W.get(m.x, m.y + 1)) m.y++; }
    else if (m.t === 'madenci') {
      if (!m.tg || !(W.get(m.tg[0], m.tg[1]) >> 8)) { m.tg = null; let bd = 1e9; const R = 8 + Math.min(6, m.l >> 2); for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { if (m.y + j < 0) continue; const c = W.get(m.x + i, m.y + j); if (c >> 8) { const d = Math.abs(i) + Math.abs(j); if (d < bd) { bd = d; m.tg = [m.x + i, m.y + j]; } } } if (!m.tg) m.tg = null; }
      const tx = m.tg ? m.tg[0] : m.x, ty = m.tg ? m.tg[1] : m.y + 3, dx = Math.sign(tx - m.x), dy = Math.sign(ty - m.y); let nx = m.x, ny = m.y; if (dx && (Math.abs(tx - m.x) >= Math.abs(ty - m.y) || !dy)) nx += dx; else ny += dy; if (isBaseFloor(nx, ny)) { nx = m.x + (dx || 1); ny = m.y; }
      m.fx = nx - m.x; m.fy = ny - m.y; H(nx, ny); if (!W.get(nx, ny) && ny >= 0) { m.x = nx; m.y = ny; } }
  }
}
function tickCarrier(m, dt) {
  m.st = (m.st || 0) + dt; if (!S.bld.depo) { m.msg = 'Maden deposu gerekli'; return; } m.msg = ''; if (m.st < Math.max(.5, 2.5 - m.l * .1)) { m.busy = 1; return; } m.st = 0; let room = depoCap(S.bld.depo) - count(S.dep), cap = 25 + m.l * 20; if (room <= 0) { m.msg = 'Depo dolu'; return; } cap = Math.min(cap, room); let best = null, bn = 0; for (const o of S.mach) { const n = count(o.hop); if (n > bn) { bn = n; best = o; } }
  const mv = (src, id) => { const k = Math.min(cap, src[id]); S.dep[id] = (S.dep[id] || 0) + k; src[id] -= k; if (!src[id]) delete src[id]; cap -= k; };
  if (best) { m.x = best.x; m.y = best.y; m.busy = 1; for (const id in best.hop) if (cap > 0) mv(best.hop, id); } else if (count(S.inv) > bagCap() * .5) { m.x = S.x; m.y = Math.max(0, S.y); m.busy = 1; for (const id in S.inv) if (cap > 0 && RES[id].raw) mv(S.inv, id); G.full = 0; }
}

/* ===== Şirket ===== */
const CO = { m: { n: 'Madenci', d: 'Ulaştığın katmanlardan depoya maden getirir.', c: 30000, g: 1.2 }, r: { n: 'Araştırmacı', d: 'Dakikada 1,5 bilgi üretir.', c: 60000, g: 1.25 }, e: { n: 'Mühendis', d: 'Makine gücü +%5.', c: 90000, g: 1.25 }, f: { n: 'Robot filosu', d: 'Madenci üretimi +%15, iki filoda bir ek makine yuvası.', c: 450000, g: 1.35 }, p: { n: 'İşleme tesisi', d: 'Bütün satışlar +%3.', c: 900000, g: 1.4 } };
const DEAL_CO = ['Liman Metal', 'Poyraz Elektronik', 'Yedi Tepe Kuyum', 'Ay Üssü Tedarik', 'Anadolu Demiryolu', 'Saatçi Kardeşler', 'Kuzey Tersanesi', 'Uzay Asansörü A.Ş.', 'Müze Vakfı', 'Cam Ocağı'];
const colv = () => { if (!S.co) return 0; let x = S.co.xp, l = 1; while (x >= 60 + l * 25) { x -= 60 + l * 25; l++; } return l; }; const coXp = () => { let x = S.co.xp, l = 1; while (x >= 60 + l * 25) { x -= 60 + l * 25; l++; } return [x, 60 + l * 25]; };
function foundCo() { S.co = { name: 'Sonsuz Madencilik', xp: 0, m: 1, r: 0, e: 0, f: 0, p: 0, deals: [], made: 0 }; for (let i = 0; i < 3; i++) S.co.deals.push(newDeal()); rebuild(); }
const coCost = k => Math.round(CO[k].c * Math.pow(CO[k].g, S.co[k])); const coStaff = () => S.co.m + S.co.r + S.co.e + S.co.f + S.co.p;
function hire(k) { if (!S.co || coStaff() >= (S.bld.sirket || 0) * 20 || !pay(coCost(k), {})) return false; S.co[k]++; S.co.xp += 12; rebuild(); emit('up'); return true; }
function newDeal() { const ids = Object.keys(S.seen).filter(i => RES[i].v > 5 && (S.got[i] || S.craft[i])).sort((a, b) => RES[b].v - RES[a].v).slice(0, 14), id = ids.length ? ids[Math.random() * ids.length | 0] : 'demir', n = RES[id].raw ? 12 + (Math.random() * 30 | 0) : 2 + (Math.random() * 7 | 0); return { id, n, pay: Math.round(RES[id].v * n * (1.8 + Math.random() * .9)), who: DEAL_CO[Math.random() * DEAL_CO.length | 0] }; }
const dealPay = d => Math.round(d.pay * B.deal * B.sell);
function doDeal(i) { const d = S.co.deals[i]; if (have(d.id) < d.n) return false; take(d.id, d.n); earn(dealPay(d)); S.st.deals++; S.co.xp += 45; S.co.deals[i] = newDeal(); rebuild(); emit('deal'); return true; }
const swapDeal = i => { S.co.deals[i] = newDeal(); };
function tickCompany(dt) { const c = S.co; if (!c) return; S.rp += c.r * .025 * dt * B.rp; c.acc = (c.acc || 0) + c.m * .22 * (1 + c.f * .15) * dt; if (c.acc >= 1) { let n = Math.floor(c.acc); c.acc -= n; const cap = depoCap(S.bld.depo || 0) - count(S.dep); n = Math.min(n, cap); if (n > 0) { const L = WORLDS.dunya.layers, top = L.filter(l => l.from < S.max).length - 1, l = L[Math.max(0, top - (Math.random() * 3 | 0))], ids = Object.keys(l.ores), id = ids[Math.random() * ids.length | 0]; S.dep[id] = (S.dep[id] || 0) + n; S.got[id] = (S.got[id] || 0) + n; S.seen[id] = 1; c.made += n; } } }
const coValue = () => S.st.earned * .4 + (S.co ? Math.pow(colv(), 2) * 50000 + coStaff() * 60000 : 0);
const ranking = () => { const h = S.st.play / 3600, a = RIVALS.map((n, i) => ({ n, v: 60000 * Math.pow(5.2, i) * (1 + h * .12 * (1 + rnd(i, 3, S.seed, 1))) })); a.push({ n: S.co ? S.co.name : 'Sen', v: coValue(), me: 1 }); return a.sort((x, y) => y.v - x.v); };
const title = () => PLAYER_TITLES[clamp(Math.floor(Math.log10(Math.max(1, S.st.earned)) * .72), 0, 9)];

/* ===== Portallar ===== */
const GATE_ORDER = WORLD_IDS.filter(w => WORLDS[w].gate).sort((a, b) => WORLDS[a].gate - WORLDS[b].gate);
const gateNeed = w => WORLDS[w].gate >= 20000 ? { portalK: 1 } : { portalB: 1 + GATE_ORDER.indexOf(w) };
function activate(w) { if (S.worlds[w] || !pay(0, gateNeed(w))) return false; S.worlds[w] = { on: 1, max: 0, x: 0, y: -1, deep: null, lay: {} }; emit('gateopen', w); return true; }
const canDecode = w => GATE_ORDER.indexOf(w) < (S.bld.portal || 0) * 2;
function enterWorld(w, n) { if (!S.worlds[w]) return false; const o = S.worlds[S.world]; o.x = S.x; o.y = S.y; if (w === 'bilinmeyen' && n && n !== S.unk) { S.unk = n; Object.assign(S.worlds[w], { x: 0, y: -1, max: 0, deep: null, lay: {} }); } S.world = w; W.set(S.seed, w, w === 'bilinmeyen' ? S.unk : 1); const t = S.worlds[w]; S.x = t.x; S.y = t.y; G.dmg.clear(); G.reveal.length = 0; G.marks.clear(); emit('world', w); return true; }
const unkBest = () => S.worlds.bilinmeyen ? (S.unkMax || 1) : 0;
function jumpUnknown() { if (!pay(0, { portalK: 1 })) return false; S.unkMax = (S.unkMax || 1) + 1; return enterWorld('bilinmeyen', S.unkMax); }
/* Asansör */
function stops() { const w = S.worlds[S.world], a = [{ n: 'Yüzey', x: 0, y: -1 }]; if (S.base && S.base.w === W.key) a.push({ n: 'Üs', x: S.base.x, y: S.base.y }); if (w.deep) a.push({ n: 'En derin nokta', x: w.deep.x, y: w.deep.y }); for (const i in w.lay) a.push({ n: W.layers[i].name, x: w.lay[i].x, y: w.lay[i].y, lock: !(S.bld.nakliye > 0) }); return a; }

/* ===== Görev, başarım ===== */
function metric(k) {
  const i = k.indexOf('.'), a = i < 0 ? k : k.slice(0, i), b = k.slice(i + 1);
  switch (a) { case 'depth': return S.max; case 'tier': return S.tier + 1; case 'plv': return S.plv + S.tier * 10; case 'res': return S.got[b] || 0; case 'gear': return S.gear[b]; case 'craft': return S.craft[b] || 0; case 'b': return S.bld[b] || 0; case 'm': return S.mach.filter(m => m.t === b).length; case 'mach': return S.mach.length; case 'base': return S.base ? 1 : 0;
    case 'finds': return Object.keys(S.finds).length; case 'sets': return Object.keys(S.setDone).length; case 'skel': return (S.setDone.rex || 0) + (S.setDone.boynuz || 0); case 'worlds': return Object.keys(S.worlds).length - 1; case 'types': return RES_IDS.filter(r => S.got[r]).length; case 'blds': return Object.keys(S.bld).length; case 'colv': return colv(); case 'research': { let n = 0; for (const r in S.research) n += S.research[r]; return n; } default: return S.st[a] || 0; }
}
function newSide() { let q, n = 0; do q = makeSide(); while (n++ < 12 && S.side.some(o => o && o.k === q.k)); return q; }
function makeSide() {
  const l = WORLDS.dunya.layers.filter(l => l.from <= S.max).pop(), a = avgVal(l), r = Math.random(), lv = 1 + l.i; let q; const ores = Object.keys(l.ores);
  if (r < .3) { const n = 60 + lv * 40; q = { t: `${fmt(n)} blok kır`, k: 'dug', n }; } else if (r < .62) { const id = ores[Math.random() * ores.length | 0], n = 10 + (Math.random() * 20 | 0); q = { t: `${n} ${RES[id].name.toLocaleLowerCase('tr')} topla`, k: 'res.' + id, n }; } else if (r < .75) { const n = Math.max(15, Math.round(S.max * .12)); q = { t: `Rekorunu ${fmt(n)} m derinleştir`, k: 'depth', n }; } else if (r < .85) q = { t: '2 sandık aç', k: 'chests', n: 2 }; else if (r < .93) q = { t: 'Bir gizli mekân bul', k: 'rooms', n: 1 }; else q = { t: '20 kritik vuruş yap', k: 'crits', n: 20 };
  q.b = metric(q.k); q.m = Math.round(a * (22 + Math.random() * 14)); q.rp = 1 + Math.floor(lv / 2); return q;
}
const sideProg = q => Math.min(q.n, metric(q.k) - q.b);
function claimSide(i) { const q = S.side[i]; if (sideProg(q) < q.n) return false; earn(q.m); gainRp(q.rp); S.st.sideDone++; S.side[i] = newSide(); emit('side', q); return true; }
function checkGoals() {
  const q = QUESTS[S.q]; if (q && metric(q.k) >= q.n) { S.q++; earn(q.m); if (q.rp) gainRp(q.rp); emit('quest', q); }
  for (const a of ACH) if (!S.ach[a.id] && metric(a.k) >= a.g) { S.ach[a.id] = 1; gainRp(3); emit('ach', a); }
}
