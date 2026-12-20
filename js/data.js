'use strict';
/* ===== SONSUZ KAZI — VERİ TABLOLARI =====
   Oyundaki bütün sayılar (değerler, maliyetler, sertlikler) buradan ayarlanır. */

const RARITY = [
  { n: 'Yaygın', c: '#b9b2a6' }, { n: 'Sıra dışı', c: '#7fc98f' }, { n: 'Nadir', c: '#5fb0ef' }, { n: 'Destansı', c: '#b98af2' },
  { n: 'Efsanevi', c: '#ffb043' }, { n: 'Mitolojik', c: '#ff6d6d' }, { n: 'Kozmik', c: '#6ff0e0' }];

/* id: [ad, nadirlik, değer, açık renk, koyu renk, görünüm biçimi, parlama] */
const RES_RAW = {
  tas: ['Taş', 0, 1, '#a49c90', '#5d574f', 'rubble', 0], kil: ['Kil', 0, 2, '#c98a62', '#7d4b31', 'lump', 0], kum: ['Kum', 0, 2, '#e6cf98', '#a98c54', 'dust', 0],
  komur: ['Kömür', 0, 4, '#5a5a62', '#141418', 'facet', 0], bakir: ['Bakır', 0, 7, '#f0935c', '#8a4020', 'nugget', 0], demir: ['Demir', 0, 12, '#c9a491', '#6b4538', 'vein', 0],
  kukurt: ['Kükürt', 0, 10, '#f5e35c', '#9d8a1e', 'dust', 0], kalay: ['Kalay', 0, 8, '#d7dcde', '#7f888c', 'nugget', 0],
  grafit: ['Grafit', 1, 20, '#8b9098', '#33363c', 'facet', 0], nikel: ['Nikel', 1, 28, '#d8d3b4', '#807b5c', 'vein', 0], gumus: ['Gümüş', 1, 46, '#f4f7fa', '#8c98a5', 'vein', 0],
  kuvars: ['Kuvars', 1, 36, '#f6e9ee', '#b59aa6', 'crystal', .15], ametist: ['Ametist', 2, 95, '#cf9bff', '#5b2c96', 'crystal', .35],
  titanyum: ['Titanyum', 2, 190, '#b9cfe0', '#4c6377', 'facet', 0], altin: ['Altın', 2, 150, '#ffe07a', '#b07a12', 'vein', .12], platin: ['Platin', 2, 260, '#eef4f2', '#93a7a5', 'nugget', .05],
  zumrut: ['Zümrüt', 2, 380, '#6df0a6', '#0c7a45', 'gem', .3], yakut: ['Yakut', 2, 450, '#ff7d8d', '#9c1030', 'gem', .3], safir: ['Safir', 2, 430, '#7db4ff', '#1b3d9e', 'gem', .3],
  opal: ['Opal', 3, 700, '#ffe9f4', '#7cc7d8', 'orb', .3], elmas: ['Elmas', 3, 1000, '#f3fdff', '#8fd0e6', 'gem', .45],
  antikalasim: ['Antik alaşım', 3, 1500, '#a9d6b8', '#3d6b57', 'plate', .1], orikalkum: ['Orikalkum', 3, 2400, '#ffb98a', '#a04a2c', 'vein', .25],
  obsidyen: ['Obsidyen', 2, 1900, '#6b6280', '#0d0a14', 'facet', 0], magma: ['Magma taşı', 3, 3600, '#ffcf5a', '#d8390b', 'orb', .7], uranyum: ['Uranyum', 3, 4800, '#c8ff6a', '#3f7a12', 'crystal', .6],
  gece: ['Gece kristali', 4, 9500, '#8f9bff', '#1d1a5e', 'crystal', .6], yildiz: ['Yıldız taşı', 4, 15000, '#fffbd6', '#e0a640', 'star', .8], karanlik: ['Karanlık cevher', 4, 30000, '#8a4fc9', '#09040f', 'facet', .35],
  kozmik: ['Kozmik mineral', 5, 48000, '#7ff5ff', '#7a2fd0', 'crystal', .8], zaman: ['Zaman taşı', 5, 70000, '#ffe9a8', '#2aa79a', 'orb', .8],
  sonsuzluk: ['Sonsuzluk kristali', 6, 170000, '#ffffff', '#36d6c5', 'crystal', 1], galaksi: ['Galaksi özü', 6, 340000, '#ffd1f5', '#4330c9', 'swirl', 1],
  prizma: ['Prizma kristali', 3, 1100, '#ffd9ff', '#58c6f0', 'crystal', .6], yanki: ['Yankı kristali', 4, 2600, '#a8fff0', '#1b8f9c', 'crystal', .7],
  gunes: ['Güneş altını', 4, 4200, '#fff2a0', '#f09a10', 'nugget', .6], kehribar: ['Kehribar', 3, 2100, '#ffc766', '#a85a10', 'orb', .35],
  buzozu: ['Buz özü', 4, 6500, '#e9fbff', '#6ab8e8', 'crystal', .5], kutup: ['Kutup safiri', 4, 9000, '#b5d8ff', '#2d5fd0', 'gem', .5],
  tunc: ['Kadim tunç', 3, 7000, '#e0b070', '#6e5a30', 'plate', .1], run: ['Rün taşı', 4, 12000, '#9dffcf', '#3a5a50', 'rune', .6],
  aytozu: ['Ay tozu', 3, 11000, '#f2f2ee', '#9a9ca3', 'dust', .25], helyum: ['Helyum-3', 4, 21000, '#fff0c2', '#7aa8d8', 'orb', .7],
  hematit: ['Kızıl hematit', 3, 24000, '#ff9a76', '#8c2c18', 'vein', .15], marsopal: ['Mars opali', 5, 46000, '#ffd0b0', '#d0506a', 'orb', .6],
  lavinci: ['Lav incisi', 5, 60000, '#fff0b0', '#ff4a12', 'orb', 1], ates: ['Ateş yakutu', 5, 85000, '#ffb27d', '#c01a10', 'gem', .9],
  xeno: ['Xeno cevheri', 5, 120000, '#d6ff8a', '#3a8f5a', 'swirl', .8], bosluk: ['Boşluk incisi', 6, 260000, '#e3d4ff', '#12061f', 'orb', .8]
};
const RES = {}, RES_IDS = Object.keys(RES_RAW);
RES_IDS.forEach((id, i) => { const r = RES_RAW[id]; RES[id] = { id, i: i + 1, name: r[0], r: r[1], v: r[2], c1: r[3], c2: r[4], style: r[5], glow: r[6], raw: true }; });
const oreByIndex = i => RES[RES_IDS[i - 1]];
const ORE_FIND = 250, ORE_CHEST = 251;

