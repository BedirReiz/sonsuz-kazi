'use strict';
/* ===== DÜNYA ÜRETİMİ =====
   Her hücre tohumdan hesaplanır; kayıtta yalnızca "kazıldı" bitleri tutulur (16×16 parça = 32 bayt). */
const CH = 16, RW = 44, RH = 36, HIDDEN = 1;
const mix = (a, b, c, d) => { let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x7f4a7c15 | 0, 0xc2b2ae35) ^ Math.imul(c ^ 0x165667b1, 0x27d4eb2f) ^ Math.imul(d + 0x3c6ef372 | 0, 0x9e3779b1); h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15; return h >>> 0; };
const rnd = (a, b, c, d) => mix(a, b, c, d) / 4294967296;
const strHash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h | 0; };
const smooth = t => t * t * (3 - 2 * t);
const vnoise = (x, y, s) => { const xi = Math.floor(x), yi = Math.floor(y), u = smooth(x - xi), v = smooth(y - yi); const a = rnd(xi, yi, s, 7), b = rnd(xi + 1, yi, s, 7), c = rnd(xi, yi + 1, s, 7), d = rnd(xi + 1, yi + 1, s, 7); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };

const ROOM_DEFS = { // [en düşük derinlik, ağırlık, yarı genişlik, yarı yükseklik, yapı mı, nesne]
  magara: [30, 5, 9, 4, 0, 'mix'], gol: [120, 1.3, 10, 4, 0, 'creature'], orman: [400, 1.5, 10, 5, 0, 'chest'], tapinak: [250, 1.4, 9, 4, 1, 'altar'],
  labo: [700, 1.2, 8, 3, 1, 'terminal'], sehir: [1400, 1.3, 14, 6, 1, 'altar'], enkaz: [2300, 1.1, 10, 4, 0, 'terminal'], portal: [0, 0, 7, 4, 1, 'gate']
};
const ROOM_NAMES = { magara: 'Gizli mağara', gol: 'Yer altı gölü', orman: 'Kristal ormanı', tapinak: 'Yer altı tapınağı', labo: 'Gizli araştırma odası', sehir: 'Kayıp şehir', enkaz: 'Uzaylı enkazı', portal: 'Uyuyan portal' };

