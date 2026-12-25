// Allt ljud i spelet gjort i kod: 20 effekter och 19 musikslingor (studion och en per genre). Inga inspelningar, inga AI-ljud.
// Varje ljud ritas en gång i en OfflineAudioContext (webbläsarens egen ljudtråd, så spelet hackar inte) och sparas som buffert.
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
let brusB = null; const brus = (C) => { if (brusB?.sampleRate === C.sampleRate) return brusB; const b = C.createBuffer(1, C.sampleRate, C.sampleRate), d = b.getChannelData(0); let s = 12345; for (let i = 0; i < d.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; d[i] = s / 0x3fffffff - 1; } return (brusB = b); };
// ---------- byggstenarna ----------
function ton(C, ut, t, f, l, v, o = {}) {   // o: typ, an (anslag), kvar (nivå som hålls), till (glider till), lp (filter), vib
  const s = C.createOscillator(), g = C.createGain(); s.type = o.typ || 'sine'; s.frequency.setValueAtTime(f, t); if (o.till) s.frequency.exponentialRampToValueAtTime(o.till, t + (o.glid || l)); if (o.stam) s.detune.value = o.stam;
  if (o.vib) { const w = C.createOscillator(), wg = C.createGain(); w.frequency.value = 5.4; wg.gain.setValueAtTime(0, t); wg.gain.linearRampToValueAtTime(f * o.vib, t + Math.min(0.3, l)); w.connect(wg); wg.connect(s.frequency); w.start(t); w.stop(t + l + 0.1); }
  const an = o.an ?? 0.004; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + an);
  if (o.kvar) { g.gain.linearRampToValueAtTime(v * o.kvar, t + Math.max(an + 0.02, l * 0.5)); g.gain.setValueAtTime(v * o.kvar, t + Math.max(an + 0.03, l)); g.gain.linearRampToValueAtTime(0, t + Math.max(an + 0.03, l) + 0.07); } else g.gain.exponentialRampToValueAtTime(0.0008, t + l);
  if (o.lp) { const q = C.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = o.lp; q.Q.value = 0.6; s.connect(q); q.connect(g); } else s.connect(g); g.connect(ut); s.start(t); s.stop(t + l + 0.15);
}
function sus(C, ut, t, l, v, f, o = {}) { const s = C.createBufferSource(), q = C.createBiquadFilter(), g = C.createGain(); s.buffer = brus(C); s.loop = true; q.type = o.typ || 'bandpass'; q.Q.value = o.q ?? 0.8; q.frequency.setValueAtTime(f, t); if (o.till) q.frequency.exponentialRampToValueAtTime(o.till, t + l); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + (o.an ?? 0.002)); g.gain.exponentialRampToValueAtTime(0.0008, t + l); s.connect(q); q.connect(g); g.connect(ut); s.start(t, (t * 0.37 + f * 0.001) % 0.9); s.stop(t + l + 0.02); }
const INS = {
  piano: (C, u, t, n, l, v) => { const L = Math.max(0.35, l * 1.3); ton(C, u, t, hz(n), L, v, { typ: 'triangle' }); ton(C, u, t, hz(n) * 2, L * 0.6, v * 0.35); ton(C, u, t, hz(n) * 4, L * 0.25, v * 0.12); },
  klocka: (C, u, t, n, l, v) => { ton(C, u, t, hz(n), l + 0.7, v); ton(C, u, t, hz(n) * 2.76, 0.35, v * 0.28); ton(C, u, t, hz(n) * 5.4, 0.12, v * 0.12); },
  flojt: (C, u, t, n, l, v) => { ton(C, u, t, hz(n), l * 0.9, v, { typ: 'triangle', an: 0.035, kvar: 0.8, vib: 0.006 }); sus(C, u, t, Math.min(0.12, l), v * 0.18, hz(n) * 2); },
  strak: (C, u, t, n, l, v) => { for (const d of [-7, 6]) ton(C, u, t, hz(n), l * 0.96, v * 0.42, { typ: 'sawtooth', an: Math.min(0.09, l * 0.3), kvar: 0.85, lp: 1700, stam: d, vib: 0.004 }); },
  horn: (C, u, t, n, l, v) => { ton(C, u, t, hz(n), l * 0.86, v * 0.55, { typ: 'sawtooth', an: 0.03, kvar: 0.75, lp: 1250 }); ton(C, u, t, hz(n), l * 0.86, v * 0.45, { an: 0.03, kvar: 0.8 }); },
  gitarr: (C, u, t, n, l, v) => { ton(C, u, t, hz(n), 0.55, v * 0.6, { typ: 'sawtooth', lp: 2200 }); ton(C, u, t, hz(n), 0.9, v * 0.6, { typ: 'triangle' }); },
  synt: (C, u, t, n, l, v) => { for (const d of [-9, 8]) ton(C, u, t, hz(n), l * 0.9, v * 0.32, { typ: 'square', an: 0.01, kvar: 0.6, lp: 2100, stam: d }); },
  dragspel: (C, u, t, n, l, v) => { for (const [d, o] of [[-6, 1], [7, 1], [0, 2]]) ton(C, u, t, hz(n) * o, l * 0.9, v * (o > 1 ? 0.12 : 0.3), { typ: 'square', an: 0.04, kvar: 0.85, lp: 1900, stam: d }); },
  orgel: (C, u, t, n, l, v) => { for (const [o, w] of [[1, 0.6], [2, 0.3], [3, 0.18], [0.5, 0.3]]) ton(C, u, t, hz(n) * o, l * 0.95, v * w, { an: 0.02, kvar: 0.9 }); },
};
const kagge = (C, u, t, v) => ton(C, u, t, 130, 0.22, v, { till: 44, glid: 0.1 }), virvel = (C, u, t, v) => { sus(C, u, t, 0.16, v, 2100, { q: 0.5 }); ton(C, u, t, 190, 0.09, v * 0.5, { till: 130 }); }, hatt = (C, u, t, v) => sus(C, u, t, 0.05, v, 8200, { typ: 'highpass' }), knapp = (C, u, t, v) => sus(C, u, t, 0.03, v, 2600, { q: 5 }), hov = (C, u, t, v) => { ton(C, u, t, 900, 0.05, v, { till: 620 }); sus(C, u, t, 0.03, v * 0.4, 1500, { q: 3 }); }, tamb = (C, u, t, v) => sus(C, u, t, 0.11, v, 6800, { q: 2.5 });