/* Ürünler — değer, girdilerden otomatik hesaplanır. t = gereken Atölye seviyesi (0: atölyesiz, elde üretilir) */
const PROD_RAW = {
  demirK: ['Demir külçesi', 0, { demir: 3 }, 'ingot', '#d3c0b6', '#7b665d'], celik: ['Çelik', 0, { demir: 4, komur: 4 }, 'ingot', '#c3ccd6', '#4b5663'],
  tugla: ['Ateş tuğlası', 0, { kil: 4, tas: 6 }, 'brick', '#d98159', '#7b3a24'], cam: ['Cam', 0, { kum: 6, komur: 1 }, 'glass', '#dff6f5', '#7bb7b8'],
  elektronik: ['Elektronik bileşen', 0, { bakir: 6, kalay: 3 }, 'chip', '#5fbf85', '#1c5a3c'],
  gumusK: ['Gümüş külçesi', 1, { gumus: 3 }, 'ingot', '#f5f8fb', '#93a0ad'], karbon: ['Karbon levha', 1, { grafit: 5, komur: 6 }, 'plate', '#6b727c', '#22252a'],
  batarya: ['Batarya', 1, { kukurt: 6, nikel: 3, elektronik: 1 }, 'battery', '#8fe07a', '#2f6b2a'],
  altinK: ['Altın külçesi', 2, { altin: 3 }, 'ingot', '#ffe58a', '#b27c14'], titanK: ['Titanyum külçesi', 2, { titanyum: 3, komur: 4 }, 'ingot', '#cfe2f0', '#58718a'],
  matkapU: ['Gelişmiş matkap ucu', 2, { titanK: 2, ametist: 3 }, 'drill', '#d9c3ff', '#5d5f88'], platinK: ['Platin külçesi', 2, { platin: 3 }, 'ingot', '#f5fbfa', '#9db0ae'],
  portalB: ['Portal bileşeni', 2, { kuvars: 8, ametist: 4, elektronik: 4 }, 'portal', '#b7a2ff', '#3f2f9e'],
  lens: ['Lazer merceği', 3, { yakut: 3, safir: 2, cam: 6 }, 'lens', '#ff9aa8', '#7a3bb0'], islemci: ['Yüksek işlemci', 3, { altinK: 2, elektronik: 6, opal: 1 }, 'chip', '#ffd97a', '#4a3a12'],
  mucevher: ['Kraliyet mücevheri', 3, { zumrut: 2, elmas: 2, altinK: 1, platinK: 1 }, 'jewel', '#fff', '#2aa06a'],
  plazma: ['Plazma çekirdeği', 4, { obsidyen: 4, magma: 3, uranyum: 2, batarya: 4 }, 'core', '#ffd36b', '#e0401a'], antikM: ['Antik motor', 4, { antikalasim: 5, orikalkum: 3, islemci: 1 }, 'gear', '#bfe3c8', '#4a7560'],
  kuantum: ['Kuantum işlemci', 5, { gece: 4, yildiz: 2, islemci: 3 }, 'core', '#a9b3ff', '#2a2280'], kozmikC: ['Kozmik çekirdek', 5, { kozmik: 4, zaman: 2, karanlik: 3 }, 'core', '#8ff6ff', '#7130c8'],
  portalK: ['Kozmik portal çekirdeği', 5, { kozmik: 3, portalB: 3 }, 'portal', '#8ffcf0', '#7a2fd0'], sonsuzM: ['Sonsuzluk motoru', 5, { sonsuzluk: 3, galaksi: 1, kozmikC: 1 }, 'gear', '#ffffff', '#36c9ba'],
  prizmaC: ['Prizma çekirdeği', 2, { prizma: 5, yanki: 3 }, 'core', '#ffd9ff', '#3aa8d8'], gunesK: ['Güneş madalyonu', 3, { gunes: 4, kehribar: 4 }, 'jewel', '#fff0a0', '#e08a10'],
  kriyo: ['Kriyo hücresi', 3, { buzozu: 4, kutup: 3 }, 'battery', '#dff7ff', '#4a90d8'], runM: ['Rün mührü', 3, { run: 3, tunc: 4 }, 'plate', '#9dffcf', '#5a5030'],
  fuzyon: ['Füzyon hücresi', 4, { helyum: 4, aytozu: 5 }, 'battery', '#fff0c2', '#5a7ab0'], marsA: ['Mars alaşımı', 4, { hematit: 5, marsopal: 2 }, 'ingot', '#ffb08a', '#8c2c18'],
  atesC: ['Ateş kalbi', 4, { lavinci: 3, ates: 3 }, 'core', '#ffe08a', '#e0240a'], xenoD: ['Xeno devresi', 5, { xeno: 4, bosluk: 2 }, 'chip', '#d6ff8a', '#1c4a30']
};
const PROD_IDS = Object.keys(PROD_RAW);
PROD_IDS.forEach(id => { const p = PROD_RAW[id]; RES[id] = { id, name: p[0], t: p[1], need: p[2], style: p[3], c1: p[4], c2: p[5], raw: false, glow: 0 }; });
{ const val = id => { const r = RES[id]; if (r.v) return r.v; let s = 0, ra = 0; for (const k in r.need) { s += val(k) * r.need[k]; ra = Math.max(ra, RES[k].r); } r.r = ra; return r.v = Math.round(s * 1.45); }; PROD_IDS.forEach(val); }