const W = {
  seed: 1, id: 'dunya', n: 1, key: 'dunya', hash: 0, chunks: new Map(), masks: new Map(), dirty: new Set(), rooms: new Map(), gates: [],
  set(seed, id, n = 1) {
    this.seed = seed | 0; this.id = id; this.n = n; this.key = id === 'bilinmeyen' ? id + n : id; this.hash = mix(this.seed, strHash(this.key), 11, 5) | 0;
    this.def = WORLDS[id]; this.layers = this.def.layers; this.chunks.clear(); this.rooms.clear(); this.gates = [];
    this.hpMul = id === 'bilinmeyen' ? Math.pow(1.6, n - 1) : 1;
    if (id === 'dunya') for (const w of WORLD_IDS) if (WORLDS[w].gate) this.gates.push({ w, ry: Math.floor(WORLDS[w].gate / RH), rx: (mix(this.hash, strHash(w), 3, 3) % 3) - 1 });
  },
  layerAt(y) { const a = this.layers; let i = a.length - 1; while (i > 0 && y < a[i].from) i--; return a[i]; },
  hpAt(y) { const l = this.layerAt(y); let t, b; const nx = this.layers[l.i + 1]; if (nx) { t = Math.max(0, (y - l.from) / (nx.from - l.from)); b = l.hp * Math.pow(nx.hp / l.hp, t * .7); } else { const s = Math.max(1, l.from); b = l.hp * Math.pow(1 + Math.max(0, y - l.from) / Math.max(s, 900), 1.6); } return b * this.hpMul; },
  room(rx, ry) {
    const k = rx + ',' + ry; let r = this.rooms.get(k); if (r !== undefined) return r; r = null; const h = this.hash;
    const gate = this.gates.find(g => g.rx === rx && g.ry === ry), first = rx === 0 && ry === 2;
    if (ry >= 1 && (gate || first || rnd(rx, ry, h, 101) < .62)) {
      const depth = ry * RH + (this.id === 'dunya' ? 0 : 2500); let type = 'magara';
      if (gate) type = 'portal'; else if (!first) { let tot = 0; const c = []; for (const t in ROOM_DEFS) if (ROOM_DEFS[t][1] && depth >= ROOM_DEFS[t][0]) { tot += ROOM_DEFS[t][1]; c.push(t); } let p = rnd(rx, ry, h, 102) * tot; for (const t of c) { p -= ROOM_DEFS[t][1]; if (p <= 0) { type = t; break; } } }
      const d = ROOM_DEFS[type], sc = d[4] ? 1 : .75 + rnd(rx, ry, h, 103) * .5; const hx = Math.round(d[2] * sc), hy = Math.max(3, Math.round(d[3] * sc));
      const cx = rx * RW + Math.round(hx + 3 + rnd(rx, ry, h, 104) * (RW - 2 * hx - 6)), cy = ry * RH + Math.round(hy + 3 + rnd(rx, ry, h, 105) * (RH - 2 * hy - 6));
      r = { key: k, type, cx, cy, hx, hy, built: d[4], gate: gate && gate.w, s: mix(rx, ry, h, 106) | 0, objs: [] };
      const fl = x => { let y = cy; while (y - cy < hy + 2 && this.inRoom(r, x, y + 1)) y++; return y; };
      let o = d[5]; if (o === 'mix') o = rnd(rx, ry, h, 107) < .55 ? 'creature' : 'chest';
      const ox = cx + (o === 'gate' || o === 'altar' ? 0 : Math.round((rnd(rx, ry, h, 108) - .5) * hx)); r.objs.push({ t: o, x: ox, y: fl(ox), id: 0 });
      if (type === 'sehir' || type === 'orman') { const x2 = cx + (rnd(rx, ry, h, 109) < .5 ? -1 : 1) * Math.round(hx * .55); r.objs.push({ t: type === 'sehir' ? 'chest' : 'creature', x: x2, y: fl(x2), id: 1 }); }
    }
    if (this.rooms.size > 800) this.rooms.clear(); this.rooms.set(k, r); return r;
  },
  inRoom(r, x, y) { const dx = x - r.cx, dy = y - r.cy, ax = Math.abs(dx); if (r.built) return ax <= r.hx && dy <= r.hy && dy >= -r.hy + (ax === r.hx ? 2 : ax === r.hx - 1 ? 1 : 0); if (dy > r.hy - 1) return false; return (dx / r.hx) ** 2 + (dy / r.hy) ** 2 < 1 + (vnoise(x / 2.2, y / 2.2, r.s) - .55) * .8; },
  roomAt(x, y) { const r = y < RH ? null : this.room(Math.floor(x / RW), Math.floor(y / RH)); return r && this.inRoom(r, x, y) ? r : null; },
  gen(x, y) { // kazılmamış hâli: malzeme | maden << 8
    const h = this.hash; if (y < 0) return 0;
    const ly = this.layerAt(Math.max(0, y + (vnoise(x / 3, y / 3, h + 5) - .5) * 7)); const m = ly.mats[vnoise(x / 6.5, y / 4.5, h + 9) > .6 ? 1 : 0];
    if (y >= RH) { const r = this.roomAt(x, y); if (r) return HIDDEN; }
    if (ly.cave && y > 16 && vnoise(x / 8, y / 5.5, h + 21) * .75 + vnoise(x / 3, y / 2.5, h + 22) * .25 > .86 - ly.cave * .13) return HIDDEN;
    if (y > 5) { const f = rnd(x, y, h, 31); if (f < .0026) return m | ORE_FIND << 8; if (f > .9978) return m | ORE_CHEST << 8; }
    const G = 5, gx = Math.floor(x / G), gy = Math.floor(y / G);
    for (let j = gy - 1; j <= gy + 1; j++) for (let i = gx - 1; i <= gx + 1; i++) {
      if (j < 0) continue; const bl = this.layerAt(j * G + 2); if (rnd(i, j, h, 41) > bl.dens) continue;
      const dx = x - (i + .15 + rnd(i, j, h, 42) * .7) * G, dy = y - (j + .15 + rnd(i, j, h, 43) * .7) * G, rr = .9 + rnd(i, j, h, 44) * 1.1 + (rnd(x, y, h, 45) - .5) * .7;
      if (dx * dx + dy * dy < rr * rr) { let p = rnd(i, j, h, 46) * bl.oreTot; for (const o in bl.ores) { p -= bl.ores[o]; if (p <= 0) return m | RES[o].i << 8; } }
    }
    return m;
  },
  mk(cx, cy) { return this.key + '|' + cx + '|' + cy; },
  chunk(cx, cy) {
    const k = cx * 1048576 + cy; let c = this.chunks.get(k); if (c) return c; c = new Uint16Array(CH * CH); const m = this.masks.get(this.mk(cx, cy));
    for (let j = 0, i = 0; j < CH; j++) for (let x = 0; x < CH; x++, i++) c[i] = m && m[i >> 3] >> (i & 7) & 1 ? 0 : this.gen(cx * CH + x, cy * CH + j);
    if (this.chunks.size > 420) { let n = 120; for (const q of this.chunks.keys()) { this.chunks.delete(q); if (!--n) break; } } this.chunks.set(k, c); return c;
  },
  get(x, y) { return y < 0 ? 0 : this.chunk(x >> 4, y >> 4)[(y & 15) << 4 | x & 15]; },
  clear(x, y) { if (y < 0) return; const cx = x >> 4, cy = y >> 4, i = (y & 15) << 4 | x & 15; this.chunk(cx, cy)[i] = 0; const k = this.mk(cx, cy); let m = this.masks.get(k); if (!m) this.masks.set(k, m = new Uint8Array(32)); m[i >> 3] |= 1 << (i & 7); this.dirty.add(k); },
  exposed(x, y) { return !this.get(x - 1, y) || !this.get(x + 1, y) || !this.get(x, y - 1) || !this.get(x, y + 1); },
  hp(x, y, c) { const ore = c >> 8, base = this.hpAt(y); return base * (ore && ore < 200 ? 1.3 + oreByIndex(ore).r * .1 : ore ? 1.6 : 1); }
};
