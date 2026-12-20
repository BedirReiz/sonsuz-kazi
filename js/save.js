'use strict';
/* ===== KAYIT =====  IndexedDB: durum + kazılmış parçalar (yalnızca değişenler yazılır) + 3 dönen yedek */
const Save = {
  db: null, mode: 'idb', busy: false, last: 0, lastB: 0, err: '',
  open() { return new Promise(r => { let done = 0; const fail = () => { if (!done) { done = 1; this.mode = 'ls'; r(); } }; try { const q = indexedDB.open('sonsuz-kazi', 1); q.onupgradeneeded = () => { q.result.createObjectStore('kv'); q.result.createObjectStore('ch'); }; q.onsuccess = () => { if (!done) { done = 1; this.db = q.result; this.db.onversionchange = () => this.db.close(); r(); } }; q.onerror = fail; q.onblocked = fail; setTimeout(fail, 4000); } catch (e) { fail(); } }); },
  get(store, key) { return new Promise((r, j) => { const q = this.db.transaction(store).objectStore(store).get(key); q.onsuccess = () => r(q.result); q.onerror = () => j(q.error); }); },
  async load() {
    await this.open(); if (this.mode === 'ls') { try { const t = localStorage.getItem('sonsuz-kazi'); return t ? await this.decode(t) : null; } catch (e) { return null; } }
    let st = null; try { st = await this.get('kv', 'state'); } catch (e) { } if (!valid(st)) for (let i = 0; i < 3 && !valid(st); i++) { try { const b = await this.get('kv', 'b' + i); st = b && b.s; } catch (e) { } } // ana kayıt bozuksa yedekten dön
    const masks = new Map(); await new Promise(r => { const q = this.db.transaction('ch').objectStore('ch').openCursor(); q.onsuccess = () => { const c = q.result; if (c) { masks.set(c.key, c.value); c.continue(); } else r(); }; q.onerror = () => r(); }); return valid(st) ? { s: st, m: masks } : null;
  },
  async write(force) {
    if (this.busy || !S || this.off) return false; this.busy = true; S.saved = Date.now(); const keys = [...W.dirty]; W.dirty.clear();
    try {
      if (this.mode === 'ls') { localStorage.setItem('sonsuz-kazi', await this.encode()); } else await new Promise((r, j) => { const t = this.db.transaction(['kv', 'ch'], 'readwrite'), c = t.objectStore('ch'), kv = t.objectStore('kv'); for (const k of keys) c.put(W.masks.get(k), k); const snap = JSON.parse(JSON.stringify(S)); kv.put(snap, 'state'); if (Date.now() - this.lastB > 300000) { this.lastB = Date.now(); this.slot = ((this.slot === undefined ? -1 : this.slot) + 1) % 3; kv.put({ s: snap, t: Date.now() }, 'b' + this.slot); } t.oncomplete = r; t.onerror = t.onabort = () => j(t.error); });
      this.last = Date.now(); this.err = ''; this.busy = false; return true;
    } catch (e) { for (const k of keys) W.dirty.add(k); this.err = 'Kayıt yazılamadı'; this.busy = false; emit('saveerr'); return false; }
  },
  async backups() { if (this.mode === 'ls') return []; const o = []; for (let i = 0; i < 3; i++) { try { const b = await this.get('kv', 'b' + i); if (b && valid(b.s)) o.push({ i, t: b.t, s: b.s }); } catch (e) { } } return o.sort((a, b) => b.t - a.t); },
  async encode() { const c = {}; for (const [k, v] of W.masks) c[k] = btoa(String.fromCharCode(...v)); const t = JSON.stringify({ app: 'sonsuz-kazi', s: S, c }); if (typeof CompressionStream === 'undefined') return 'SK1:' + btoa(unescape(encodeURIComponent(t))); const buf = new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); let s = ''; for (let i = 0; i < buf.length; i += 8192) s += String.fromCharCode(...buf.subarray(i, i + 8192)); return 'SKZ:' + btoa(s); },
  async decode(t) { t = t.trim(); const raw = atob(t.slice(4).replace(/\s/g, '')); let j; if (t.startsWith('SKZ:')) { const u = Uint8Array.from(raw, c => c.charCodeAt(0)); j = await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); } else if (t.startsWith('SK1:')) j = decodeURIComponent(escape(raw)); else throw Error('tanınmayan yedek'); const o = JSON.parse(j); if (o.app !== 'sonsuz-kazi' || !valid(o.s)) throw Error('geçersiz yedek'); const m = new Map(); for (const k in o.c) { const b = Uint8Array.from(atob(o.c[k]), c => c.charCodeAt(0)); if (b.length === 32) m.set(k, b); } return { s: o.s, m }; },
  async replace(s, m) { // bütün kaydı değiştir
    this.off = true; while (this.busy) await new Promise(r => setTimeout(r, 30)); if (this.mode === 'ls') { if (s) { const a = S, b = W.masks; S = s; W.masks = m || b; localStorage.setItem('sonsuz-kazi', await this.encode()); S = a; } else localStorage.removeItem('sonsuz-kazi'); } else await new Promise((r, j) => { const t = this.db.transaction(['kv', 'ch'], 'readwrite'), c = t.objectStore('ch'); if (m) { c.clear(); for (const [k, v] of m) c.put(v, k); } if (s) t.objectStore('kv').put(s, 'state'); else { t.objectStore('kv').clear(); c.clear(); } t.oncomplete = r; t.onerror = () => j(t.error); }); location.reload();
  }
};
const valid = s => !!(s && typeof s === 'object' && s.v >= 1 && s.v <= VERSION && Number.isInteger(s.seed) && Number.isFinite(s.money) && s.inv && s.worlds && s.worlds[s.world] && WORLDS[s.world] && s.gear && s.st);
function migrate(s) { const d = newState(s.seed); const merge = (a, b) => { for (const k in b) if (a[k] === undefined || a[k] === null && b[k] !== null) a[k] = b[k]; else if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && typeof a[k] === 'object') merge(a[k], b[k]); return a; }; merge(s, d); for (const o of [s.inv, s.dep]) for (const k in o) if (!RES[k] || !(o[k] > 0)) delete o[k]; s.side = s.side.filter(q => q && q.k); return s; }