/* ===== Zemin malzemeleri =====  tex: doku üreticisi, c: [koyu, orta, açık], g: parıltı rengi */
const MATS = [null, null]; // 0 hava, 1 gizli boşluk
const mat = (tex, c, o = {}) => { MATS.push(Object.assign({ id: MATS.length, tex, c, k: 1, snd: 'rock' }, o)); return MATS.length - 1; };
/* Katman: [ad, başlangıç m, sertlik, malzemeler, dolgu[kaynak,şans], madenler{ağırlık}, yoğunluk, mağara, ortam, arka plan, açıklama] */
const L = (name, from, hp, mats, fill, ores, dens, cave, amb, bg, desc) => ({ name, from, hp, mats, fill, ores, dens, cave, amb, bg, desc });
const WORLDS = {
  dunya: {
    name: 'Dünya', mult: 1, gate: 0, desc: 'Maceranın başladığı yer.', sky: { top: '#2c5a86', bot: '#f2c58e', hill: ['#6d7f8c', '#4a5a58', '#2f4038'], sun: '#fff0c8', kind: 'earth' }, grass: '#6f9a3e',
    layers: [
      L('Toprak', 0, 8, [mat('soil', ['#3d2616', '#6b4527', '#94683f'], { snd: 'soil' }), mat('soil', ['#47301f', '#7c5636', '#a67c52'], { snd: 'soil' })], ['kil', .22, 'kum', .16], { bakir: 5, kalay: 3, komur: 4, demir: 1.6, kukurt: .5 }, .30, .0, 'wind', ['#2a1c12', '#1a110b'], 'Yumuşak, köklü toprak.'),
      L('Kaya', 50, 20, [mat('rock', ['#3b3a3b', '#68645f', '#948e85']), mat('rock', ['#43403a', '#746c5e', '#a0967f'])], ['tas', .4, 'kil', .07, 'kum', .06], { bakir: 4, kalay: 3, demir: 4, komur: 4, kukurt: 1.5 }, .31, .25, 'drip', ['#232224', '#141315'], 'Sıkışmış kaya ve ilk gerçek damarlar.'),
      L('Kömür Yatakları', 150, 48, [mat('strata', ['#1f1d1f', '#3c393a', '#625c58']), mat('strata', ['#2a2523', '#4d4440', '#7b6c61'])], ['tas', .34, 'komur', .12], { komur: 6, demir: 4, kukurt: 2.5, grafit: 2.2, nikel: .8 }, .34, .35, 'drip', ['#161416', '#0c0b0c'], 'Kat kat kömür ve grafit.'),
      L('Demir Bölgesi', 300, 115, [mat('rock', ['#3c231c', '#70443a', '#a06c58']), mat('strata', ['#33201d', '#5f3c34', '#8f6150'])], ['tas', .3, 'demir', .08], { demir: 6, nikel: 4, gumus: 2.2, grafit: 2, bakir: 2 }, .34, .4, 'hum', ['#221310', '#130a09'], 'Pas kırmızısı, demire doymuş kaya.'),
      L('Yer Altı Mağaraları', 600, 270, [mat('rock', ['#22303a', '#435a66', '#6f8a93']), mat('strata', ['#26343a', '#4a6064', '#7b928d'])], ['tas', .26, 'kum', .06, 'kil', .06], { gumus: 5, kuvars: 4, nikel: 3, ametist: 2, titanyum: 1 }, .32, 1, 'cave', ['#142029', '#0a1116'], 'Devasa boşluklar ve yankılanan damlalar.'),
      L('Altın Damarları', 1000, 640, [mat('rock', ['#33291c', '#625034', '#95805a']), mat('strata', ['#3a2c1a', '#70562f', '#a98b55'])], ['tas', .25, 'kuvars', .05], { altin: 6, titanyum: 4, gumus: 3, platin: 2, zumrut: .8 }, .33, .5, 'hum', ['#221a0f', '#120d07'], 'Kuvars içinde parlayan altın.'),
      L('Kristal Mağaraları', 2000, 1500, [mat('facet', ['#241c46', '#4a3b80', '#8472c0'], { snd: 'crystal' }), mat('rock', ['#232043', '#443e6d', '#716aa0'])], ['kuvars', .22], { ametist: 4, safir: 4, yakut: 4, zumrut: 4, elmas: 1.6, opal: 1.4, titanyum: 2 }, .34, .9, 'crystal', ['#15102c', '#0a0718'], 'Işığı kıran kristal duvarlar.'),
      L('Antik Kalıntılar', 4000, 3700, [mat('brick', ['#3a3524', '#6e6648', '#a59b72']), mat('rock', ['#35321f', '#615b3c', '#8f875e'])], ['tas', .25], { antikalasim: 5, orikalkum: 3, elmas: 2.5, altin: 2, opal: 2 }, .32, .55, 'ancient', ['#1f1c10', '#100e08'], 'Unutulmuş ellerin yonttuğu taşlar.'),
      L('Volkanik Kaya', 7000, 9200, [mat('lava', ['#130d0d', '#2c2120', '#50403b'], { g: '#ff6a1e' }), mat('rock', ['#1c1415', '#3a2b2a', '#614944'])], ['obsidyen', .07, 'tas', .2], { obsidyen: 5, magma: 4, uranyum: 2.5, elmas: 1.5 }, .33, .5, 'lava', ['#210b07', '#100504'], 'Kor damarlı bazalt. Sıcak ama zararsız.'),
      L('Kayıp Medeniyetler', 10000, 24000, [mat('tech', ['#16272b', '#2c4a4f', '#56797a'], { g: '#4ef0d0', snd: 'metal' }), mat('brick', ['#1d2a30', '#3b535a', '#69858a'])], ['antikalasim', .07], { gece: 4, orikalkum: 4, yildiz: 2, uranyum: 2, antikalasim: 3 }, .32, .6, 'ancient', ['#0c1a1c', '#060d0f'], 'Hâlâ ışıldayan makineler.'),
      L('Gizemli Mineraller', 20000, 66000, [mat('nebula', ['#1a1030', '#3c2466', '#7a4fb0'], { g: '#d68aff', snd: 'crystal' }), mat('facet', ['#141236', '#2c2c68', '#5c62ad'], { snd: 'crystal' })], ['gece', .04], { karanlik: 4, kozmik: 2.5, zaman: 1.5, yildiz: 3, gece: 3 }, .32, .7, 'cosmic', ['#100826', '#070314'], 'Adı konmamış elementler.'),
      L('Bilinmeyen Derinlikler', 50000, 190000, [mat('nebula', ['#03060f', '#0d2036', '#26587a'], { g: '#62ffe8', snd: 'crystal' }), mat('tech', ['#0a0a12', '#1c1c30', '#3d3d60'], { g: '#ff7ae0', snd: 'metal' })], ['karanlik', .04], { sonsuzluk: 2.5, galaksi: 1.2, kozmik: 4, zaman: 3, karanlik: 3 }, .32, .8, 'cosmic', ['#030a14', '#010308'], 'Burası haritalarda yok. Sonu da yok.')
    ]
  },
  kristal: {
    name: 'Kristal Dünyası', mult: 1, gate: 1250, desc: 'Her taşın şarkı söylediği gezegen.', sky: { top: '#2a1a5e', bot: '#e59be0', hill: ['#8a6ac8', '#6a48b0', '#452a85'], sun: '#ffe1ff', kind: 'crystal' }, grass: '#b98af2',
    layers: [
      L('Mor Kabuk', 0, 700, [mat('facet', ['#33205c', '#6444a0', '#a884e0'], { snd: 'crystal' }), mat('rock', ['#36285a', '#604a92', '#9480c4'])], ['kuvars', .3], { prizma: 4, ametist: 5, kuvars: 4 }, .34, .5, 'crystal', ['#1f1240', '#100822'], 'Çıtırdayan mor kabuk.'),
      L('Yankı Galerileri', 200, 1600, [mat('facet', ['#0f3b4a', '#23778a', '#68c8ce'], { snd: 'crystal' }), mat('facet', ['#1b2f5c', '#3a5ba0', '#80a6e0'], { snd: 'crystal' })], ['kuvars', .25], { yanki: 4, prizma: 4, safir: 3, elmas: 1 }, .34, 1, 'crystal', ['#08222c', '#041217'], 'Her vuruş yüz kez yankılanır.'),
      L('Prizma Çekirdeği', 900, 4200, [mat('nebula', ['#3c1a4a', '#8a3f96', '#e08ad8'], { g: '#ffd0ff', snd: 'crystal' }), mat('facet', ['#4a1f52', '#903f9c', '#e890e0'], { snd: 'crystal' })], ['prizma', .08], { yanki: 5, prizma: 5, elmas: 3, opal: 3, gece: .4 }, .36, .8, 'crystal', ['#260d30', '#120517'], 'Işığın doğduğu yer.')]
  },
  altin: {
    name: 'Altın Dünyası', mult: 1, gate: 2700, desc: 'Çölleri altın tozundan bir gezegen.', sky: { top: '#a8541c', bot: '#ffe49a', hill: ['#d89a48', '#b87426', '#824a14'], sun: '#fffbe0', kind: 'dunes' }, grass: '#f0c24a',
    layers: [
      L('Altın Kumullar', 0, 1500, [mat('soil', ['#7a4c12', '#bf862a', '#f0c86a'], { snd: 'soil' }), mat('strata', ['#6e4312', '#ab7526', '#e0b45c'], { snd: 'soil' })], ['kum', .2, 'altin', .1], { altin: 5, kehribar: 4, platin: 2 }, .36, .3, 'wind', ['#4a2c0a', '#261605'], 'Avuçla altın tozu.'),
      L('Güneş Mahzenleri', 200, 3600, [mat('brick', ['#6a3f10', '#b37a26', '#f0c466']), mat('rock', ['#5c3a14', '#96682a', '#d09c50'])], ['altin', .14], { gunes: 4, kehribar: 4, altin: 4, platin: 3 }, .36, .7, 'ancient', ['#3a2208', '#1c1004'], 'Güneş ışığını hapseden odalar.'),
      L('Erimiş Hazine', 900, 8500, [mat('lava', ['#4a2a08', '#8a5a16', '#d0983c'], { g: '#ffe070' }), mat('facet', ['#60400c', '#a87820', '#f5cf6a'], { snd: 'crystal' })], ['altin', .16], { gunes: 6, kehribar: 3, orikalkum: 2, elmas: 2 }, .38, .6, 'hum', ['#301a04', '#180c02'], 'Gezegenin altın kalbi.')]
  },
  buz: {
    name: 'Buz Gezegeni', mult: 1, gate: 4600, desc: 'Donmuş okyanusların altında mavi ışıklar.', sky: { top: '#0c2346', bot: '#9fe0ee', hill: ['#b5d9e8', '#82b4cf', '#4c7fa3'], sun: '#e8fbff', kind: 'ice' }, grass: '#f0fbff',
    layers: [
      L('Kar Örtüsü', 0, 3500, [mat('ice', ['#7fa8c4', '#bcdcec', '#f2fbff'], { snd: 'soil' }), mat('ice', ['#6f9cbc', '#a9cfe4', '#e6f6ff'], { snd: 'crystal' })], ['kuvars', .15], { buzozu: 4, kutup: 2, safir: 3 }, .34, .4, 'wind', ['#26475f', '#132938'], 'Sıkışmış yüz bin yıllık kar.'),
      L('Mavi Buzul', 200, 8200, [mat('ice', ['#1b5a88', '#4a9cc8', '#a6e0f5'], { snd: 'crystal' }), mat('facet', ['#1a4a7a', '#3f86bc', '#92cdf0'], { snd: 'crystal' })], ['buzozu', .05], { buzozu: 5, kutup: 4, elmas: 2 }, .35, .9, 'crystal', ['#0d2c48', '#061828'], 'Cam gibi saydam buz.'),
      L('Donmuş Deniz', 900, 19000, [mat('ice', ['#0a2c4a', '#1f5f80', '#5cb0c4'], { snd: 'crystal' }), mat('rock', ['#122c40', '#2b5268', '#5b8798'])], ['buzozu', .08], { kutup: 5, buzozu: 5, gece: 1.5, opal: 2 }, .36, .9, 'cave', ['#051a2c', '#020c16'], 'Zamanın durduğu deniz.')]
  },
  antik: {
    name: 'Antik Dünya', mult: 1, gate: 6200, desc: 'Yıldızlardan eski bir uygarlığın mezarı.', sky: { top: '#1d3a36', bot: '#d6c48a', hill: ['#7c8a66', '#566648', '#344430'], sun: '#fff4c8', kind: 'ruins' }, grass: '#86a05a',
    layers: [
      L('Yıkık Avlular', 0, 7000, [mat('brick', ['#3a4030', '#6f7858', '#a8b088']), mat('soil', ['#3a3c24', '#646840', '#979a66'], { snd: 'soil' })], ['tas', .2], { tunc: 5, antikalasim: 4, run: 1.5 }, .35, .4, 'ancient', ['#20261a', '#10130c'], 'Sarmaşıkla kaplı taş avlular.'),
      L('Rün Salonları', 200, 15500, [mat('brick', ['#24382f', '#4a6a5a', '#82a890'], { g: '#8affc8' }), mat('brick', ['#2c3a3a', '#546c6a', '#8ca8a2'])], ['tunc', .06], { run: 5, tunc: 4, orikalkum: 3 }, .35, .7, 'ancient', ['#12241c', '#08120e'], 'Duvarlar hâlâ fısıldıyor.'),
      L('Kadim Çekirdek', 900, 34000, [mat('tech', ['#1c2c22', '#3c5c48', '#78a084'], { g: '#b4ff8a', snd: 'metal' }), mat('brick', ['#20302c', '#405c54', '#749488'])], ['run', .05], { run: 6, tunc: 4, gece: 2, yildiz: 1 }, .36, .7, 'ancient', ['#0c1c12', '#050d08'], 'Uygarlığın atan kalbi.')]
  },
  ay: {
    name: 'Ay', mult: 1, gate: 8200, desc: 'Sessizlik, gri toz ve yıldızlar.', sky: { top: '#02030a', bot: '#1a2036', hill: ['#8a8c94', '#62646e', '#3e4048'], sun: '#ffffff', kind: 'space' }, grass: '#c9cad0',
    layers: [
      L('Regolit', 0, 13000, [mat('soil', ['#4a4b50', '#808288', '#b8bac0'], { snd: 'soil' }), mat('soil', ['#424349', '#73757c', '#a6a8b0'], { snd: 'soil' })], ['tas', .2], { aytozu: 6, titanyum: 4, helyum: 1.2 }, .35, .3, 'hum', ['#26272c', '#131417'], 'İlk ayak izleri seninki.'),
      L('Ay Bazaltı', 200, 28000, [mat('rock', ['#2a2c34', '#50545e', '#83888f']), mat('strata', ['#2c2e38', '#555864', '#898d9a'])], ['aytozu', .06], { helyum: 4, aytozu: 4, platin: 3, yildiz: 1 }, .35, .6, 'hum', ['#16171d', '#0a0b0e'], 'Soğumuş lav denizleri.'),
      L('Karanlık Yüz', 900, 60000, [mat('facet', ['#14162a', '#33385c', '#6a70a0'], { snd: 'crystal' }), mat('rock', ['#16182a', '#343852', '#62687e'])], ['aytozu', .08], { helyum: 6, gece: 3, yildiz: 3, karanlik: .8 }, .36, .8, 'cosmic', ['#0a0c1c', '#04050c'], 'Güneş görmemiş kristaller.')]
  },
  mars: {
    name: 'Mars', mult: 1, gate: 12500, desc: 'Kızıl tozun altında eski nehir yatakları.', sky: { top: '#5a2a24', bot: '#e8a878', hill: ['#b86a48', '#8e4630', '#5c2a1e'], sun: '#f4f0ff', kind: 'mars' }, grass: '#d8794a',
    layers: [
      L('Kızıl Toz', 0, 24000, [mat('soil', ['#6a2c18', '#a8522e', '#da8a5c'], { snd: 'soil' }), mat('strata', ['#602818', '#98482c', '#cc7c54'])], ['demir', .2], { hematit: 6, uranyum: 2, marsopal: 1 }, .35, .3, 'wind', ['#38160c', '#1c0b06'], 'Pas kokan ince toz.'),
      L('Kuru Nehir', 200, 50000, [mat('strata', ['#4e2a22', '#86503e', '#bc8468']), mat('rock', ['#4a2620', '#7c463a', '#b07462'])], ['hematit', .06], { hematit: 5, marsopal: 3, gece: 2 }, .35, .7, 'cave', ['#28120e', '#140806'], 'Milyar yıllık su izleri.'),
      L('Mars Mantosu', 900, 105000, [mat('lava', ['#2e0f0a', '#5c2418', '#984a34'], { g: '#ff9a5a' }), mat('rock', ['#34140e', '#602c20', '#96503e'])], ['hematit', .08], { marsopal: 5, hematit: 5, yildiz: 2, kozmik: .8 }, .36, .6, 'lava', ['#1e0805', '#0e0402'], 'Uyuyan dev volkanların kökü.')]
  },
  lav: {
    name: 'Lav Gezegeni', mult: 1, gate: 16500, desc: 'Ateş nehirleri akar ama kimseyi yakmaz.', sky: { top: '#1c0606', bot: '#ff7a2a', hill: ['#5c2016', '#3c120c', '#200806'], sun: '#ffd080', kind: 'lava' }, grass: '#ff8a3a',
    layers: [
      L('Kor Kabuk', 0, 42000, [mat('lava', ['#1a0a08', '#3a1a14', '#6a362a'], { g: '#ff5a14' }), mat('rock', ['#241010', '#482422', '#7a4440'])], ['obsidyen', .16], { magma: 5, lavinci: 3, obsidyen: 4 }, .36, .5, 'lava', ['#2a0a05', '#140402'], 'Ayağının altında uğuldayan kabuk.'),
      L('Magma Odaları', 200, 88000, [mat('lava', ['#2a0c06', '#5a2010', '#a0482a'], { g: '#ff9a2a' }), mat('facet', ['#1c0c14', '#3c1c2c', '#6c3c50'], { snd: 'crystal' })], ['magma', .08], { lavinci: 5, ates: 3, magma: 3 }, .36, .9, 'lava', ['#340c04', '#180502'], 'Işıl ışıl magma gölleri.'),
      L('Ateş Kalbi', 900, 180000, [mat('lava', ['#4a1004', '#96300c', '#e8782a'], { g: '#ffe27a' }), mat('nebula', ['#400a10', '#8c2018', '#e0582a'], { g: '#ffd070' })], ['magma', .1], { ates: 5, lavinci: 5, kozmik: 1.5, zaman: 1 }, .37, .8, 'lava', ['#480e02', '#200601'], 'Gezegenin atan kalbi.')]
  },
  bilinmeyen: {
    name: 'Bilinmeyen Gezegen', mult: 1, gate: 30000, procedural: true, desc: 'Her atlayışta başka bir gezegen. Sayısı bilinmiyor.', sky: { top: '#04141a', bot: '#4ad0a0', hill: ['#2f7a6a', '#1e5450', '#103034'], sun: '#d0ffe8', kind: 'alien' }, grass: '#8affc0',
    layers: [
      L('Yabancı Toprak', 0, 90000, [mat('soil', ['#12352c', '#2c6a54', '#62aa84'], { snd: 'soil' }), mat('nebula', ['#0e2c34', '#22606a', '#58b4b0'], { g: '#a0ffd0', snd: 'crystal' })], ['xeno', .03], { xeno: 5, karanlik: 3, marsopal: 2 }, .35, .6, 'cosmic', ['#081f1a', '#040f0d'], 'Hiçbir kitapta yazmayan toprak.'),
      L('Canlı Maden', 200, 200000, [mat('nebula', ['#1c0e34', '#4c2478', '#9c58c8'], { g: '#c0ff7a', snd: 'crystal' }), mat('facet', ['#1a2444', '#384c84', '#7090cc'], { snd: 'crystal' })], ['xeno', .05], { xeno: 5, bosluk: 2, kozmik: 4 }, .36, .9, 'cosmic', ['#120822', '#080311'], 'Damarlar nefes alıyor gibi.'),
      L('Boşluk Çekirdeği', 900, 460000, [mat('nebula', ['#020208', '#14102c', '#3c2c6c'], { g: '#ffffff', snd: 'crystal' }), mat('tech', ['#08080e', '#1a1a28', '#383850'], { g: '#c0a0ff', snd: 'metal' })], ['bosluk', .02], { bosluk: 4, xeno: 4, sonsuzluk: 2, galaksi: 1.4 }, .37, .9, 'cosmic', ['#04030c', '#010104'], 'Maddenin bittiği yer.')]
  }
};
const WORLD_IDS = Object.keys(WORLDS);
{ // her malzemeye ait katmanı işle
  for (const w of WORLD_IDS) WORLDS[w].layers.forEach((l, i, a) => { l.i = i; l.w = w; l.to = a[i + 1] ? a[i + 1].from : Infinity; l.mats.forEach(m => { MATS[m].layer = l; }); l.oreTot = Object.values(l.ores).reduce((x, y) => x + y, 0); });
}

