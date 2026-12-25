/* figur.js – skådespelarna, filmteamet och publiken i Director Life. Egna figurer för filmstudion: stort huvud,
   tydliga ögon och en kostym per genre. En figur är en platt docka på 26 bildpunkter (1 bildpunkt = 2×2 skärmpixlar)
   med tre vyer: framifrån (0), bakifrån (1) och från sidan (2 = vänster, 3 = höger, spegelvänd).
   Ett utseende beskrivs med ord: { hud, har, harf, plagg, farg, farg2, ner, nerf, hatt, hattf, extra, ogon }.
   window.FIGUR = { rita, ANIM, norm, HOJD } */
(() => {
  const blanda = (a, b, t) => { let ut = 0; for (const s of [16, 8, 0]) { const x = a >> s & 255, y = b >> s & 255; ut |= Math.round(x + (y - x) * t) << s; } return ut; };
  const ramp = (c) => [(c >> 8 & 255) < 80 ? blanda(c, 0xa8a0d8, 0.38) : blanda(c, 0xfff2b8, 0.42), c, blanda(c, 0x4c1f40, 0.3), blanda(c, 0x3a1830, 0.55)];
  const FARG = Object.fromEntries(Object.entries({ vit: 0xf4ecdc, rod: 0xdc5048, gron: 0x4cac66, gul: 0xf0c048, bla: 0x5488d8, lila: 0x9c62c4, orange: 0xec8a3c, rosa: 0xec7c9c, teal: 0x3aa49c, brun: 0x96603c, svart: 0x4a4052, gra: 0xa8a4b4, marin: 0x44528c, vin: 0xa03a4c, oliv: 0x8a9450, sand: 0xdcb884, jeans: 0x5a7cb4, silver: 0xc8d0dc, guld: 0xf4c844 }).map(([k, c]) => [k, ramp(c)]));
  const HUD = { ljus: 0xf8cca4, rosig: 0xfcdcc0, gyllen: 0xe0a878, brun: 0xb47c50, mork: 0x885438 }, HAR = { rod: 0xe0702c, blond: 0xecc058, brun: 0x86542e, svart: 0x443a50, korall: 0xdc5458, silver: 0xd4d0d4, lila: 0x9060bc, gront: 0x58a068, kastanj: 0xa04c2c };
  for (const o of [HUD, HAR]) for (const k in o) o[k] = ramp(o[k]);
  const BLACK = 0x2e2230, VIT = 0xfffaf0, B = 56, H = 52, CX = 28, FOT = 44;

  // ---------- rörelserna: händer [ut, ner] från axeln, fötter [i sidled, upp], sjunk, hopp, huvudets läge ----------
  const vila = [1, 7], sin = (i, n, f = 0) => Math.sin((i / n + f) * Math.PI * 2), R = Math.round;
  const ROR = {
    idle: [4, 3, (i) => ({ sjunk: i === 1 || i === 2 ? 1 : 0, blink: i === 3 })],
    walk: [8, 11, (i) => { const s = sin(i, 8); return { gang: s, hopp: i % 4 === 2 ? 1 : 0, v: [1, 7 - R(Math.max(0, s) * 2)], h: [1, 7 - R(Math.max(0, -s) * 2)], fv: [R(s * 3), R(Math.max(0, sin(i, 8, 0.25)) * 2)], fh: [R(-s * 3), R(Math.max(0, -sin(i, 8, 0.25)) * 2)] }; }],
    wave: [4, 7, (i) => ({ h: [[4, -6], [6, -5], [7, -3], [6, -5]][i], huvud: [i > 1 ? 1 : 0, 0], glad: 1 })],
    dans: [8, 8, (i) => { const s = i % 4 < 2 ? 1 : -1, a = i & 1; return { sjunk: a, v: s > 0 ? [5, -5 + a] : [4, 4 + a], h: s > 0 ? [4, 4 + a] : [5, -5 + a], fv: [s > 0 ? 0 : -1, s < 0 && !a ? 2 : 0], fh: [s > 0 ? 1 : 0, s > 0 && !a ? 2 : 0], huvud: [s, 0], glad: 1 }; }],
    fniss: [6, 8, (i) => ({ sjunk: i & 1, v: [-3, 1], h: [1, 7], huvud: [0, i & 1], blink: i > 0 && i < 5, glad: 1 })],
    stracka: [8, 5, (i) => { const k = [0, 0.4, 0.8, 1, 1, 0.8, 0.4, 0][i]; return { v: [R(1 + k * 4), R(7 - k * 15)], h: [R(1 + k * 4), R(7 - k * 15)], blink: k > 0.7, glad: k === 1 }; }],
    klappa: [6, 7, (i) => ({ sjunk: 3, v: [2, 7], h: [5, 4 + (i % 3 === 1 ? 1 : 0)], ut: 6 + [0, 1, 2, 2, 1, 0][i], huvud: [1, 1], glad: i > 1, blink: i === 4 })],
    jubel: [6, 10, (i) => ({ hopp: [0, 2, 4, 3, 1, 0][i], sjunk: i ? 0 : 2, v: i ? [5, [0, -4, -7, -6, -5, -1][i]] : [4, 4], h: i ? [5, [0, -4, -7, -6, -5, -1][i]] : [4, 4], fv: [i > 1 && i < 4 ? -1 : 0, 0], fh: [i > 1 && i < 4 ? 1 : 0, 0], glad: 1, blink: i === 3 })],
    // fäktar: klingan höjs, hugger och dras tillbaka
    fakta: [6, 9, (i) => ({ h: [[3, -5], [4, -6], [6, 0], [6, 2], [5, 1], [4, -2]][i], v: [3, 2], klinga: [[0, -1], [1, -1], [1, 0], [1, 0.4], [1, 0], [0.5, -1]][i], fh: [i > 1 && i < 5 ? 2 : 0, 0], glad: i === 2 || i === 3 })],
    // spikar kulissen
    spika: [6, 8, (i) => ({ h: [4, [-5, -6, -2, 3, 3, -1][i]], ut: 6, hammare: 1, huvud: [0, i === 3 ? 1 : 0] })],
    // målar kulissen: penseln går upp och ner
    mala: [6, 7, (i) => ({ h: [3, [-3, -1, 2, 4, 2, -1][i]], ut: 6, pensel: 1, huvud: [0, i > 1 && i < 5 ? 1 : 0] })],
  };
  const ANIM = Object.fromEntries(Object.entries(ROR).map(([k, [frames, fps]]) => [k, { frames, fps }]));

  function docka(u, anim, vy, i) {
    const P = window.ARK.Pix(B, H), p = { sjunk: 0, hopp: 0, v: vila, h: vila, fv: [0, 0], fh: [0, 0], huvud: [0, 0], ...ROR[anim][2](i) };
    const fram = vy === 0, bak = vy === 1, sida = vy === 2, hud = HUD[u.hud], hf = HAR[u.harf], T = FARG[u.farg], T2 = FARG[u.farg2 || 'vit'], N = FARG[u.nerf], hatt = FARG[u.hattf || 'brun'], ex = u.extra || '';
    const golv = FOT - p.hopp, ky = golv - 14 + p.sjunk, hy = ky - 12 + p.huvud[1], hx = CX + p.huvud[0] * (sida ? 1 : 1);
    const r = (x, y, w, h, c) => P.rect(x, y, w, h, c), k = (x, y, w, h, c) => P.rect(CX + x, ky + y, w, h, c), m = (x, y, w, h, c) => P.rect(hx + x, hy + y, w, h, c);
    const rader = (x0, y0, vidd, C, fn = m) => vidd.forEach((w, j) => { if (!w) return; const a = x0 - (w >> 1), n = vidd.length; fn(a, y0 + j, w, 1, C[1]); if (j === 0) fn(a, y0, w, 1, C[0]); else if (j < n * 0.45) fn(a, y0 + j, Math.max(1, w >> 2), 1, C[0]); if (w > 4) fn(a + w - (w > 9 ? 2 : 1), y0 + j, w > 9 ? 2 : 1, 1, C[2]); if (j === n - 1 && n > 3) fn(a, y0 + j, w, 1, C[2]); });
    // ---------- bakom kroppen ----------
    const cape = () => { const C = FARG.rod, sv = anim === 'walk' ? i % 4 : 0; for (let j = 0; j < 12; j++) { const w = 10 + (j >> 1); if (sida) { k(-6 - (j >> 2) - (sv > 1 ? j >> 2 : 0), 1 + j, 5 + (j >> 2), 1, C[j % 5 === 4 ? 2 : 1]); } else { k(-(w >> 1), 1 + j, w, 1, C[1]); k(-(w >> 1), 1 + j, 2, 1, C[0]); k(-1, 1 + j, 1, 1, C[2]); k((w >> 1) - 2, 1 + j, 2, 1, C[2]); } } };
    const vaska = () => { const C = FARG.brun; if (sida) { k(-8, 1, 4, 8, C[1]); k(-8, 1, 4, 1, C[0]); k(-8, 6, 3, 2, C[2]); } else { k(-5, 1, 10, 8, C[1]); k(-5, 1, 10, 2, C[0]); k(-3, 5, 6, 3, C[2]); k(-1, 3, 2, 2, FARG.guld[1]); } };
    if (!bak && ex === 'cape') cape(); if (!bak && ex === 'ryggsack') vaska();
    // det långa håret bakom kroppen
    const h = u.har, langt = { lang: 11, vag: 12, page: 4, svans: 0 }[h] || 0; if (!bak && langt) { if (sida) { for (let j = 0; j < 6 + langt; j++) m(-8, 4 + j, 6 - (j > 3 + langt ? 2 : 0), 1, hf[h === 'vag' && j % 4 > 1 ? 1 : 2]); } else for (let j = 0; j < 6 + langt; j++) { const w = h === 'vag' && j % 4 < 2 ? 1 : 0; m(-8 - w, 4 + j, 16 + 2 * w, 1, hf[2]); m(-8 - w, 4 + j, 2, 1, hf[1]); } }
    if (!bak && h === 'svans') sida ? (m(-10, 3, 4, 3, hf[1]), m(-11, 6, 4, 6, hf[1]), m(-11, 6, 1, 6, hf[0]), m(-10, 12, 3, 2, hf[2]), m(-7, 3, 1, 3, FARG.rod[1])) : (m(6, 1, 4, 3, hf[1]), m(7, 4, 4, 7, hf[2]), m(7, 4, 2, 6, hf[1]));
    // ---------- arm: ärm och hand ----------
    const kort = ['tshirt', 'hawaii', 'linne', 'piké'].includes(u.plagg), manch = u.plagg === 'rymd' ? FARG.gra : u.plagg === 'rustning' ? FARG.silver : hud;
    const arm = (sid, [ut, ner], skugg) => { const ax = sida ? CX - 1 : CX + (sid < 0 ? -6 : 4), ay = ky + 1, dx = sida ? (sid > 0 ? 1 : -1) * R((p.gang || 0) * -4) + (p.ut && sid > 0 ? p.ut : ut > 2 ? ut - 1 : 0) : sid * ut, dy = ner; const n = Math.max(Math.abs(dx), Math.abs(dy), 1), A = u.plagg === 'smoking' ? FARG.svart : T; if (sida && sid > 0) for (let j = 0; j <= n; j++) r(R(ax + dx * j / n) - 1, R(ay + dy * j / n), 4, 2, A[3]);
      for (let j = 0; j <= n; j++) { const t = j / n, x = R(ax + dx * t), y = R(ay + dy * t), arm = t < (kort ? 0.4 : 0.8); if (arm) { r(x, y, 2, 2, skugg ? A[2] : A[1]); if (!skugg) P.px(x, y, A[0]); } else r(x, y, 2, 2, skugg ? hud[2] : hud[1]); }
      const x = R(ax + dx), y = R(ay + dy); r(x, y, 2, 2, manch[skugg ? 2 : 1]); P.px(x, y, manch[skugg ? 1 : 0]); if (p.hammare && sid > 0) { r(x + 1, y - 4, 1, 5, FARG.brun[0]); r(x - 1, y - 6, 5, 3, FARG.gra[1]); r(x - 1, y - 6, 5, 1, FARG.gra[0]); } if (p.klinga && sid > 0) { for (let q = 1; q < 10; q++) r(R(x + p.klinga[0] * q), R(y + p.klinga[1] * q), 1, 2, q < 3 ? FARG.guld[1] : FARG.silver[q & 1 ? 0 : 1]); } if (p.pensel && sid > 0) { r(x + 1, y - 3, 1, 4, FARG.brun[0]); r(x, y - 5, 3, 2, FARG.teal[1]); } };
    if (sida) arm(-1, p.v, true);
    // ---------- ben, skor och nederdel ----------
    const kjol = u.ner === 'kjol' ? 5 : u.ner === 'langkjol' ? 9 : 0, bara = u.ner === 'shorts' || u.ner === 'kjol', sko = u.plagg === 'rymd' ? FARG.gra : u.plagg === 'rustning' ? FARG.silver : ['western', 'vast'].includes(u.stil) || u.skor === 'stovel' ? FARG.brun : FARG[u.skor] || FARG.svart;
    const ben = (x, [dx, lyft], sk) => { const y0 = ky + 8, y1 = golv - lyft, X = CX + x + (sida ? dx : R(dx / 3)); for (let y = y0; y < y1 - 2; y++) { const xx = CX + x + R((X - CX - x) * (y - y0 + 1) / Math.max(1, y1 - 2 - y0)); const C = bara && y > y0 + 1 ? hud : N; r(xx, y, 3, 1, C[sk ? 2 : 1]); if (!sk) P.px(xx, y, C[0]); else P.px(xx + 2, y, C[3]); } r(X - (sida ? 0 : sk ? 0 : 1), y1 - 2, 4, 2, sko[1]); r(X - (sida ? 0 : sk ? 0 : 1), y1 - 1, 4, 1, sko[2]); P.px(X, y1 - 2, sko[0]); };
    if (sida) { ben(-2, p.fh, true); ben(-1, p.fv, false); } else { ben(-4, p.fv, false); ben(1, p.fh, true); }
    if (kjol) for (let j = 0; j < Math.min(kjol, golv - 1 - ky - 6); j++) { const w = (sida ? 8 : 10) + Math.min(6, j), a = -(w >> 1); k(a, 7 + j, w, 1, N[1]); k(a, 7 + j, 2, 1, N[0]); k(a + (w >> 1), 7 + j, 1, 1, N[2]); k(a + w - 3, 7 + j, 3, 1, N[2]); if (j === kjol - 1) k(a, 7 + j, w, 1, N[2]); }
    // ---------- bålen med plaggets mönster ----------
    const b0 = sida ? -4 : -5, bw = sida ? 7 : 10, A = u.plagg === 'smoking' ? FARG.svart : T, lang = u.plagg === 'rock' ? 11 : 8;
    for (let j = 0; j < lang; j++) { const in_ = j === 0 ? 1 : 0; k(b0 + in_, j, bw - 2 * in_, 1, A[1]); k(b0 + in_, j, 2, 1, A[0]); k(b0 + bw - 2 - in_, j, 2, 1, A[2]); } k(b0, lang - 1, bw, 1, A[2]);
    const mitt = fram ? -1 : sida ? 2 : null;
    if (u.plagg === 'randig') for (const j of [1, 3, 5]) k(b0, j + 1, bw, 1, T2[1]);
    if (u.plagg === 'rutig') { for (const j of [2, 5]) k(b0, j, bw, 1, A[2]); for (let x = b0 + 1; x < b0 + bw; x += 3) for (let j = 1; j < 8; j++) k(x, j, 1, 1, (j - 2) % 3 ? A[0] : A[3]); }
    if (u.plagg === 'hawaii') for (const [x, y, c] of [[-4, 2, 'vit'], [1, 1, 'gron'], [3, 4, 'vit'], [-2, 5, 'gron'], [-5, 5, 'gul'], [1, 6, 'gul']]) if (x < b0 + bw - 1) { k(x, y, 2, 1, FARG[c][0]); k(x, y + 1, 1, 1, FARG[c][1]); }
    if (u.plagg === 'stickad') for (let j = 2; j < 8; j += 2) for (let x = b0 + 1; x < b0 + bw - 1; x += 2) k(x, j, 1, 1, A[2]);
    if (u.plagg === 'disco') for (let j = 1; j < 8; j++) for (let x = 0; x < bw; x++) if ((x * 3 + j * 5 + i) % 7 === 0) k(b0 + x, j, 1, 1, 0xffffff);
    if (mitt !== null) {
      if (['skjorta', 'rutig', 'rock', 'jacka', 'kofta', 'piké'].includes(u.plagg)) { k(mitt, 0, 2, u.plagg === 'piké' ? 3 : lang - 1, u.plagg === 'skjorta' || u.plagg === 'rutig' ? A[2] : T2[1]); if (u.plagg !== 'jacka') for (const j of [2, 5]) k(mitt, j, 1, 1, FARG.guld[0]); k(mitt - 2, 0, 2, 1, A[0]); k(mitt + 2, 0, 2, 1, A[0]); }
      if (u.plagg === 'smoking') { k(mitt - 1, 0, 4, 6, VIT); k(mitt, 0, 2, 1, FARG.rod[1]); k(mitt - 1, 0, 1, 1, FARG.rod[2]); k(mitt + 2, 0, 1, 1, FARG.rod[2]); k(mitt, 3, 1, 1, BLACK); k(mitt, 5, 1, 1, BLACK); }
      if (u.plagg === 'vast') { k(mitt - 1, 0, 4, 8, T2[1]); k(b0 + 1, 5, 2, 2, A[3]); if (fram) k(2, 5, 2, 2, A[3]); }
      if (u.plagg === 'rymd') { k(mitt - 2, 3, 5, 3, FARG.gra[1]); k(mitt - 2, 3, 2, 1, FARG.rod[1]); k(mitt + 1, 3, 1, 1, FARG.gron[0]); k(mitt - 2, 5, 4, 1, FARG.bla[1]); }
      if (u.plagg === 'rustning') { k(b0 + 1, 1, 3, 3, 0xffffff); k(mitt, 1, 2, 6, FARG.guld[1]); k(mitt - 1, 3, 4, 2, FARG.guld[0]); }
      if (u.plagg === 'hjalte') { k(mitt - 2, 1, 5, 4, FARG.guld[1]); k(mitt - 1, 2, 3, 2, FARG.rod[1]); k(b0, 7, bw, 1, FARG.guld[1]); }
      if (u.plagg === 'linne') { k(b0, 0, 2, 2, hud[1]); if (fram) k(3, 0, 2, 2, hud[2]); k(mitt - 1, 0, 3, 1, hud[1]); }
      if (u.plagg === 'huva') { k(mitt - 2, 0, 5, 2, A[2]); k(mitt - 1, 5, 4, 2, A[2]); k(mitt, 1, 1, 3, VIT); }
      if (u.ner === 'hangsle') { k(b0 + 1, 3, bw - 2, 5, N[1]); k(b0 + 1, 3, bw - 2, 1, N[0]); k(b0 + 1, 0, 2, 3, N[1]); if (fram) k(2, 0, 2, 3, N[2]); k(mitt - 1, 4, 3, 2, N[2]); }
    } else if (u.ner === 'hangsle') { k(-4, 4, 8, 4, N[1]); k(-3, 0, 2, 4, N[1]); k(1, 0, 2, 4, N[2]); }
    if (!kjol && u.ner !== 'hangsle' && u.plagg !== 'rock' && u.plagg !== 'hjalte') k(b0, 7, bw, 1, u.plagg === 'rymd' ? FARG.gra[2] : FARG.brun[2]);
    if (ex === 'forklade' && !bak) { k(b0 + 1, 2, bw - 2, 8, VIT); k(b0 + bw - 3, 2, 2, 8, 0xdccab0); k(b0 + 2, 6, bw - 5, 2, FARG.rod[1]); }
    if (bak && ex === 'cape') cape(); if (bak && ex === 'ryggsack') vaska();
    if (sida) arm(1, p.h, false); else { arm(-1, p.v, false); arm(1, p.h, true); }
    if (ex === 'halsduk') { k(b0, -1, bw, 2, FARG.rod[1]); k(b0, -1, bw, 1, FARG.rod[0]); if (!bak) { k(sida ? 1 : 1, 1, 3, 3, FARG.rod[1]); k(sida ? 2 : 2, 4, 1, 1, FARG.rod[2]); } }
    if (ex === 'slips' && !bak) { k(mitt, 0, 2, 1, FARG.rod[2]); k(mitt, 1, 2, 5, FARG.rod[1]); k(mitt, 6, 1, 1, FARG.rod[2]); }
    if (ex === 'medalj' && !bak) { k(mitt - 2, 0, 1, 3, FARG.bla[1]); k(mitt + 3, 0, 1, 3, FARG.bla[1]); k(mitt - 1, 3, 4, 3, FARG.guld[1]); k(mitt - 1, 3, 2, 1, FARG.guld[0]); k(mitt + 1, 5, 2, 1, FARG.guld[2]); }
    if (ex === 'halsband' && !bak) for (let x = b0 + 1; x < b0 + bw - 1; x += 2) k(x, x & 2 ? 1 : 0, 1, 1, FARG.guld[0]);
    // ---------- huvudet ----------
    if (h === 'afro') rader(0, -5, [8, 14, 16, 18, 18, 18, 18, 18, 18, 18, 18, 16, 14, 10], hf);
    if (h === 'lockig') { rader(0, -3, [8, 12, 16, 16, 18, 16, 18, 18, 16, 16, 14, 10], hf); }
    rader(0, 0, [8, 12, 14, 14, 14, 14, 14, 14, 14, 12, 10, 6], hud);
    if (!bak) m(-3, 11, 6, 1, hud[2]);
    if (fram) { m(-8, 6, 1, 3, hud[1]); m(7, 6, 1, 3, hud[2]); }
    if (!bak) {
      const og = sida ? [3] : [-5, 3], blk = u.ogon || BLACK;
      for (const x of og) { if (p.blink) { m(x, 7, 2, 1, BLACK); if (p.glad) { m(x - 1, 8, 1, 1, BLACK); m(x + 2, 8, 1, 1, BLACK); } } else { m(x, 5, 2, 4, blk); m(x, 5, 1, 1, 0xffffff); m(x + 1, 8, 1, 1, blanda(blk, 0xffffff, 0.35)); } if (u.fransar) m(x < 0 ? x - 1 : x + 2, 5, 1, 1, BLACK); m(x, 3, 2, 1, hf[3]); }
      const kind = blanda(hud[1], 0xf0605c, 0.45); m(sida ? 1 : -6, 9, 2, 1, kind); if (fram) m(4, 9, 2, 1, kind);
      sida ? (m(7, 7, 1, 2, hud[1]), m(6, 8, 1, 1, hud[2])) : m(-1, 8, 2, 1, hud[2]);
      const mx = sida ? 4 : -1; if (p.glad) { m(mx - (sida ? 0 : 1), 10, sida ? 3 : 4, 1, 0x8a2c38); m(mx, 10, 2, 1, VIT); m(mx, 11, 2, 1, 0xd05058); } else m(mx, 10, 2, 1, blanda(hud[3], 0x8a2c38, 0.4));
      if (ex === 'mustasch') { m(mx - 2, 9, sida ? 5 : 6, 1, hf[2]); m(mx - 3, 10, 2, 1, hf[2]); if (!sida) m(mx + 3, 10, 2, 1, hf[3]); }
      if (ex === 'glasogon' || ex === 'solglas') for (const x of og) { const S = ex === 'solglas'; if (S) { m(x - 1, 5, 4, 3, BLACK); m(x - 1, 5, 2, 1, 0x8a7a98); } else { m(x - 1, 4, 4, 1, 0x7a5a30); m(x - 1, 8, 4, 1, 0x7a5a30); m(x - 1, 5, 1, 3, 0x7a5a30); m(x + 2, 5, 1, 3, 0x7a5a30); } if (fram) m(-2, 6, 4, 1, S ? BLACK : 0x7a5a30); }
      if (ex === 'lapp') { const x = sida ? 3 : 3; m(x - 1, 5, 4, 4, BLACK); m(-7, 4, 14, 1, BLACK); }
      if (ex === 'cape') { for (const x of og) { m(x - 2, 4, 6, 1, FARG.bla[2]); m(x - 2, 9, 5, 1, FARG.bla[2]); m(x - 2, 5, 2, 4, FARG.bla[1]); m(x + 2, 5, 2, 4, FARG.bla[1]); } }
    }
    // ---------- frisyren ----------
    const mossa = (n = 4) => { rader(0, -2, [8, 12, 14, 16, 16, 16].slice(0, n + 2), hf); };
    if (h !== 'ingen') {
      if (bak) { rader(0, -2, h === 'snagg' ? [6, 12, 14, 14, 14, 14, 14, 14, 14, 12] : [8, 12, 16, 16, 16, 16, 16, 16, 16, 16, 16, 14, 12], hf); if (langt) for (let j = 0; j < langt; j++) { const w = 16 - (j > langt - 3 ? 2 : 0); m(-(w >> 1), 10 + j, w, 1, hf[1]); m(-(w >> 1), 10 + j, 2, 1, hf[0]); m((w >> 1) - 3, 10 + j, 3, 1, hf[2]); if (j % 4 === 1) m(-2, 10 + j, 5, 1, hf[2]); }
        if (h === 'svans') { m(-3, 2, 5, 3, FARG.rod[1]); rader(0, 5, [6, 6, 6, 6, 6, 6, 4, 2], hf); } }
      else if (h === 'snagg') { rader(0, -1, [8, 12, 14], [hf[1], hf[1], hf[2]]); m(-7, 2, 1, 3, hf[2]); if (fram) m(6, 2, 1, 3, hf[2]); else m(-7, 2, 6, 5, hf[2]); }
      else if (h === 'kam') { m(-7, 1, 2, 4, hf[2]); m(5, 1, 2, 4, hf[3]); if (sida) m(-7, 1, 6, 5, hf[2]); for (let j = 0; j < 6; j++) { const w = sida ? 13 - j * 2 : 4; m(sida ? -7 + j : -2, 1 - j, w, 1, hf[1]); m(sida ? -7 + j : -2, 1 - j, 2, 1, hf[0]); } }
      else { mossa(3); if (sida) { for (let j = 0; j < (langt ? 10 : 6); j++) m(-8, 2 + j, 8 - (j > 3 ? 2 : 0), 1, hf[j % 4 === 3 ? 2 : 1]); m(-8, 2, 1, 6, hf[0]); m(5, 2, 2, 2, hf[1]); m(1, 2, 3, 1, hf[1]); }
        else { m(-8, 2, 2, langt ? 9 : 5, hf[1]); m(-8, 2, 1, langt ? 9 : 4, hf[0]); m(6, 2, 2, langt ? 9 : 5, hf[2]);
          const lugg = { sidbena: [[-6, 3, 9, 1], [-6, 4, 5, 1], [4, 3, 2, 1]], kort: [[-6, 3, 3, 2], [-2, 3, 3, 1], [2, 3, 4, 2]], page: [[-6, 3, 12, 1], [-6, 4, 3, 1], [3, 4, 3, 1]], lang: [[-6, 3, 4, 2], [3, 3, 3, 2]], vag: [[-6, 3, 6, 1], [-6, 4, 3, 1], [4, 3, 2, 2]], lockig: [[-6, 3, 2, 2], [-3, 3, 3, 1], [1, 3, 2, 2], [4, 3, 2, 1]], afro: [[-6, 2, 12, 1]] }[h] || [[-6, 3, 5, 1], [1, 3, 5, 1], [-6, 4, 2, 1], [4, 4, 2, 1]]; for (const [x, y, w, v] of lugg) m(x, y, w, v, hf[x > 0 ? 2 : 1]); m(-4, 0, 4, 1, hf[0]); } }
      if (h === 'lockig' || h === 'afro') for (let q = 0; q < 13; q++) { const a = q * 2.4, x = R(Math.cos(a) * (h === 'afro' ? 7 : 6)), y = R(-1 + Math.sin(a) * 4); if (bak || y < 2) { m(x, y, 2, 1, hf[0]); m(x + 1, y + 1, 1, 1, hf[2]); } }
      if (h === 'knut') { rader(sida ? -3 : 0, -7, [4, 6, 6, 6, 4], hf); m(sida ? -5 : -2, -3, 4, 1, FARG.guld[1]); }
      if (h === 'bikupa') { rader(0, -9, [6, 10, 12, 12, 14, 14, 14, 14, 14], hf); for (const y of [-6, -3, 0]) m(-6, y, 12, 1, hf[2]); }
      if (h === 'bullar') for (const x of sida ? [-3] : [-7, 6]) rader(x, -4, [4, 6, 6, 6, 4], hf);
      if (h === 'tofsar') for (const x of sida ? [-7] : [-9, 9]) { rader(x, 3, [3, 4, 4, 4, 4, 3, 2], hf); m(x - 1, 3, 3, 1, FARG.rosa[1]); }
      if (h === 'flata') { const x = sida ? -8 : bak ? -2 : 6; for (let j = 0; j < 10; j++) { m(x, 7 + j, 3, 1, hf[j % 3 === 2 ? 3 : 1]); m(x, 7 + j, 1, 1, hf[j % 3 === 2 ? 2 : 0]); } m(x, 17, 3, 1, FARG.rosa[1]); }
      if (h === 'elektrisk') for (const [x, y] of [[-9, 0], [-7, -4], [-3, -6], [1, -5], [5, -4], [8, 0]]) { m(x, y, 2, 4, hf[1]); m(x, y, 1, 2, hf[0]); m(x + (x < 0 ? 1 : 0), y + 3, 2, 3, hf[2]); }
    }
    if (ex === 'horlurar') { m(-7, -3, 14, 1, BLACK); m(-9, -2, 2, 7, BLACK); m(7, -2, 2, 7, BLACK); if (!sida) { m(-9, 4, 3, 5, FARG.rod[1]); m(6, 4, 3, 5, FARG.rod[2]); } else m(-3, 4, 4, 5, FARG.rod[1]); }
    if (ex === 'blomma') { m(sida ? -4 : 4, -1, 4, 4, FARG.rosa[1]); m(sida ? -4 : 4, -1, 2, 1, FARG.rosa[0]); m(sida ? -3 : 5, 0, 2, 2, FARG.guld[1]); }
    if (ex === 'orhange' && !bak) for (const x of sida ? [-2] : [-8, 7]) m(x, 9, 1, 3, FARG.guld[0]);
    // ---------- hatten ----------
    const G = hatt; switch (u.hatt) {
      case 'keps': rader(0, -4, [8, 12, 14, 16, 16, 16], G); if (!bak) { m(sida ? 6 : -8, 1, sida ? 7 : 16, 2, G[2]); m(sida ? 6 : -8, 1, sida ? 7 : 16, 1, G[1]); if (fram) m(-2, -2, 4, 2, VIT); } break;
      case 'bakkeps': rader(0, -4, [8, 12, 14, 16, 16, 16], G); if (sida) m(-12, 1, 6, 2, G[2]); break;
      case 'bred': case 'cowboy': { const c = u.hatt === 'cowboy'; rader(0, -7, c ? [4, 8, 10, 10, 12, 12] : [8, 10, 12, 12, 12, 12], G); if (c) m(-1, -7, 2, 2, G[2]); m(-6, -2, 12, 2, c ? FARG.rod[2] : BLACK); m(-11, 0, 22, 2, G[1]); m(-11, 0, 22, 1, G[0]); m(-10, 2, 20, 1, G[2]); if (c) { m(-12, -1, 2, 2, G[1]); m(10, -1, 2, 2, G[2]); } break; }
      case 'pirat': rader(0, -7, [6, 12, 16, 18, 20, 22, 22], [FARG.svart[0], FARG.svart[1], FARG.svart[3]]); m(-11, 0, 22, 1, FARG.guld[1]); if (!bak) { m(-2, -5, 4, 3, VIT); m(-2, -4, 1, 1, BLACK); m(1, -4, 1, 1, BLACK); m(-1, -2, 2, 1, VIT); } break;
      case 'propeller': rader(0, -4, [8, 12, 14, 16, 16, 16], G); for (let x = -7; x < 7; x += 4) m(x, -2, 2, 4, FARG.gul[1]); m(0, -6, 1, 2, FARG.gra[1]); if (i & 1) m(-2, -7, 5, 1, FARG.rod[1]); else m(-5, -7, 11, 1, FARG.rod[1]); break;
      case 'trollkarl': for (let j = 0; j < 11; j++) { const w = 2 + j; m(-(w >> 1) + (j < 4 ? 2 : 0), -11 + j, w, 1, G[1]); m(-(w >> 1) + (j < 4 ? 2 : 0), -11 + j, 1, 1, G[0]); m((w >> 1) - 1 + (j < 4 ? 2 : 0), -11 + j, 2, 1, G[2]); } m(-3, -5, 2, 2, FARG.guld[0]); m(1, -3, 2, 2, FARG.guld[1]); m(-10, 0, 20, 2, G[1]); m(-10, 0, 20, 1, G[0]); break;
      case 'krona': for (const x of [-6, -2, 2, 5]) m(x, -5, 2, 3, FARG.guld[1]); m(-6, -3, 13, 4, FARG.guld[1]); m(-6, -3, 13, 1, FARG.guld[0]); m(-6, 0, 13, 1, FARG.guld[2]); m(-1, -2, 2, 2, FARG.rod[1]); m(-5, -2, 1, 2, FARG.bla[0]); m(4, -2, 1, 2, FARG.bla[1]); break;
      case 'cyklop': if (bak) { m(-8, 1, 16, 2, BLACK); break; } m(-8, 0, 16, 1, BLACK); m(-7, -4, 14, 7, G[1]); m(-7, -4, 14, 1, G[0]); m(-7, 2, 14, 1, G[2]); m(-5, -2, 10, 3, 0x7cd0ec); m(-5, -2, 4, 1, 0xe8fcff); m(-1, 0, 2, 3, G[1]); m(8, -8, 2, 14, FARG.rod[1]); m(8, -8, 1, 14, FARG.rod[0]); m(8, -8, 2, 2, VIT); break;
      case 'kock': rader(0, -10, [8, 14, 16, 18, 18, 16, 14], [0xffffff, 0xf8f0e4, 0xd8c8c0]); m(-7, -3, 14, 4, 0xf8f0e4); m(-7, -3, 2, 4, 0xffffff); m(4, -3, 3, 4, 0xd8c8c0); m(-7, 0, 14, 1, 0xc4b4b0); m(-3, -7, 1, 4, 0xd8c8c0); m(2, -7, 1, 4, 0xd8c8c0); break;
      case 'hog': m(-6, -10, 12, 10, G[1]); m(-6, -10, 3, 10, G[0]); m(3, -10, 3, 10, G[2]); m(-6, -10, 12, 1, G[0]); m(-6, -3, 12, 2, FARG.guld[1]); m(-10, 0, 20, 2, G[1]); m(-10, 0, 20, 1, G[0]); break;
      case 'tropik': rader(0, -6, [6, 10, 12, 14, 14, 14], G); m(-7, -1, 14, 1, FARG.brun[1]); m(-10, 0, 20, 2, G[1]); m(-10, 0, 20, 1, G[0]); m(-9, 2, 18, 1, G[2]); m(-1, -7, 2, 1, FARG.guld[1]); break;
      case 'fedora': rader(0, -6, [5, 10, 12, 12, 12], G); m(-1, -6, 2, 2, G[2]); m(-6, -2, 12, 2, FARG.gra[2]); m(-10, 0, 20, 2, G[1]); m(-10, 0, 20, 1, G[0]); m(-9, 2, 18, 1, G[3]); break;
      case 'antenn': rader(0, -4, [12, 14, 16, 16, 16, 16], G); m(-8, 2, 2, 7, G[1]); m(6, 2, 2, 7, G[2]); if (bak) m(-8, 2, 16, 9, G[1]); m(-1, -8, 2, 4, FARG.gra[2]); m(-2, -10, 4, 3, i & 1 ? FARG.rod[0] : FARG.rod[1]); if (!sida) { m(-10, 3, 2, 4, FARG.guld[1]); m(8, 3, 2, 4, FARG.guld[2]); } else m(-3, 3, 3, 4, FARG.guld[1]); break;
      case 'pannband': m(-8, 0, 16, 2, G[1]); m(-8, 0, 16, 1, G[0]); m(6, 0, 2, 2, G[2]); break;
      case 'party': for (let j = 0; j < 8; j++) { const w = 2 + j; m(-(w >> 1), -10 + j, w, 1, [G[1], FARG.gul[1]][j >> 1 & 1]); } m(-1, -12, 3, 2, VIT); break;
      case 'basker': rader(1, -5, [6, 14, 18, 18, 16], G); m(0, -6, 1, 1, G[2]); m(-7, 0, 14, 1, G[3]); break;
      case 'luva': rader(0, -5, [6, 10, 14, 16, 16, 16], G); m(-8, 0, 16, 3, G[0]); for (let x = -7; x < 8; x += 2) m(x, 0, 1, 3, G[1]); m(-2, -8, 4, 3, VIT); break;
      case 'krans': for (let x = -7, q = 0; x < 7; x += 3, q++) { m(x, -1, 3, 3, FARG[['rosa', 'gul', 'vit'][q % 3]][1]); m(x, -1, 1, 1, 0xffffff); m(x + 1, 0, 1, 1, FARG.guld[2]); m(x + 2, 1, 1, 1, FARG.gron[1]); } break;
      case 'hjalm': { const S = FARG.silver; for (let y = -4; y < 14; y++) for (let x = -10; x < 10; x++) { const d = ((x + 0.5) / 10) ** 2 + ((y - 4.5) / 9) ** 2; if (d > 1) continue; if (bak || d > 0.76) m(x, y, 1, 1, S[x + y < 0 ? 0 : x + y > 10 ? 2 : 1]); } if (!bak) { m(-6, 0, 1, 4, 0xffffff); m(-5, -1, 2, 1, 0xffffff); } m(7, 2, 3, 5, FARG.rod[1]); m(-7, 13, 14, 1, S[2]); break; }
    }
    if (ex === 'papegoja') { const x = sida ? -6 : 6; k(x, -4, 4, 6, FARG.rod[1]); k(x, -4, 2, 2, FARG.rod[0]); k(x + 3, -3, 1, 2, FARG.gul[1]); k(x + 1, -3, 1, 1, BLACK); k(x, 0, 2, 4, FARG.bla[1]); }
    P.kontur(); return P;
  }

  // ---------- utåt: bilderna sparas per utseende, rörelse, vy och bildruta ----------
  const STD = { hud: 'ljus', har: 'kort', harf: 'brun', plagg: 'tshirt', farg: 'bla', ner: 'byxor', nerf: 'jeans', hatt: '', extra: '' }; let nr = 0; const bilder = new Map();
  const norm = (u) => (u && u.nr ? u : { ...STD, ...u, nr: ++nr });
  const bild = (u, anim, vy, i) => { const nyckel = `${u.nr}/${anim}/${vy}/${i}`; let c = bilder.get(nyckel); if (!c) { if (bilder.size > 1400) bilder.clear(); c = docka(u, anim, vy, i).canvas(); bilder.set(nyckel, c); } return c; };
  function rita(g, u, anim, vy, i, x, y) {
    if (!ROR[anim]) anim = 'idle'; const n = ROR[anim][0], c = bild(norm(u), anim, vy === 3 ? 2 : vy, ((i | 0) % n + n) % n), jamn = g.imageSmoothingEnabled; g.imageSmoothingEnabled = false; x = Math.round(x); y = Math.round(y);
    if (vy === 2) { g.save(); g.translate(x, 0); g.scale(-1, 1); g.drawImage(c, -CX * 2, y - FOT * 2, B * 2, H * 2); g.restore(); } else g.drawImage(c, x - CX * 2, y - FOT * 2, B * 2, H * 2); g.imageSmoothingEnabled = jamn;
  }
  window.FIGUR = { rita, ANIM, norm, HOJD: 54 };
})();