// ---------- musiken: melodin skrivs i åttondelar (tonens nummer i skalan, a = ettan i oktaven över, b = tvåan …, - = håll, . = paus) ----------
const SKALA = { dur: [0, 2, 4, 5, 7, 9, 11], moll: [0, 2, 3, 5, 7, 8, 10], harm: [0, 2, 3, 5, 7, 8, 11], dor: [0, 2, 3, 5, 7, 9, 10], mix: [0, 2, 4, 5, 7, 9, 10], lyd: [0, 2, 4, 6, 7, 9, 11] };
const T = {
  studio: { bpm: 108, rot: 65, sk: 'dur', ack: '1 6 2 5 1 6 4 5', mel: '3.5.5-6. 3.1.1-3. 4.6.6-4. 5---7.5. a.6.5-3. a.6.3-1. 4.3.1-4. 2-5-----', ins: 'piano', bas: 'gang', komp: 'off', tr: 'visp', sving: 0.14 },
  'tema-komedi': { bpm: 132, rot: 67, sk: 'dur', ack: '1 1 4 5 1 6 2 5', mel: '1.3.5.3. 1.3.5-.. 4.6.a.6. 5.4.2-.. 1.3.5.3. 6.5.6-a. 4.3.2.4. 5.7.a-..', ins: 'klocka', bas: 'tva', komp: 'off', tr: 'polka' },
  'tema-aventyr': { bpm: 118, rot: 62, sk: 'mix', ack: '1 7 4 1 1 7 4 5', mel: '1--15-5- 4--32-1- 4--4a-6- 5------- 1--15-5- b-a-7-5- 6--54-2- 5-----..', ins: 'horn', bas: 'puls', komp: 'lang', tr: 'marsch' },
  'tema-rymd': { bpm: 88, rot: 64, sk: 'lyd', ack: '1 2 1 6 4 2 6 1', mel: '5---a--- b-a-6--- 5---3--- 6------- a---6--- b--a6--- a---6--- 5-----..', ins: 'synt', bas: 'lang', komp: 'arp', tr: 'gles' },
  'tema-kostym': { bpm: 138, rot: 67, sk: 'dur', takt: 6, ack: '1 5 1 4 1 6 2 5', mel: '5-3-1- 2--345 3-5-a- 6----- 5-3-1- 6--543 4-2-7- 5-----', ins: 'strak', bas: 'vals', komp: 'vals', tr: '' },
  'tema-rysare': { bpm: 92, rot: 57, sk: 'harm', ack: '1 1 4 5 1 6 4 5', mel: 'a...5.6. 5--.3... 4...6.5. 7-----.. a...5.6. c--.a... b.a.7.6. 5-----..', ins: 'orgel', bas: 'smyg', komp: 'arp', tr: 'tick' },
  'tema-sport': { bpm: 126, rot: 58, sk: 'dur', ack: '1 4 1 5 1 4 5 1', mel: '1.1.3.5- a--6a--- 1.1.3.5- 7--65--- 5.5.3.5- a--6a--- 7.7.5.7- a-----..', ins: 'horn', bas: 'puls', komp: 'off', tr: 'rock' },
  'tema-deckare': { bpm: 96, rot: 60, sk: 'dor', ack: '1 1 4 4 1 6 2 5', mel: '..5-6-7- a---..5- ..4-6-a- b---.... ..5-6-7- c-b-a-6- ..2-4-6- 5-----..', ins: 'piano', bas: 'gang', komp: 'gles', tr: 'visp', sving: 0.2 },
  'tema-sjo': { bpm: 150, rot: 62, sk: 'dor', takt: 6, ack: '1 1 7 7 1 4 5 1', mel: '1-13-2 5-53-1 7-74-2 4----- 1-13-5 6-64-1 5-75-2 1-----', ins: 'dragspel', bas: 'vals', komp: 'vals', tr: 'stamp' },
  'tema-western': { bpm: 112, rot: 64, sk: 'moll', ack: '1 1 7 1 1 4 5 1', mel: '1.15---- 5.53---- 7.74---- 1------- a.a5---- 6.64---- 5.57---- 1-----..', ins: 'gitarr', bas: 'tva', komp: 'off', tr: 'hov' },
  'tema-musikal': { bpm: 140, rot: 65, sk: 'dur', ack: '1 6 2 5 3 6 2 5', mel: '5-.5a-.a a-6-3--. 4-.46-.6 7-6-5--. 7-.75-.5 a-6-3--. 4.5.6.4. 7-----..', ins: 'piano', bas: 'gang', komp: 'off', tr: 'rock', sving: 0.12 },
  'tema-saga': { bpm: 100, rot: 62, sk: 'dur', takt: 6, ack: '1 3 4 1 4 1 2 5', mel: '3-45-- 7-5--- 6-a-6- 5----- a-ba-6 5-31-- 2-34-6 5-----', ins: 'flojt', bas: 'lang', komp: 'arp', tr: '' },
  'tema-undervatten': { bpm: 92, rot: 65, sk: 'lyd', takt: 6, ack: '1 2 1 6 4 2 5 1', mel: '5--3-5 6--4-- 5-a--- 7----- 6-a-b- a--6-- 5-4-2- 1-----', ins: 'klocka', bas: 'lang', komp: 'arp', tr: '' },
  'tema-mat': { bpm: 124, rot: 60, sk: 'dur', takt: 6, ack: '1 1 5 1 4 1 5 1', mel: '5-35-3 1-3-5- 4-24-2 3----- 6-a-6- 5-3-1- 2-4-7- 1-----', ins: 'dragspel', bas: 'vals', komp: 'vals', tr: 'stamp' },
  'tema-cirkus': { bpm: 146, rot: 62, sk: 'dur', ack: '1 1 5 5 1 4 5 1', mel: '5.6.5.6. 5-3.1.3. 4.5.4.5. 4-2.7-.. 5.6.5.6. a-b.a.6. 5.4.3.2. 1-5.1-..', ins: 'orgel', bas: 'tva', komp: 'off', tr: 'polka' },
  'tema-dino': { bpm: 104, rot: 55, sk: 'dor', ack: '1 1 4 1 7 4 5 1', mel: '1---1.3. 4--31--- 4---4.6. 5------- 7---7.6. 4--64--- 5.4.3.2. 1-----..', ins: 'horn', bas: 'puls', komp: 'lang', tr: 'stamp' },
  'tema-agent': { bpm: 116, rot: 57, sk: 'harm', ack: '1 1 4 1 6 4 5 1', mel: '1..15.4. 3--.1... 4..46.5. 3--.1... 6..6a.7. 6--.4... 5.4.2.7. 1-----..', ins: 'gitarr', bas: 'gang', komp: 'gles', tr: 'visp' },
  'tema-robot': { bpm: 130, rot: 60, sk: 'mix', ack: '1 7 4 1 1 7 5 1', mel: '1.1.5.5. 4.4.2--. 6.6.4.4. 5-3-1--. 1.1.5.5. 7.7.b--. a.7.5.4. 1-1.1-..', ins: 'synt', bas: 'puls', komp: 'off', tr: 'rock' },
  'tema-hjalte': { bpm: 128, rot: 60, sk: 'mix', ack: '1 1 7 4 1 6 7 1', mel: '1---5--- a--.a.b. c-b-7--- 6---4--- 1---5--- c--.c.b. b-a-7-b- a-----..', ins: 'horn', bas: 'puls', komp: 'lang', tr: 'marsch' },
};
const nr = (c) => (c >= 'a' ? c.charCodeAt(0) - 90 : +c - 1);
function spelaTakt(C, u, X, varv, b) {
  const S = SKALA[X.sk], N = X.takt || 8, e = 60 / X.bpm / 2, ack = X.ack.split(' ').map((x) => +x - 1), mel = X.mel.split(/ +/), n = (d, o = 0) => X.rot + S[((d % 7) + 7) % 7] + 12 * (Math.floor(d / 7) + o);
    const t = (i) => (i + (X.sving && i & 1 ? X.sving * 2 : 0)) * e, a = ack[b], m = mel[b], tyst = b === 7;
    // melodin; andra varvet får en stämma en ters under
    for (let i = 0; i < N; i++) if (/[\da-z]/.test(m[i] || '.')) { let l = 1; while (m[i + l] === '-') l++; const d = nr(m[i]); INS[X.ins](C, u, t(i), n(d), l * e, 0.3); if (varv) INS[X.ins === 'klocka' ? 'flojt' : X.ins === 'synt' ? 'klocka' : X.ins](C, u, t(i), n(d - 2), l * e, 0.13); }
    // basen
    const bas = (i, d, l = 1.6) => { ton(C, u, t(i), hz(n(d, -2)), l * e, 0.17, { typ: 'triangle', kvar: 0.5, an: 0.008 }); ton(C, u, t(i), hz(n(d, -2)) * 2, l * e * 0.6, 0.1); };
    ({ gang: () => [0, 2, 4, 5].forEach((d, k) => bas(k * 2, a + (k === 3 && b & 1 ? 6 : d))), tva: () => { bas(0, a); bas(4, a + 4 - (a > 3 ? 7 : 0)); }, puls: () => { for (let i = 0; i < 8; i++) if (i !== 5 || varv) bas(i, a, 0.8); }, lang: () => bas(0, a, N * 0.95), vals: () => bas(0, b & 1 ? a + 4 - (a > 3 ? 7 : 0) : a), smyg: () => { bas(0, a, 0.7); bas(3, a + 2, 0.7); bas(6, a + 4, 0.7); } })[X.bas]();
    // kompet: treklangen i samma läge
    const tre = [0, 2, 4].map((q) => { let x = n(a + q, -1); while (x < X.rot - 7) x += 12; while (x > X.rot + 5) x -= 12; return x; }), slag = (i, l, v) => tre.forEach((x) => INS[X.ins === 'gitarr' ? 'gitarr' : 'piano'](C, u, t(i), x, l * e, v));
    ({ off: () => { for (let i = 2; i < 8; i += 4) slag(i, 0.7, 0.085); if (varv) slag(7, 0.5, 0.05); }, lang: () => tre.forEach((x) => INS.strak(C, u, t(0), x, N * e, 0.11)), arp: () => { for (let i = 0; i < N; i++) INS[X.sk === 'harm' ? 'piano' : 'klocka'](C, u, t(i), tre[[0, 1, 2, 1][i % 4]] + (X.sk === 'harm' ? 0 : 12), e, 0.075); }, vals: () => { slag(2, 0.8, 0.075); slag(4, 0.8, 0.06); }, gles: () => { slag(3, 1.4, 0.07); if (b & 1) slag(6, 0.6, 0.055); } })[X.komp]();
    // trummorna
    ({ '': () => 0, visp: () => { for (let i = 0; i < 8; i += 2) hatt(C, u, t(i), 0.05); for (const i of [2, 6]) sus(C, u, t(i), 0.18, 0.06, 4200, { an: 0.03 }); if (varv) kagge(C, u, t(0), 0.25); }, polka: () => { kagge(C, u, t(0), 0.3); kagge(C, u, t(4), 0.26); knapp(C, u, t(2), 0.25); knapp(C, u, t(6), 0.25); if (tyst) for (const i of [6, 7]) virvel(C, u, t(i), 0.12); }, marsch: () => { kagge(C, u, t(0), 0.36); kagge(C, u, t(4), 0.3); for (const i of [2, 6, 7]) virvel(C, u, t(i), i === 7 ? 0.07 : 0.13); if (tyst) for (const i of [3, 4, 5]) virvel(C, u, t(i), 0.09); },
      gles: () => { kagge(C, u, t(0), 0.28); if (varv) { hatt(C, u, t(3), 0.04); hatt(C, u, t(6), 0.04); } }, tick: () => { for (let i = 0; i < 8; i += 2) knapp(C, u, t(i), i & 2 ? 0.1 : 0.16); if (varv) kagge(C, u, t(0), 0.26); }, rock: () => { for (const i of [0, 4]) kagge(C, u, t(i), 0.36); if (varv) kagge(C, u, t(5), 0.2); for (const i of [2, 6]) virvel(C, u, t(i), 0.15); for (let i = 0; i < 8; i++) hatt(C, u, t(i), i & 1 ? 0.03 : 0.05); }, stamp: () => { kagge(C, u, t(0), 0.36); tamb(C, u, t(2), 0.07); tamb(C, u, t(4), 0.07); }, hov: () => { for (const i of [0, 3, 4, 7]) hov(C, u, t(i), i % 4 ? 0.07 : 0.13); kagge(C, u, t(0), 0.2); } })[X.tr]();
}