/* ===== Kazmalar ===== pow: vuruş gücü, spd: vuruş/sn, area: etki deseni */
const PICKS = [
  { n: 'Taş kazma', pow: 5, spd: 3.0, crit: .04, area: 'tek', areaN: '1 blok', cost: 120, mats: {}, sp: 'Sağlam bilek', spd_: 'Her 10. vuruş 3 kat hasar verir.', c: ['#b5aa9a', '#6d6459'] },
  { n: 'Demir kazma', pow: 14, spd: 3.2, crit: .05, area: 'iki', areaN: '2 blok (ileri)', cost: 500, mats: { demirK: 3 }, sp: 'Delici uç', spd_: 'Her 10. vuruş, ilerideki 4 bloğu birden deler.', c: ['#d6c7bd', '#7c6a61'] },
  { n: 'Çelik kazma', pow: 40, spd: 3.4, crit: .06, area: 'arti', areaN: '5 blok (artı)', cost: 4500, mats: { celik: 10 }, sp: 'Şok dalgası', spd_: 'Her 10. vuruş 3×3 alanı sarsar.', c: ['#cfdae5', '#56657a'] },
  { n: 'Titanyum kazma', pow: 120, spd: 3.7, crit: .08, area: 'uc', areaN: '9 blok (3×3)', cost: 38000, mats: { titanK: 8, karbon: 4 }, sp: 'Hafif metal', spd_: 'Her 10. vuruştan sonra 3 saniye çift hız.', c: ['#d2e6f5', '#5b7c9c'] },
  { n: 'Elmas kazma', pow: 370, spd: 4.0, crit: .12, area: 'uc', areaN: '9 blok (3×3)', cost: 260000, mats: { elmas: 10, matkapU: 4 }, sp: 'Kesici kenar', spd_: 'Her 9. vuruş kesin kritik ve 4 kat hasar.', c: ['#eafcff', '#62bfe0'], eq: 1 },
  { n: 'Elektrikli kazma', pow: 1150, spd: 4.6, crit: .13, area: 'bes', areaN: '21 blok (geniş)', cost: 1.7e6, mats: { batarya: 14, islemci: 3 }, sp: 'Zincir yıldırım', spd_: 'Her 8. vuruş yakındaki 6 madene sıçrar.', c: ['#fff27a', '#3d7fe0'], eq: 1 },
  { n: 'Lazer kazma', pow: 3700, spd: 5.2, crit: .15, area: 'bes', areaN: '21 blok (geniş)', cost: 1.1e7, mats: { lens: 8, antikM: 2 }, sp: 'Lazer ışını', spd_: 'Her 8. vuruş 12 blokluk bir hat açar.', c: ['#ff9aa4', '#d01c46'], eq: 2 },
  { n: 'Plazma kazma', pow: 12000, spd: 5.8, crit: .17, area: 'alti', areaN: '37 blok (dev)', cost: 7.5e7, mats: { plazma: 8, antikM: 5 }, sp: 'Plazma patlaması', spd_: 'Her 8. vuruş 4 blok yarıçapı eritir.', c: ['#ffd98a', '#ff5a1c'], eq: 2 },
  { n: 'Kuantum kazması', pow: 39000, spd: 6.4, crit: .2, area: 'alti', areaN: '37 blok (dev)', cost: 5e8, mats: { kuantum: 8, plazma: 10 }, sp: 'Süperpozisyon', spd_: 'Her 7. vuruş çevredeki tüm madenleri yerinden toplar.', c: ['#b6beff', '#4a34d8'], eq: 3 },
  { n: 'Kozmik kazma', pow: 130000, spd: 7, crit: .25, area: 'yedi', areaN: '49 blok (7×7)', cost: 4e9, mats: { kozmikC: 8, kuantum: 10 }, sp: 'Evren yarığı', spd_: 'Her 7. vuruş 5 blok yarıçapında yarık açar.', c: ['#b9fff6', '#8a3ff0'], eq: 3 }];
