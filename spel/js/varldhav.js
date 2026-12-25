// Studion vid havet: vattnet med fyren och båtarna överst, bryggan med prylarna, hallarna, strandpromenaden och strandbion.
// varld.js äger kameran, publiken och hallarna och skickar in det som behövs i V.
import * as G from './grafik.js';
import * as M from './studio.js';
import { HAVGENRER, GENRER } from './data.js';
const r2 = G.rita2, W = 416, HX = 12, R = (x) => Math.round(x / 2) * 2, F = window.FIGUR;
const BACK = [['karusell', 'helikopter'], ['dino', 'robotarm'], ['ubat', 'gryta']], BACKH = [178, 162, 142], VATTEN = 236, PROM = 176;
export const HAVPRYL = HAVGENRER.map((x) => GENRER[x].pryl), HAVHALL = 4;   // hall 5–7 har plats 4–6 i M.S.hallar
const steg = (k) => { const n = M.sparNiva(k), m = M.SPARMAX[k]; return n ? 1 + Math.min(2, Math.floor((n - 1) / (m / 3))) : 0; };
export function lagg(H) {
  const l = { back: [], hallar: [], rum: {}, hav: true }; let y = VATTEN; l.brygga = y; y += 34;
  BACK.forEach((rad, i) => { const har = rad.filter((k) => M.har('pryl:' + k)); if (har.length) { l.back.push({ y, h: BACKH[i], har }); y += BACKH[i]; } }); if (!l.back.length) y += 50; l.angsslut = y; y += 14; l.bryggslut = y; y += 20;
  l.byggnad = y; const n = M.S.hallar.length; if (n < 7) { l.tomt = y; y += H.hall + 6; } y += 56; l.hus = y; for (let i = n - 1; i >= HAVHALL; i--) { l.hallar[i] = y; y += H.hall; } l.husslut = y;
  y += 20; l.prom = y; y += PROM; l.bio = y; y += H.bio; l.gata = y; y += H.gata; l.h = y + 40; return l;
}
const lampor = (V, y, n, f) => { // en rad lyktor från stolpe till stolpe som gungar i vinden
  const { g, t } = V, x0 = 16, x1 = 400, antal = 4 + n * 2; g.fillStyle = '#3a2a30'; for (let x = x0; x < x1; x += 2) g.fillRect(x, y + R(Math.sin((x - x0) / (x1 - x0) * Math.PI) * 26), 2, 2);
  for (let i = 0; i < antal; i++) { const u = (i + 0.7) / (antal + 0.4), x = x0 + (x1 - x0) * u + Math.sin(t * 1.3 + i * 0.9) * 2, yy = y + Math.sin(u * Math.PI) * 26; if (n > 1) { g.fillStyle = 'rgba(255,226,130,.16)'; g.fillRect(R(x) - 16, R(yy) - 2, 32, 36); g.fillRect(R(x) - 10, R(yy) - 8, 20, 48); } r2(g, G.hus('lykta', (i + f) % 6), x - 12, yy); }
};
export function rita(V) {
  const { g, L, X, Y, t, bw, bh, syns, skugga, fig } = V, v0 = -Math.ceil((X + 32) / 32) * 32, FR = Math.floor(t * 1.4), S = window.ARK.hash;
  // marken: vatten, brygga, sand, trägången framför bion och vattnet längst ner
  const kustY = R(L.gata + 132), strand = L.bryggslut;
  for (let y = Math.floor(Y / 32) * 32; y < Y + bh; y += 32) for (let x = v0; x < bw - X; x += 32) {
    const h = S(x / 32, y / 32, 3), s = h < 0.45 ? 0 : h < 0.92 ? 1 : h < 0.97 ? 2 : 3;
    if (y < L.brygga || y > kustY) r2(g, G.havmark('vatten', (S(x / 32, y / 32, 5) * 4 | 0) + ((FR + (x / 32 & 1)) & 1) * 4), x, y); else r2(g, G.havmark('sand', s), x, y);
  }
  const f = [0, 1, 2, 3][FR & 3]; if (syns(kustY, 40)) for (let x = v0; x < bw - X; x += 32) { g.save(); g.translate(R(x), kustY + 32); g.scale(1, -1); g.drawImage(G.havmark('kant', f * 2 + (x / 32 & 1)), 0, 0, 32, 32); g.restore(); }
  if (syns(L.brygga, strand - L.brygga + 30)) { for (let y = L.brygga; y < strand; y += 32) for (let x = v0; x < bw - X; x += 32) { const h = Math.min(32, strand - y); g.drawImage(G.havmark('brygga', (S(x / 32, y / 32, 7) * 6 | 0)), 0, 0, 16, h / 2, x, y, 32, h); }
    g.fillStyle = '#6c4428'; g.fillRect(v0, strand, bw + 80, 6); g.fillStyle = 'rgba(90,60,30,.25)'; g.fillRect(v0, strand + 6, bw + 80, 8); r2(g, G.hus('racke'), 0, L.brygga - 20); }
  // vattnet: båtarna, fyren och måsarna
  if (syns(-60, VATTEN + 60)) {
    const b = steg('batar'), n = M.sparNiva('batar'), l = b ? [0, 1, 2, 3].slice(0, n > 17 ? 4 : n > 8 ? 3 : n > 2 ? 2 : 1) : []; l.forEach((k, i) => { const x = [18, 150, 40, 132][i] + Math.sin(t * 0.16 + i * 2) * 14, y = [104, 92, 2, 12][i] + Math.sin(t * 1.1 + i) * 2; r2(g, G.hus('bat', k), x, y); });
    if (!b) { r2(g, G.hus('pale'), 60, 180); r2(g, G.hus('pale'), 120, 180); r2(g, G.ikon('batar'), 82, 164); }
    const fy = steg('fyr'); r2(g, G.hus('fyr', fy), 280, 22); if (fy) { const a = Math.sin(t * 0.7); g.fillStyle = 'rgba(255,240,170,.22)'; for (let i = 0; i < 12; i++) { const w = 8 + i * 4; g.fillRect(R(343 - Math.sign(a) * (18 + i * 14 * Math.abs(a)) - 8), 54 - (w >> 1), R(16 * Math.abs(a)) + 2, R(w)); } }
    for (let i = 0; i < 3; i++) { const u = (t * 0.03 + i * 0.37) % 1, x = -40 + u * 500; r2(g, G.hus('mas', Math.floor(t * 4 + i) & 1), x, 40 + i * 44 + Math.sin(t + i * 2) * 10); }
  }
  // bryggan med prylarna
  for (const b of L.back) if (syns(b.y, b.h)) V.radPrylar(b, liv);
  if (!L.back.length && syns(L.brygga, 90)) { r2(g, G.lada(), 60, L.brygga + 34); r2(g, G.lada(), 108, L.brygga + 38); r2(g, G.hus('mas', 2), 70, L.brygga + 14); }
  if (syns(strand - 40, 80)) for (const x of [8, 388]) r2(g, G.hus('pale'), x, strand - 34);
  if (L.tomt != null && syns(L.tomt, 250)) r2(g, G.tomt(true), HX, L.tomt);
  if (syns(L.hus - 70, L.husslut - L.hus + 90) && L.husslut > L.hus) { g.fillStyle = '#2c4c6c'; g.fillRect(HX - 6, L.hus - 4, 404, L.husslut - L.hus + 8); r2(g, G.tak(3), HX - 14, L.hus - 64); g.fillStyle = 'rgba(120,80,40,.25)'; g.fillRect(HX - 6, L.husslut + 4, 404, 8); }
  V.hallarna();
  // strandpromenaden
  if (syns(L.prom - 40, PROM + 60)) {
    const y = L.prom, gl = steg('glass'), ly = steg('lyktor'); r2(g, G.hus('palm', 0), 306, y - 34); if (gl) { skugga(76, y + 142, 40); r2(g, G.hus('glass', gl), 20, y - 6); const s = Math.floor(t / 3) % 4; if (s) for (let i = 0; i < 2; i++) fig(V.gaster[i], ['idle', 'wave', 'fniss'][s - 1], 1 + i * 2, i, 140 + i * 38, y + 140 + i * 8); } else { r2(g, G.hus('glasskylt'), 46, y + 60); r2(g, G.ikon('glass'), 58, y + 70); }
    r2(g, G.hus('handduk', 0), 232, y + 104); r2(g, G.hus('parasoll', 1), 236, y + 42); r2(g, G.hus('slott'), 326, y + 100); const kx = 250 + Math.sin(t * 0.5) * 60; r2(g, G.hus('krabba', Math.floor(t * 6) & 1), kx, y + 146);
    if (!ly) { r2(g, G.hus('glasskylt'), 180, y + 60); r2(g, G.ikon('lyktor'), 192, y + 70); }
  }
  if (syns(L.bio - 40, 240)) strandbio(V);
  if (syns(L.gata - 40, 240)) { const y = L.gata; for (let yy = y + 36; yy < y + 100; yy += 32) for (let x = v0; x < bw - X; x += 32) r2(g, G.havmark('brygga', (S(x / 32, yy, 7) * 6 | 0)), x, yy); g.fillStyle = '#8c5c38'; g.fillRect(v0, y + 100, bw + 80, 4); g.fillStyle = 'rgba(90,60,30,.2)'; g.fillRect(v0, y + 104, bw + 80, 6); r2(g, G.hus('gang'), 184, y - 40); for (const x of [96, 256]) r2(g, G.rep(), x, y + 6); r2(g, G.hus('parasoll', 0), 16, y - 48); r2(g, G.hus('parasoll', 2), 330, y - 48); }
}
function strandbio(V) {
  const { g, L, t } = V, y = L.bio, n = M.sparNiva('bryggbio'), k = n ? steg('bryggbio') : 0, s = M.S.sist; r2(g, G.hus('palm', 1), -36, y - 26); r2(g, G.hus('palm', 0), 346, y - 26); for (let i = 0; i < 3; i++) r2(g, G.hus('gang'), 184, y + 116 + i * 40 - (i > 1 ? 36 : 0)); r2(g, G.hus('strandbio', k), HX, y);
  g.save(); g.beginPath(); g.rect(HX + 116, y + 16, 160, 84); g.clip(); g.fillStyle = '#fff8ec'; g.fillRect(HX + 116, y + 16, 160, 84); if (s) { r2(g, G.kuliss(s.kuliss, ''), HX + 78, y + 2); F.rita(g, G.look(s.stjarna, s.genre), ['wave', 'idle', 'dans', 'jubel'][Math.floor(t / 1.6) % 4], 0, Math.floor(t * 6), HX + 196 + R(Math.sin(t * 0.7) * 24), y + 98); } g.restore();
  V.publik(y, (r) => r2(g, G.hus('solstolar', k), 44, y + 126 + r * 22)); const ly = steg('lyktor'); if (ly) { r2(g, G.hus('lyktstolpe'), 2, y - 36); r2(g, G.hus('lyktstolpe'), 386, y - 36); lampor(V, y - 28, ly, 0); if (ly > 1) lampor(V, L.prom - 8, ly, 3); }
}
// livet på bryggan: x, y är prylens övre vänstra hörn och allt mäts i bildpunkter
function liv(V, k, x, y) {
  const { g, t } = V, P = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(x + Math.round(a) * 2, y + Math.round(b) * 2, w * 2, h * 2); }, fr = (i, v = 1) => { const u = t * v + i; return u - Math.floor(u); };
  if (k === 'karusell') { const l = [0, 1, 2, 3, 4, 5].map((i) => { const a = t * 0.8 + i / 6 * 6.283; return [Math.sin(a), Math.cos(a), i]; }).sort((a, b) => a[1] - b[1]); for (const [s, c, i] of l) { if (c < -0.35 && Math.abs(s) < 0.28) continue; const h = G.del('hast', i % 3), X = x + 88 + s * 66 - 18, Yy = y + 66 + c * 10 + R(Math.sin(t * 3 + i * 2) * 5); g.save(); if (c < 0) { g.translate(R(X) + 40, R(Yy)); g.scale(-1, 1); g.drawImage(h, 0, 0, h.width * 2, h.height * 2); } else g.drawImage(h, R(X), R(Yy), h.width * 2, h.height * 2); g.restore(); } for (let i = 0; i < 11; i++) P(6 + i * 8, 28, 1, 1, (Math.floor(t * 4) + i) & 1 ? '#ffffff' : '#f6d050'); }
  else if (k === 'helikopter') { r2(g, G.del('rotor', Math.floor(t * 14) & 3), x - 12, y - 4); const a = t * 16; for (let i = -4; i <= 4; i++) P(91 + Math.cos(a) * i, 21 + Math.sin(a) * i, 1, 1, '#fffaf0'); if (Math.floor(t * 1.5) & 1) P(50, 43, 2, 1, '#ff6a4c'); }
  else if (k === 'robotarm') { const u = fr(0, 0.16), ner = u < 0.25 ? u * 4 : u < 0.35 ? 1 : u < 0.6 ? (0.6 - u) * 4 : u < 0.85 ? 0 : 0, har = u >= 0.3 && u < 0.85, d = R(ner * 26); P(50, 30, 3, d / 2 + 1, '#8c8890'); P(50, 30, 1, d / 2 + 1, '#f4f0e8'); r2(g, G.del('klo', har ? 1 : 0), x + 84, y + 58 + d); }
  else if (k === 'dino') { const o = Math.sin(t * 2.2) > 0.75; if (o) { P(66, 20, 20, 5, '#7c2838'); for (let i = 0; i < 5; i++) P(68 + i * 4, 20, 2, 2, '#ffffff'); P(62, 25, 22, 3, '#5c9c68'); P(62, 25, 22, 1, '#8cc878'); } P(64, 8, 3, 2, Math.floor(t * 3) & 1 ? '#fff0a0' : '#f08030'); P(33 + Math.floor(t * 4) % 6, 38, 1, 1, '#ffffff'); P(33, 35, 2, 1, Math.floor(t * 2) & 1 ? '#ff6a4c' : '#7c2838'); }
  else if (k === 'ubat') { for (let i = 0; i < 6; i++) { const u = fr(i / 6, 0.4), r = 1 + (i & 1); g.globalAlpha = 1 - u; P(82 + Math.sin(u * 6 + i) * 2, 30 - u * 26, r, r, '#e8fcff'); g.globalAlpha = 1; } const p = Math.sin(t * 0.6); P(47 + (p > 0 ? 1 : 0), 1, 1, 2, '#ffffff'); if (fr(0, 0.3) < 0.1) P(20, 28, 2, 2, '#ffffff'); }
  else if (k === 'gryta') { for (let i = 0; i < 5; i++) { const u = fr(i / 5, 0.7); if (u < 0.5) P(14 + i * 9, 20 + (i & 1) * 2 - u * 2, 2, 1, '#ffe0a0'); } for (let i = 0; i < 4; i++) { const u = fr(i / 4, 0.3), r = 2 + Math.round(u * 3); g.globalAlpha = 0.7 * (1 - u); P(18 + i * 10 + Math.sin(u * 5 + i) * 3, 14 - u * 18, r, r - 1, '#ffffff'); g.globalAlpha = 1; } for (const [i, a] of [[0, 18], [1, 25], [2, 33], [3, 41], [4, 49]]) { const h = 3 + Math.round((Math.sin(t * 9 + i * 2) + 1) * 2); P(a - 1, 60 - h - 3, 2, h, '#ffb040'); P(a, 60 - h, 1, h - 1, '#fff0a0'); } }
}
// var man trycker: spåren på stranden
export function traff(x, y, L) {
  if (y >= -40 && y < L.brygga - 20) return { typ: 'rum', k: x > 250 ? 'fyr' : 'batar' }; if (y >= L.prom && y < L.bio - 20) return { typ: 'rum', k: x < 200 ? 'glass' : 'lyktor' }; if (y >= L.bio - 20 && y < L.gata) return { typ: 'rum', k: 'bryggbio' }; return null;
}