// ---------- effekterna: [sekunder, styrka, ritaren] ----------
const skak = (C, u, t, f, v = 0.3) => INS.klocka(C, u, t, f, 0.1, v);
const SFX = {
  klick: [0.09, 0.4, (C, u) => { ton(C, u, 0, 760, 0.05, 0.5, { till: 520 }); knapp(C, u, 0, 0.3); }],
  oppna: [0.22, 0.4, (C, u) => { sus(C, u, 0, 0.18, 0.4, 700, { till: 2600, an: 0.05 }); ton(C, u, 0.02, 392, 0.12, 0.3, { typ: 'triangle', till: 587 }); }],
  stang: [0.2, 0.35, (C, u) => { sus(C, u, 0, 0.14, 0.4, 2400, { till: 600, an: 0.02 }); ton(C, u, 0, 523, 0.12, 0.25, { typ: 'triangle', till: 349 }); }],
  oj: [0.5, 0.5, (C, u) => { INS.horn(C, u, 0, 58, 0.16, 0.5); INS.horn(C, u, 0.18, 54, 0.26, 0.5); }],
  klapp: [0.4, 0.8, (C, u) => { sus(C, u, 0, 0.05, 1, 1900, { q: 0.4 }); sus(C, u, 0.005, 0.22, 0.35, 900, { q: 0.7 }); ton(C, u, 0, 330, 0.08, 0.7, { typ: 'triangle', till: 180 }); }],
  kamera: [0.7, 0.4, (C, u) => { for (let i = 0; i < 9; i++) { sus(C, u, i * 0.07, 0.03, 0.5, 3200, { q: 2 }); ton(C, u, i * 0.07, 110, 0.05, 0.3); } }],
  perfekt: [1, 0.6, (C, u) => { [76, 79, 83, 88].forEach((n, i) => skak(C, u, i * 0.06, n)); }],
  stjarna: [0.8, 0.5, (C, u) => { skak(C, u, 0, 84); skak(C, u, 0.09, 91); }],
  mynt: [0.45, 0.42, (C, u) => { skak(C, u, 0, 88, 0.4); skak(C, u, 0.06, 93, 0.45); }],
  stoft: [1, 0.45, (C, u) => { [96, 91, 94, 99, 103].forEach((n, i) => skak(C, u, i * 0.055, n, 0.22)); sus(C, u, 0, 0.5, 0.06, 7000, { an: 0.1 }); }],
  kop: [0.6, 0.55, (C, u) => { sus(C, u, 0, 0.05, 0.6, 2600); skak(C, u, 0.05, 79); skak(C, u, 0.12, 84, 0.4); sus(C, u, 0.06, 0.12, 0.2, 5200, { q: 4 }); }],
  biljett: [0.25, 0.45, (C, u) => { for (let i = 0; i < 5; i++) sus(C, u, i * 0.028, 0.03, 0.6, 2300 + i * 350, { q: 1.4 }); }],
  bygg: [0.55, 0.6, (C, u) => { for (const [t, f] of [[0, 230], [0.16, 260], [0.32, 300]]) { ton(C, u, t, f, 0.09, 0.6, { typ: 'triangle', till: f * 0.6 }); sus(C, u, t, 0.05, 0.5, 1300, { q: 1.2 }); } }],
  gava: [1.1, 0.6, (C, u) => { sus(C, u, 0, 0.16, 0.25, 2400, { an: 0.04 }); [72, 76, 79, 84].forEach((n, i) => skak(C, u, 0.1 + i * 0.08, n)); }],
  hopp: [0.6, 0.5, (C, u) => { for (let i = 0; i < 9; i++) ton(C, u, i * 0.045, 420 + i * 95, 0.05, 0.35, { typ: 'square', lp: 2600 }); sus(C, u, 0, 0.45, 0.25, 900, { till: 4200, an: 0.1 }); }],
  ridaa: [1.1, 0.45, (C, u) => { sus(C, u, 0, 0.95, 0.7, 500, { till: 1500, an: 0.25, q: 0.5 }); for (let i = 0; i < 6; i++) sus(C, u, 0.1 + i * 0.12, 0.04, 0.16, 3600, { q: 5 }); }],
  skall: [0.42, 0.6, (C, u) => { for (const t of [0, 0.19]) { ton(C, u, t, 330, 0.13, 0.7, { typ: 'sawtooth', till: 190, lp: 1300, an: 0.012 }); ton(C, u, t, 640, 0.07, 0.3, { typ: 'triangle', till: 380 }); sus(C, u, t, 0.09, 0.4, 1000, { q: 0.9 }); } }],
  motor: [0.9, 0.5, (C, u) => { for (let i = 0; i < 16; i++) ton(C, u, i * 0.05, 70 + i * 3, 0.07, 0.5, { typ: 'sawtooth', lp: 480 }); sus(C, u, 0, 0.8, 0.2, 300, { q: 0.5, an: 0.1 }); }],
  jubel: [1.8, 0.55, (C, u) => { for (let i = 0; i < 46; i++) { const t = 0.03 + ((i * 0.6180) % 1) * 1.25; sus(C, u, t, 0.035, 0.3 * (1 - t / 1.7), 1300 + (i * 733) % 1500, { q: 1.1 }); } sus(C, u, 0, 1.5, 0.22, 1150, { an: 0.3, q: 0.6 }); for (const [t, n] of [[0.05, 81], [0.3, 86], [0.55, 83]]) ton(C, u, t, hz(n), 0.3, 0.07, { till: hz(n + 5), an: 0.06 }); }],
  fanfar: [2.2, 0.65, (C, u) => { for (const [t, n, l] of [[0, 67, 0.12], [0.14, 67, 0.12], [0.28, 72, 0.2], [0.5, 71, 0.12], [0.64, 74, 0.12], [0.78, 79, 0.9]]) { INS.horn(C, u, t, n, l, 0.4); INS.horn(C, u, t, n - 5, l, 0.2); } for (const n of [60, 64, 67, 72]) INS.piano(C, u, 0.78, n, 0.9, 0.13); for (const t of [0, 0.28, 0.78]) kagge(C, u, t, 0.5); for (const t of [0.5, 0.57, 0.64, 0.71]) virvel(C, u, t, 0.16); tamb(C, u, 0.78, 0.3); }],
};
const OFF = () => window.OfflineAudioContext || window.webkitOfflineAudioContext;
const rendera = (C) => new Promise((ok, fel) => { C.oncomplete = (e) => ok(e.renderedBuffer); const p = C.startRendering(); if (p?.then) p.then(ok, fel); });
const styrka = (d, topp, mal) => { let m = 0, s = 0; for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > m) m = a; s += a * a; } const k = Math.min(topp / (m || 1), mal ? mal / (Math.sqrt(s / d.length) || 1) : 9); for (let i = 0; i < d.length; i++) d[i] *= k; };
export const EFFEKTER = Object.keys(SFX), TEMAN = Object.keys(T);
export async function effekt(namn, takt) { const S = SFX[namn]; if (!S) return null; const C = new (OFF())(1, Math.ceil(S[0] * takt), takt); S[2](C, C.destination); const b = await rendera(C); styrka(b.getChannelData(0), S[1]); return b; }
// slingan ritas en takt i taget (många ljudkällor samtidigt är långsamt). Varje takt får klinga ut över nästa, och den sista
// takten klingar ut över den första, så att skarven inte hörs
export async function tema(namn, takt) {
  const X = T[namn]; if (!X) return null; const t1 = (X.takt || 8) * 30 / X.bpm, n = Math.round(16 * t1 * takt), d = new Float32Array(n), OC = OFF(); let ut = null;
  for (let k = 0; k < 16; k++) { const C = new OC(1, Math.ceil((t1 + 2) * takt), takt); spelaTakt(C, C.destination, X, k >> 3, k & 7); const r = (await rendera(C)).getChannelData(0), i0 = Math.round(k * t1 * takt); for (let i = 0; i < r.length; i++) d[(i0 + i) % n] += r[i]; ut ||= C; }
  styrka(d, 0.85, 0.13); const b = ut.createBuffer(1, n, takt); b.getChannelData(0).set(d); return b;
}