const AREAS = { tek: [], iki: 'line2', arti: [], uc: [], bes: [], alti: [], yedi: [] };
{ const disc = (r, f) => { const a = []; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if ((x || y) && f(x, y)) a.push([x, y]); return a; };
  AREAS.arti = disc(1, (x, y) => Math.abs(x) + Math.abs(y) <= 1); AREAS.uc = disc(1, () => 1); AREAS.bes = disc(2, (x, y) => Math.abs(x) + Math.abs(y) < 4); AREAS.alti = disc(3, (x, y) => x * x + y * y <= 10); AREAS.yedi = disc(3, () => 1); }
const PICK_MAX = 10;

/* Diğer ekipman: sonsuz seviye */
const GEAR = {
  bag: { n: 'Sırt çantası', d: 'Taşıma kapasitesini artırır.', cost: 40, g: 1.42, val: l => Math.round(40 * Math.pow(1.22, l) + l * 10), u: 'birim' },
  scan: { n: 'Tarayıcı', d: 'Tarama menzili. 3. seviyede gizli mağaraları, 5. seviyede keşifleri gösterir.', cost: 150, g: 1.75, val: l => 6 + l * 2, u: 'blok', max: 12 },
  coll: { n: 'Toplama ünitesi', d: 'Madenlerden fazladan parça çıkarma şansı.', cost: 220, g: 1.6, val: l => Math.round(l * 12), u: '%' },
  lamp: { n: 'Kask lambası', d: 'Yer altını daha geniş aydınlatır.', cost: 90, g: 1.9, val: l => 5 + l, u: 'blok', max: 8 }
};

/* Gezegen modülleri — kazmaya takılan kalıcı parçalar */
const MODS = {
  prizmaC: { n: 'Prizma modülü', w: 'kristal', b: 'crit', v: .03, d: 'Kritik şansı +%3', cost: 3e5 }, gunesK: { n: 'Güneş modülü', w: 'altin', b: 'sell', v: .06, d: 'Satış değeri +%6', cost: 1.5e6 },
  kriyo: { n: 'Kriyo modülü', w: 'buz', b: 'spd', v: .05, d: 'Kazı hızı +%5', cost: 5e6 }, runM: { n: 'Rün modülü', w: 'antik', b: 'luck', v: .12, d: 'Keşif şansı +%12', cost: 1.2e7 },
  fuzyon: { n: 'Füzyon modülü', w: 'ay', b: 'mach', v: .15, d: 'Makine gücü +%15', cost: 3e7 }, marsA: { n: 'Mars modülü', w: 'mars', b: 'bag', v: .15, d: 'Çanta kapasitesi +%15', cost: 8e7 },
  atesC: { n: 'Ateş modülü', w: 'lav', b: 'pow', v: .12, d: 'Kazı gücü +%12', cost: 2e8 }, xenoD: { n: 'Xeno modülü', w: 'bilinmeyen', b: 'ore', v: .15, d: 'Maden verimi +%15', cost: 8e8 }
};
const MOD_MAX = 10;

/* ===== Makineler ve robotlar ===== */
const MACH = {
  matkap: { n: 'Matkap', d: 'Bırakıldığı yerden dümdüz aşağı deler.', cost: 2200, mats: { celik: 3 }, pow: 14, rm: 0 },
  mini: { n: 'Mini kazı makinesi', d: 'Yana doğru tünel açar.', cost: 9000, mats: { celik: 8, elektronik: 4 }, pow: 34, rm: 0 },
  madenci: { n: 'Madenci robot', d: 'En yakın madeni bulur ve ona doğru kazar.', cost: 32000, mats: { celik: 10, elektronik: 8, gumusK: 3 }, pow: 60, rm: 1 },
  tasiyici: { n: 'Kaynak taşıma robotu', d: 'Makinelerin haznelerini ve çantanı depoya boşaltır.', cost: 26000, mats: { celik: 8, elektronik: 8, batarya: 1 }, pow: 0, rm: 1 },
  tarayici: { n: 'Maden tarama robotu', d: 'Çevreni sürekli tarar, maden ve keşifleri işaretler.', cost: 45000, mats: { elektronik: 12, cam: 8, gumusK: 4 }, pow: 0, rm: 1 },
  endustri: { n: 'Endüstriyel kazıcı', d: 'Üç blok genişliğinde kuyu açar.', cost: 180000, mats: { titanK: 6, celik: 20, batarya: 4 }, pow: 160, rm: 2 },
  tunel: { n: 'Tünel açma makinesi', d: 'Yatayda 3 blok yüksekliğinde tünel açar.', cost: 1.2e6, mats: { matkapU: 4, titanK: 12, batarya: 8 }, pow: 600, rm: 3 },
  lazer: { n: 'Lazer kazıcı', d: 'Aşağıya 6 blokluk lazer hattı yakar.', cost: 1.4e7, mats: { lens: 6, islemci: 4, antikM: 1 }, pow: 3000, rm: 4 }
};

/* ===== Üs yapıları ===== */
const BLD_MAX = 5, BLD_EXTRA = [null, ['celik', 4], ['titanK', 3], ['islemci', 2], ['plazma', 2]];
const BLDS = {
  depo: { n: 'Maden deposu', d: 'Kaynakları çantadan ayrı saklar. Üretim depodan da beslenir.', cost: 900, mats: { tugla: 4 }, fx: l => `Depo kapasitesi ${fmt(depoCap(l))}` },
  atolye: { n: 'Üretim atölyesi', d: 'Yeni üretim tariflerini açar.', cost: 1800, mats: { tugla: 4, demirK: 4 }, fx: l => `${l}. kademe tariflere kadar üretim` },
  isleme: { n: 'Cevher işleme tesisi', d: 'Seçtiğin ürünü depodaki cevherden kendiliğinden üretir.', cost: 7000, mats: { tugla: 8, celik: 5 }, fx: l => `${l} üretim hattı, ${(6 / (1 + l * .5)).toFixed(1)} sn/parti` },
  robot: { n: 'Robot merkezi', d: 'Robotları açar, makine yuvalarını artırır.', cost: 14000, mats: { celik: 8, elektronik: 6 }, fx: l => `${2 + l * 2} makine yuvası, makine seviye sınırı ${10 + l * 10}` },
  lab: { n: 'Araştırma laboratuvarı', d: 'Bilgi puanlarını kalıcı araştırmalara dönüştürür.', cost: 11000, mats: { cam: 8, elektronik: 4 }, fx: l => `Araştırma sınırı ${l * 4}. seviye` },
  nakliye: { n: 'Nakliye merkezi', d: 'Uzaktan satış kesintisini düşürür, katman asansörlerini açar.', cost: 9000, mats: { celik: 6, tugla: 8 }, fx: l => `Uzaktan satış kesintisi %${Math.max(0, 15 - l * 3)}${l >= 2 ? ', otomatik satış' : ''}` },
  ekipman: { n: 'Ekipman geliştirme merkezi', d: 'İleri kazmaları ve gezegen modüllerini açar.', cost: 60000, mats: { celik: 14, karbon: 4 }, fx: l => `Kazı gücü +%${l * 8}, ${['', '5–6', '7–8', '9–10', '10', '10'][l]}. kazma` },
  portal: { n: 'Portal odası', d: 'Portallara üsten girmeni ve koordinat çözmeni sağlar.', cost: 350000, mats: { portalB: 2, altinK: 4 }, fx: l => `${Math.min(8, l * 2)} gezegen koordinatı çözülebilir` },
  sirket: { n: 'Madencilik şirketi merkezi', d: 'Kendi şirketini kurmanı sağlar.', cost: 120000, mats: { altinK: 4, cam: 14 }, fx: l => `Şirket kadrosu sınırı ${l * 20}` }
};
const depoCap = l => l ? Math.round(200 * Math.pow(2.6, l - 1)) : 0;

/* ===== Araştırmalar ===== */
const RESEARCH = {
  guc: { n: 'Basınç mekaniği', b: 'pow', v: .06, d: 'Kazı gücü +%6', c: 6 }, hiz: { n: 'Denge çalışması', b: 'spd', v: .03, d: 'Kazı hızı +%3', c: 8 }, kritik: { n: 'Kırılma noktaları', b: 'crit', v: .01, d: 'Kritik şansı +%1', c: 10 },
  deger: { n: 'Saflaştırma', b: 'sell', v: .04, d: 'Satış değeri +%4', c: 9 }, sans: { n: 'Arkeoloji', b: 'luck', v: .08, d: 'Keşif şansı +%8', c: 7 }, canta: { n: 'Katlanır lifler', b: 'bag', v: .06, d: 'Çanta kapasitesi +%6', c: 6 },
  makine: { n: 'Otomasyon', b: 'mach', v: .08, d: 'Makine gücü +%8', c: 10 }, verim: { n: 'Damar haritalama', b: 'ore', v: .05, d: 'Maden verimi +%5', c: 12 }, uretim: { n: 'Atıksız üretim', b: 'craft', v: .03, d: 'Üretimde bedava ürün şansı +%3', c: 10 },
  bilgi: { n: 'Arşivcilik', b: 'rp', v: .08, d: 'Kazanılan bilgi +%8', c: 14 }, ticaret: { n: 'Diplomasi', b: 'deal', v: .05, d: 'Anlaşma ödülleri +%5', c: 10 }, isik: { n: 'Biyolüminesans', b: 'light', v: .05, d: 'Aydınlatma +%5', c: 5 }
};

/* ===== Keşifler ===== [set, ad, biçim, renk, min derinlik (-1: gezegene özel), açıklama] */
const SETS = {
  fosil: { n: 'Deniz fosilleri', b: 'luck', v: .1, d: 'Keşif şansı +%10' }, rex: { n: 'Tiran iskeleti', b: 'pow', v: .15, d: 'Kazı gücü +%15', sk: 1 }, boynuz: { n: 'Üç boynuzlu iskeleti', b: 'bag', v: .2, d: 'Çanta kapasitesi +%20', sk: 1 },
  para: { n: 'Antik paralar', b: 'sell', v: .12, d: 'Satış değeri +%12' }, kayip: { n: 'Kayıp medeniyet', b: 'ore', v: .12, d: 'Maden verimi +%12' }, yumurta: { n: 'Gizemli yumurtalar', b: 'luck', v: .15, d: 'Keşif şansı +%15' },
  yaratik: { n: 'Antik yaratıklar', b: 'spd', v: .08, d: 'Kazı hızı +%8' }, tekno: { n: 'Bilinmeyen teknoloji', b: 'mach', v: .2, d: 'Makine gücü +%20' }, uzayli: { n: 'Uzaylı kalıntıları', b: 'crit', v: .05, d: 'Kritik şansı +%5' },
  efsane: { n: 'Efsanevi eserler', b: 'pow', v: .25, d: 'Kazı gücü +%25' }, gezegen: { n: 'Gezegen hatıraları', b: 'sell', v: .2, d: 'Satış değeri +%20' }, mekan: { n: 'Gizli mekânlar', b: 'rp', v: .25, d: 'Bilgi kazancı +%25' }
};
const F = (set, n, sh, c, min, d, w) => ({ set, n, sh, c, min, d, w });
const FINDS = [
  F('fosil', 'Ammonit', 'ammonite', '#d9c09a', 5, 'Sarmal kabuklu eski bir denizci.'), F('fosil', 'Trilobit', 'trilobite', '#b59c7c', 5, 'Üç loblu, yarım milyar yaşında.'), F('fosil', 'Eğrelti izi', 'leaf', '#9aa06a', 5, 'Taşa basılmış bir orman.'), F('fosil', 'Dev köpek balığı dişi', 'tooth', '#e8dcc4', 30, 'Avuç içinden büyük.'), F('fosil', 'Kehribardaki arı', 'amber', '#ffb03c', 60, 'Uçuşun ortasında donmuş.'), F('fosil', 'Deniz zambağı', 'crinoid', '#cdb7a0', 60, 'Çiçek değil, hayvandı.'),
  F('rex', 'Tiran kafatası', 'skull', '#eadbbd', 120, 'Her dişi bir hançer.'), F('rex', 'Tiran omurgası', 'spine', '#e2d2b2', 120, 'On iki tonluk gövdenin direği.'), F('rex', 'Tiran kaburgaları', 'ribs', '#e6d6b6', 160, 'İçine çadır kurulur.'), F('rex', 'Tiran pençesi', 'claw', '#d9c6a2', 160, 'Küçük ama keskin.'), F('rex', 'Tiran kuyruğu', 'tail', '#dfceab', 200, 'Denge ustası.'),
  F('boynuz', 'Boynuzlu kafatası', 'horn', '#d8cdb8', 260, 'Üç boynuz, bir kalkan.'), F('boynuz', 'Yaka kemiği kalkanı', 'shieldb', '#d2c6ae', 260, 'Gösterişli bir yaka.'), F('boynuz', 'Bacak kemiği', 'bone', '#dcd0ba', 300, 'Sütun gibi.'), F('boynuz', 'Gaga', 'claw', '#c9bb9c', 300, 'Sert bitkiler için.'), F('boynuz', 'Boynuzlu kuyruğu', 'tail', '#d4c8b0', 340, 'Son eksik parça.'),
  F('para', 'Bakır akçe', 'coin', '#c9794a', 20, 'Kenarı kırpılmış.'), F('para', 'Gümüş dirhem', 'coin', '#d5dde3', 80, 'Yazısı hâlâ okunuyor.'), F('para', 'Altın sikke', 'coin', '#f2c64c', 300, 'Bir kralın profili.'), F('para', 'Delikli tunç para', 'ringcoin', '#b58a4a', 300, 'İpe dizilirmiş.'), F('para', 'Yeşim para', 'ringcoin', '#7fcfa0', 900, 'Ödeme değil, armağan.'), F('para', 'Güneş parası', 'coin', '#ffdf70', 2000, 'Karanlıkta ılık kalıyor.'),
  F('kayip', 'Yeşim maske', 'mask', '#6fc79a', 600, 'Gözleri seni izliyor, dostça.'), F('kayip', 'Boyalı testi', 'vase', '#c8744a', 600, 'İçinde hâlâ tohum var.'), F('kayip', 'Yıldız tableti', 'tablet', '#a8a08a', 1500, 'Gökyüzünün ters haritası.'), F('kayip', 'Taş bekçi', 'idol', '#8c9488', 3000, 'Küçük bir koruyucu.'), F('kayip', 'Altın kadeh', 'goblet', '#f0c552', 4000, 'Tapınak sofrasından.'), F('kayip', 'Şehrin anahtarı', 'key', '#e0b45a', 8000, 'Hangi kapı?'),
  F('yumurta', 'Benekli yumurta', 'egg', '#d9c8a0', 400, 'Hafifçe ılık.'), F('yumurta', 'Kristal yumurta', 'egg', '#b69cf5', 2000, 'İçinde ışık dönüyor.'), F('yumurta', 'Kor yumurta', 'egg', '#ff8a4a', 7000, 'Çıtırdıyor ama yakmıyor.'), F('yumurta', 'Gölge yumurta', 'egg', '#5a4a80', 12000, 'Gölgesi yok.'), F('yumurta', 'Yıldız yumurta', 'egg', '#8ff0ff', 22000, 'Üzerinde takımyıldızlar var.'),
  F('yaratik', 'Işıltılı salyangoz', 'snail', '#8fe0c0', -2, 'Geçtiği yolu aydınlatır.', 'mağara'), F('yaratik', 'Tüylü köstebek', 'mole', '#a88a70', -2, 'Kazma konusunda söyleyecekleri var.', 'mağara'), F('yaratik', 'Mağara semenderi', 'newt', '#ffb0a0', -2, 'Gözü yok ama gülümsüyor.', 'mağara'), F('yaratik', 'Kristal böceği', 'beetle', '#a6a0ff', -2, 'Kabuğu kesme taş gibi.', 'mağara'), F('yaratik', 'Kadim kaplumbağa', 'turtle', '#8ab070', -2, 'Sırtında küçük bir orman taşıyor.', 'mağara'),
  F('tekno', 'Dönen dişli', 'gear', '#c0a070', 1200, 'Durdurulamıyor.'), F('tekno', 'Sıcak küp', 'cube', '#7ad0c8', 4000, 'Altı yüzü, yedi köşesi var.'), F('tekno', 'Sessiz telsiz', 'radio', '#a0a8b0', 6000, 'Gelecekten yayın alıyor.'), F('tekno', 'Işık halkası', 'ring', '#8ae0ff', 10000, 'Havada asılı duruyor.'), F('tekno', 'Bellek küresi', 'orb', '#ffc0e8', 14000, 'Başkasının anıları.'), F('tekno', 'Yerçekimi pusulası', 'compass', '#e8d8a0', 18000, 'Hep aşağıyı gösterir.'),
  F('uzayli', 'Yabancı miğfer', 'helmet', '#9ac8b0', 9000, 'Üç göz için tasarlanmış.'), F('uzayli', 'Biyometal parça', 'shard', '#b0ff9a', 12000, 'Kendini onarıyor.'), F('uzayli', 'Yıldız haritası', 'orb', '#8aa0ff', 16000, 'Evimiz işaretlenmiş.'), F('uzayli', 'Gemi dümeni', 'wheel', '#c0c8d8', 21000, 'Altı elli bir kaptan için.'), F('uzayli', 'Uzaylı günlüğü', 'book', '#a880e0', 25000, 'İlk sayfa: "Burası huzurlu."'),
  F('efsane', 'Kazıcının yüzüğü', 'ring', '#ffd860', 3000, 'İlk madencinin yüzüğü.'), F('efsane', 'Derinlik tacı', 'crown', '#ffd24a', 8000, 'Yerin altındaki krallıktan.'), F('efsane', 'Dünya kılıcı', 'sword', '#b8e0f0', 13000, 'Hiç savaş görmemiş.'), F('efsane', 'Ejderha feneri', 'lantern', '#ff9a4a', 19000, 'Sönmeyen alev.'), F('efsane', 'Sonsuzluk saati', 'watch', '#f0e0b0', 28000, 'Hep şimdiyi gösterir.'), F('efsane', 'Evren tohumu', 'orb', '#ffffff', 51000, 'Eksen yeni bir evren çıkar.'),
  F('gezegen', 'Şarkı söyleyen prizma', 'shard', '#ffc0ff', -1, 'Kristal Dünyası hatırası.', 'kristal'), F('gezegen', 'Güneş kralının maskesi', 'mask', '#ffd04a', -1, 'Altın Dünyası hatırası.', 'altin'), F('gezegen', 'Donmuş çiçek', 'leaf', '#a0e8ff', -1, 'Buz Gezegeni hatırası.', 'buz'), F('gezegen', 'Kadim mühür', 'tablet', '#90c8a0', -1, 'Antik Dünya hatırası.', 'antik'), F('gezegen', 'Eski iniş plakası', 'plate', '#d8d8e0', -1, 'Ay hatırası. Kimden kaldığı belirsiz.', 'ay'), F('gezegen', 'Kızıl nehir çakılı', 'bone', '#e08860', -1, 'Mars hatırası.', 'mars'), F('gezegen', 'Uyuyan alev', 'lantern', '#ff6a2a', -1, 'Lav Gezegeni hatırası.', 'lav'), F('gezegen', 'İsimsiz pusula', 'compass', '#9affc8', -1, 'Bilinmeyen Gezegen hatırası.', 'bilinmeyen'),
  F('mekan', 'Kristal ormanı', 'rcrystal', '#b68cff', -3, 'Ağaç yerine kristal büyüyen mağara.', 'orman'), F('mekan', 'Yer altı tapınağı', 'rtemple', '#d8c890', -3, 'Sütunları hiç eğilmemiş.', 'tapinak'), F('mekan', 'Kayıp şehir', 'rcity', '#80d0c0', -3, 'Pencerelerinde hâlâ ışık var.', 'sehir'), F('mekan', 'Gizli araştırma odası', 'rlab', '#a0c0d0', -3, 'Son not: "Daha derine in."', 'labo'), F('mekan', 'Uzaylı enkazı', 'rufo', '#a0ffb0', -3, 'Yumuşak iniş yapmış.', 'enkaz'), F('mekan', 'Yer altı gölü', 'rlake', '#60b0e0', -3, 'Ayna gibi durgun.', 'gol')
];
FINDS.forEach((f, i) => { f.id = i; (SETS[f.set].items = SETS[f.set].items || []).push(i); });
const CREATURES = SETS.yaratik.items;

/* ===== Ana görev zinciri ===== [metin, ölçüt, hedef, para, bilgi, ipucu] */
const QUESTS = [
  ['İlk blokları kır', 'dug', 6, 25, 0, 'Toprağa dokun ya da parmağını basılı tut.'], ['10 metre derine in', 'depth', 10, 40, 0, 'Parmağını madencinin altında basılı tut.'], ['İlk satışını yap', 'sales', 1, 40, 0, 'Pazar menüsünden ya da Sat düğmesinden.'],
  ['Kazmanı geliştir', 'plv', 1, 50, 0, 'Geliştirmeler menüsü.'], ['8 bakır topla', 'res.bakir', 8, 90, 0, 'Turuncu parıltılı damarlar.'], ['30 metreye ulaş', 'depth', 30, 120, 0, ''], ['Sırt çantanı büyüt', 'gear.bag', 1, 100, 0, ''],
  ['Tarayıcıyı kullan', 'scans', 1, 80, 1, 'Sağdaki radar düğmesi.'], ['Kaya katmanına gir', 'depth', 50, 250, 2, ''], ['9 demir topla', 'res.demir', 9, 220, 0, 'Kaya katmanında pas rengi damarlar.'], ['Demir külçesi üret', 'craft.demirK', 3, 250, 1, 'Üs menüsü, Üretim sekmesi.'],
  ['Demir kazma üret', 'tier', 2, 400, 2, ''], ['Bir keşif yap', 'finds', 1, 350, 3, 'Altın çerçeveli, ışıldayan blokları ara.'], ['100 metreye ulaş', 'depth', 100, 600, 2, ''], ['Yer altı üssünü kur', 'base', 1, 800, 3, 'Üs menüsü. 20 metreden derinde kurulur.'], ['Maden deposu kur', 'b.depo', 1, 900, 2, 'Ateş tuğlası: kil ve taş.'],
  ['Kömür yataklarına in', 'depth', 150, 1200, 3, ''], ['Çelik üret', 'craft.celik', 5, 1200, 2, ''], ['Üretim atölyesi kur', 'b.atolye', 1, 1800, 3, ''], ['Çelik kazma üret', 'tier', 3, 2500, 4, ''], ['Bir matkap çalıştır', 'm.matkap', 1, 2500, 3, 'Geliştirmeler menüsü, Makineler sekmesi.'],
  ['Demir bölgesine in', 'depth', 300, 4000, 4, ''], ['Robot merkezi kur', 'b.robot', 1, 8000, 5, ''], ['Madenci robot çalıştır', 'm.madenci', 1, 12000, 5, ''], ['Laboratuvar kur', 'b.lab', 1, 10000, 8, ''], ['Bir araştırma tamamla', 'research', 1, 12000, 5, ''],
  ['Yer altı mağaralarına ulaş', 'depth', 600, 20000, 6, ''], ['3 gizli mekân bul', 'rooms', 3, 25000, 8, 'Tarama sonrası beliren oku izle.'], ['Altın damarlarına ulaş', 'depth', 1000, 45000, 8, ''], ['Titanyum kazma üret', 'tier', 4, 60000, 10, ''], ['Portal bileşeni üret', 'craft.portalB', 1, 60000, 8, ''],
  ['İlk portalı etkinleştir', 'worlds', 1, 120000, 15, '1.250 metre civarında bir portal uyuyor.'], ['Şirketini kur', 'b.sirket', 1, 200000, 10, ''], ['Kristal mağaralarına ulaş', 'depth', 2000, 250000, 12, ''], ['Elmas kazma üret', 'tier', 5, 500000, 15, ''], ['Bir iskeleti tamamla', 'skel', 1, 600000, 25, ''],
  ['Antik kalıntılara ulaş', 'depth', 4000, 1.2e6, 20, ''], ['Elektrikli kazma üret', 'tier', 6, 2.5e6, 20, ''], ['3 gezegen aç', 'worlds', 3, 4e6, 30, ''], ['Volkanik bölgeye ulaş', 'depth', 7000, 8e6, 30, ''], ['Lazer kazma üret', 'tier', 7, 1.6e7, 35, ''],
  ['Kayıp medeniyetlere ulaş', 'depth', 10000, 4e7, 40, ''], ['Şirketi 10. seviyeye çıkar', 'colv', 10, 6e7, 40, ''], ['Plazma kazma üret', 'tier', 8, 1.2e8, 50, ''], ['Gizemli minerallere ulaş', 'depth', 20000, 3e8, 60, ''], ['Kuantum kazması üret', 'tier', 9, 8e8, 70, ''], ['8 gezegenin hepsini aç', 'worlds', 8, 2e9, 80, ''],
  ['Kozmik kazma üret', 'tier', 10, 5e9, 100, ''], ['Bilinmeyen derinliklere ulaş', 'depth', 50000, 1.5e10, 150, ''], ['Sonsuzluk motoru üret', 'craft.sonsuzM', 1, 3e10, 200, '']
].map(q => ({ t: q[0], k: q[1], n: q[2], m: q[3], rp: q[4], h: q[5] }));

/* ===== Başarımlar ===== */
const ACH = [];
{ const A = (k, list) => list.forEach(([n, g, d]) => ACH.push({ id: k + g, k, n, g, d }));
  A('dug', [['İlk darbe', 1, '1 blok kır'], ['Çukur kazan', 100, '100 blok kır'], ['Nasırlı eller', 1000, '1.000 blok kır'], ['Yer sarsan', 10000, '10.000 blok kır'], ['Dağ yiyen', 100000, '100.000 blok kır'], ['Gezegen oyan', 1e6, '1 milyon blok kır']]);
  A('depth', [['Yüzeyin altı', 20, '20 metreye in'], ['Kaya gibi', 50, 'Kaya katmanına ulaş'], ['Kara elmas', 150, 'Kömür yataklarına ulaş'], ['Demir irade', 300, 'Demir bölgesine ulaş'], ['Yankı', 600, 'Yer altı mağaralarına ulaş'], ['Altına hücum', 1000, 'Altın damarlarına ulaş'], ['Işık oyunları', 2000, 'Kristal mağaralarına ulaş'], ['Tarihin dibi', 4000, 'Antik kalıntılara ulaş'], ['Ateşle dans', 7000, 'Volkanik bölgeye ulaş'], ['Unutulanlar', 10000, 'Kayıp medeniyetlere ulaş'], ['Tanımsız', 20000, 'Gizemli minerallere ulaş'], ['Haritanın dışı', 50000, 'Bilinmeyen derinliklere ulaş'], ['Dipsiz', 100000, '100.000 metreye ulaş']]);
  A('earned', [['İlk harçlık', 100, 'Toplam 100 ₺ kazan'], ['Cep dolgun', 1e4, 'Toplam 10 bin ₺ kazan'], ['Milyoner madenci', 1e6, 'Toplam 1 milyon ₺ kazan'], ['Milyarder', 1e9, 'Toplam 1 milyar ₺ kazan'], ['Trilyon kulübü', 1e12, 'Toplam 1 trilyon ₺ kazan']]);
  A('tier', [['Demir çağı', 2, 'Demir kazma üret'], ['Çelik çağı', 3, 'Çelik kazma üret'], ['Uzay metali', 4, 'Titanyum kazma üret'], ['Kırılmaz', 5, 'Elmas kazma üret'], ['Yüksek gerilim', 6, 'Elektrikli kazma üret'], ['Işın ustası', 7, 'Lazer kazma üret'], ['Dördüncü hâl', 8, 'Plazma kazma üret'], ['Hem var hem yok', 9, 'Kuantum kazması üret'], ['Evrenin madencisi', 10, 'Kozmik kazma üret']]);
  A('finds', [['Meraklı', 1, '1 keşif yap'], ['Koleksiyoner', 10, '10 farklı keşif yap'], ['Müze müdürü', 25, '25 farklı keşif yap'], ['Dünya mirası', 45, '45 farklı keşif yap'], ['Her şeyin izi', FINDS.length, 'Bütün keşifleri tamamla']]);
  A('sets', [['Tamamlayıcı', 1, '1 koleksiyonu tamamla'], ['Küratör', 5, '5 koleksiyonu tamamla'], ['Büyük sergi', 12, 'Bütün koleksiyonları tamamla']]);
  A('types', [['Çeşit çeşit', 10, '10 farklı kaynak topla'], ['Mineralog', 25, '25 farklı kaynak topla'], ['Periyodik tablo', 40, '40 farklı kaynak topla']]);
  A('worlds', [['Eşikten geç', 1, '1 gezegen aç'], ['Gezgin', 4, '4 gezegen aç'], ['Galaksiler arası', 8, '8 gezegen aç']]);
  A('mach', [['Otomasyon', 1, '1 makine çalıştır'], ['Küçük filo', 5, '5 makine çalıştır'], ['Robot ordusu', 10, '10 makine çalıştır']]);
  A('blds', [['Temel atma', 1, '1 yapı kur'], ['Yer altı mahallesi', 5, '5 yapı kur'], ['Tam teşekküllü', 9, 'Bütün yapıları kur']]);
  A('crafts', [['Çırak', 10, '10 ürün üret'], ['Usta', 250, '250 ürün üret'], ['Sanayici', 5000, '5.000 ürün üret']]);
  A('colv', [['Girişimci', 1, 'Şirketini kur'], ['Holding', 10, 'Şirketi 10. seviyeye çıkar'], ['İmparatorluk', 30, 'Şirketi 30. seviyeye çıkar']]);
  A('deals', [['İlk imza', 1, '1 anlaşma tamamla'], ['Güvenilir ortak', 25, '25 anlaşma tamamla']]);
  A('rooms', [['Kapı aralandı', 1, '1 gizli mekân bul'], ['Yer altı rehberi', 25, '25 gizli mekân bul']]);
  A('chests', [['Hazine avcısı', 5, '5 sandık aç'], ['Korsan rüyası', 100, '100 sandık aç']]);
  A('crits', [['Tam isabet', 50, '50 kritik vuruş'], ['Kusursuz açı', 5000, '5.000 kritik vuruş']]);
  A('research', [['Bilim insanı', 5, '5 araştırma tamamla'], ['Deha', 50, '50 araştırma tamamla']]);
}

const PLAYER_TITLES = ['Acemi kazıcı', 'Küçük madenci', 'Bölge madencisi', 'Maden ustası', 'Ulusal madenci', 'Kıta madencisi', 'Dünya devi', 'Gezegen baronu', 'Yıldız sistemi lordu', 'Galaksiler arası imparator'];
const RIVALS = ['Kuzey Damarı', 'Derinkuyu Ortaklığı', 'Bozkır Maden', 'Kızılırmak Cevher', 'Mavi Galeri', 'Obruk Holding', 'Karst ve Oğulları', 'Tuz Gölü Madencilik', 'Anka Kazı', 'Gece Vardiyası', 'Demirkapı', 'Yedi Kuyu', 'Safir Birliği', 'Magma Enerji', 'Orion Cevher', 'Kuyruklu Yıldız Lojistik', 'Ay Karanlığı', 'Kızıl Gezegen Ortaklığı', 'Nebula Holding', 'Andromeda Birleşik'];

const fmt = n => {
  if (!isFinite(n)) return '∞'; n = Math.floor(n + 1e-9); if (n < 0) return '-' + fmt(-n);
  if (n < 10000) return n.toString().replace(/\B(?=(\d{3})+$)/g, '.');
  const u = ['', ' bin', ' Mn', ' Mr', ' Tr', ' Kt', ' Kn', ' Sk', ' Sp', ' Ok', ' No', ' De']; let i = 0; while (n >= 999.5 && i < u.length - 1) { n /= 1000; i++; }
  return (n < 10 ? n.toFixed(2) : n < 100 ? n.toFixed(1) : n.toFixed(0)).replace('.', ',') + u[i];
};
const money = n => fmt(n) + ' ₺';
const mt = n => Math.floor(n).toString().replace(/\B(?=(\d{3})+$)/g, '.') + ' m';
