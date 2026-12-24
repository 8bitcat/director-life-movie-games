// All övrig grafik i kod: rum, prylar, hunden Klappa, ikoner, affischer och menyernas ramar. 1 bildpunkt = 2×2 skärmpunkter.
import { ritaKuliss, KW, KH, scen } from './kulisser.js';
import { REKV } from './rekvisita.js';
const A = window.ARK, C = A.PAL, { Pix, mix, mul, hash } = A;
const D = 0x3a2a30, TEAL = [0x9ad4cc, 0x5cb0a8, 0x3f8f8a, 0x2c6a68];
const minne = new Map();
export function bild(k, w, h, f, kontur = true) { let c = minne.get(k); if (!c) { const P = Pix(w, h); f(P); if (kontur) P.kontur(); c = P.canvas(); minne.set(k, c); } return c; }
export const rita2 = (g, c, x, y) => g.drawImage(c, Math.round(x / 2) * 2, Math.round(y / 2) * 2, c.width * 2, c.height * 2);

export const kuliss = (genre, stil = '') => bild(`k:${genre}:${stil}`, KW + 6, KH + 6, (P) => ritaKuliss(P, genre, stil), false);
export const rekv = (genre, i) => bild(`r:${genre}:${i}`, 18, 18, (P) => { const q = Pix(16, 16); REKV[genre][i](q); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (q.get(x, y) >= 0) P.px(x + 1, y + 1, q.get(x, y)); });

// ---------- ikoner 18×18 med sel-out ----------
const stjarna = (P, x, y, r) => { const S = ['....#....', '....#....', '...###...', '#########', '.#######.', '..#####..', '..#####..', '.##...##.', '.#.....#.']; S.forEach((l, j) => [...l].forEach((ch, i) => { if (ch === '#') P.px(x + i, y + j, i + j < 8 ? r[0] : i > 5 && j > 3 ? r[2] : r[1]); })); };
const IK = {
  mynt: (P) => { P.ellips(8, 8, 6, 6, C.gul[2]); P.ellips(8, 8, 5, 5, C.gul[1]); P.ellips(7, 7, 4, 4, C.gul[1]); P.linje(4, 5, 7, 3, C.gul[0]); P.rect(8, 5, 2, 7, C.gul[2]); P.rect(7, 5, 1, 7, C.gul[0]); },
  stoft: (P) => { P.rect(6, 1, 5, 2, C.tra[1]); P.rect(7, 3, 3, 2, C.vatten[0]); P.ellips(8, 10, 5, 5, C.lila[2]); P.ellips(8, 10, 4, 4, C.lila[1]); P.px(6, 8, C.lila[0]); P.px(5, 9, C.lila[0]); P.rect(8, 8, 1, 5, C.gul[0]); P.rect(6, 10, 5, 1, C.gul[0]); P.px(8, 10, C.vitt[0]); },
  film: (P) => { P.rect(2, 7, 13, 8, D); P.rect(3, 8, 11, 6, 0x5a4a50); P.rect(4, 10, 7, 1, C.vitt[1]); P.rect(4, 12, 5, 1, C.vitt[1]); for (let i = 0; i < 13; i++) { const y = 5 - (i >> 2); P.rect(2 + i, y, 1, 3, ((i >> 1) & 1) ? C.vitt[0] : D); } },
  bok: (P) => { P.rect(3, 2, 11, 13, C.rod[3]); P.rect(4, 2, 10, 11, C.rod[1]); P.rect(4, 2, 10, 1, C.rod[0]); P.rect(4, 13, 10, 1, C.vitt[0]); P.rect(4, 2, 2, 11, C.rod[2]); P.rect(8, 5, 4, 4, C.gul[1]); P.px(8, 5, C.gul[0]); },
  hammare: (P) => { P.linje(4, 14, 10, 7, C.tra[2]); P.linje(5, 14, 11, 7, C.tra[1]); P.rect(6, 2, 8, 4, C.sten[1]); P.rect(6, 2, 8, 1, C.sten[0]); P.rect(12, 3, 3, 5, C.sten[2]); },
  folk: (P) => { P.ellips(8, 5, 3, 3, C.hud[0][1]); P.rect(5, 2, 7, 2, C.tra[3]); P.px(7, 5, D); P.px(10, 5, D); P.rect(4, 9, 9, 6, C.bla[1]); P.rect(4, 9, 9, 1, C.bla[0]); P.rect(7, 10, 3, 3, C.gul[1]); P.px(8, 10, C.gul[0]); },
  affisch: (P) => { P.rect(3, 1, 11, 14, C.vitt[0]); P.rect(4, 2, 9, 8, TEAL[1]); P.ellips(10, 4, 1, 1, C.gul[0]); P.rect(4, 8, 9, 2, C.gras[2]); P.rect(5, 11, 7, 1, C.rod[1]); P.rect(6, 13, 5, 1, C.sten[2]); P.rect(7, 5, 2, 4, C.rod[1]); },
  idag: (P) => { P.rect(2, 3, 13, 12, C.vitt[0]); P.rect(2, 3, 13, 4, C.rod[1]); P.rect(2, 3, 13, 1, C.rod[0]); P.rect(5, 1, 1, 4, C.sten[1]); P.rect(11, 1, 1, 4, C.sten[1]); stjarna(P, 4, 7, C.gul); P.rect(3, 14, 12, 1, C.vitt[2]); },
  butik: (P) => { P.rect(3, 5, 11, 10, C.gul[1]); P.rect(3, 5, 11, 1, C.gul[0]); P.rect(3, 13, 11, 2, C.gul[2]); P.ram(6, 1, 5, 6, C.gul[3]); P.rect(6, 5, 1, 2, D); P.rect(10, 5, 1, 2, D); P.rect(6, 9, 5, 2, C.rod[1]); },
  meny: (P) => { for (const y of [3, 7, 11]) { P.rect(3, y, 11, 2, C.papper[0]); P.rect(3, y + 1, 11, 1, C.papper[2]); } },
  gava: (P) => { P.rect(3, 7, 11, 8, C.rod[1]); P.rect(2, 5, 13, 3, C.rod[0]); P.rect(7, 5, 3, 10, C.gul[1]); P.ellips(6, 3, 2, 1, C.gul[1]); P.ellips(11, 3, 2, 1, C.gul[1]); P.rect(3, 14, 11, 1, C.rod[2]); },
  kamera: (P) => { P.rect(4, 6, 8, 6, D); P.rect(4, 6, 8, 1, 0x6a5c70); P.ellips(5, 4, 2, 2, C.sten[2]); P.ellips(10, 4, 2, 2, C.sten[2]); P.rect(12, 7, 3, 4, C.sten[1]); P.rect(7, 12, 2, 1, C.tra[2]); P.linje(7, 12, 4, 15, C.tra[2]); P.linje(8, 12, 11, 15, C.tra[2]); P.px(6, 8, C.rod[1]); },
  lampor: (P) => { P.rect(4, 2, 8, 6, D); P.rect(5, 3, 6, 4, C.gul[0]); P.rect(5, 6, 6, 1, C.gul[1]); P.rect(7, 8, 2, 5, C.sten[2]); P.linje(7, 12, 4, 15, C.sten[2]); P.linje(8, 12, 11, 15, C.sten[2]); P.px(13, 3, C.gul[0]); P.px(14, 5, C.gul[0]); P.px(2, 3, C.gul[0]); },
  ljud: (P) => { P.linje(2, 14, 10, 6, C.sten[1]); P.linje(3, 14, 11, 6, C.sten[2]); P.ellips(11, 5, 4, 3, D); P.ellips(10, 4, 2, 1, 0x6a5c70); },
  loge: (P) => { P.rect(4, 1, 9, 14, C.tra[2]); P.rect(5, 2, 7, 12, C.tra[1]); stjarna(P, 4, 3, C.gul); P.px(11, 11, C.gul[1]); },
  kostym: (P) => { P.rect(2, 2, 13, 1, C.sten[2]); P.rect(2, 2, 1, 13, C.sten[2]); P.rect(14, 2, 1, 13, C.sten[2]); P.rect(4, 4, 3, 8, C.rod[1]); P.rect(7, 4, 3, 6, C.gul[1]); P.rect(10, 4, 3, 9, C.bla[1]); for (const x of [5, 8, 11]) P.px(x, 3, C.sten[1]); },
  smink: (P) => { P.ellips(8, 5, 5, 4, C.gul[1]); P.ellips(8, 5, 4, 3, C.vatten[0]); P.px(6, 4, C.vitt[0]); P.rect(2, 10, 13, 2, C.tra[1]); P.rect(3, 12, 2, 3, C.tra[2]); P.rect(12, 12, 2, 3, C.tra[2]); P.rect(11, 7, 2, 3, C.rod[1]); },
  klipp: (P) => { P.rect(1, 5, 15, 7, D); for (let x = 2; x < 16; x += 3) { P.px(x, 6, C.vitt[0]); P.px(x, 10, C.vitt[0]); } P.rect(2, 7, 4, 3, TEAL[1]); P.rect(7, 7, 4, 3, C.gul[1]); P.rect(12, 7, 3, 3, C.rod[1]); },
  biograf: (P) => { P.rect(2, 6, 13, 9, C.rod[2]); P.rect(1, 2, 15, 4, C.gul[1]); P.rect(1, 2, 15, 1, C.gul[0]); for (let x = 2; x < 16; x += 3) P.px(x, 4, C.rod[1]); P.rect(6, 9, 5, 6, D); P.rect(3, 8, 2, 4, C.vitt[0]); P.rect(12, 8, 2, 4, C.vitt[0]); },
  fika: (P) => { P.rect(3, 6, 8, 8, C.vitt[0]); P.rect(3, 9, 8, 2, C.tra[2]); P.ram(10, 7, 4, 5, C.vitt[1]); P.px(5, 3, C.sten[0]); P.px(7, 2, C.sten[0]); P.px(9, 4, C.sten[0]); P.rect(2, 14, 10, 1, C.vitt[2]); },
  tavla: (P) => { P.rect(1, 2, 15, 8, C.tra[3]); P.rect(2, 3, 13, 6, C.vitt[0]); P.rect(3, 4, 5, 4, TEAL[1]); P.rect(9, 5, 5, 1, C.rod[1]); P.rect(9, 7, 4, 1, C.sten[2]); P.rect(4, 10, 2, 5, C.tra[2]); P.rect(11, 10, 2, 5, C.tra[2]); },
  hall: (P) => { P.rect(2, 7, 13, 8, C.rod[2]); for (let x = 4; x < 15; x += 3) P.rect(x, 7, 1, 8, C.rod[3]); for (let i = 0; i < 5; i++) P.rect(6 - i - 1, 2 + i, 6 + i * 2, 1, i & 1 ? C.tra[2] : C.tra[3]); P.rect(6, 9, 5, 6, D); P.rect(6, 9, 5, 1, C.vitt[0]); },
  team: (P) => { for (const [x, r] of [[4, C.rod], [12, C.bla], [8, C.gul]]) { P.ellips(x, x === 8 ? 5 : 4, 2, 2, C.hud[x % 5][1]); P.rect(x - 2, x === 8 ? 8 : 7, 5, 6, r[1]); P.rect(x - 2, x === 8 ? 8 : 7, 5, 1, r[0]); } },
  genre: (P) => { P.rect(3, 2, 11, 13, C.vitt[0]); P.rect(3, 14, 11, 1, C.vitt[2]); P.rect(5, 4, 7, 1, C.rod[1]); for (const y of [7, 9, 11]) P.rect(5, y, 7, 1, C.sten[2]); },
  klocka: (P) => { P.ellips(8, 8, 6, 6, C.tra[2]); P.ellips(8, 8, 5, 5, C.vitt[0]); P.rect(8, 4, 1, 5, D); P.rect(8, 8, 3, 1, C.rod[1]); },
  las: (P) => { P.ram(5, 2, 7, 8, C.sten[1]); P.ram(6, 3, 5, 7, C.sten[2]); P.rect(3, 7, 11, 8, C.gul[2]); P.rect(3, 7, 11, 1, C.gul[0]); P.rect(8, 10, 2, 3, D); },
  bock: (P) => { for (let i = 0; i < 3; i++) { P.linje(3, 8 + i, 6, 11 + i, C.gras[1 + (i > 1)]); P.linje(6, 11 + i, 13, 4 + i, C.gras[i > 1 ? 2 : 1]); } },
  hopp: (P) => { for (const x of [3, 9]) for (let i = 0; i < 5; i++) P.rect(x + i, 4 + i, 1, 9 - i * 2, i ? C.gul[1] : C.gul[0]); },
  van: (P) => { P.ellips(5, 6, 3, 3, C.hud[0][1]); P.ellips(12, 6, 3, 3, C.hud[3][1]); P.rect(2, 10, 7, 5, C.rod[1]); P.rect(9, 10, 6, 5, TEAL[1]); P.rect(2, 3, 7, 2, C.gul[2]); P.rect(9, 3, 6, 2, D); },
  musik: (P) => { P.rect(6, 2, 1, 10, D); P.rect(12, 2, 1, 9, D); P.rect(6, 2, 7, 2, D); P.ellips(4, 12, 2, 2, C.rod[1]); P.ellips(10, 11, 2, 2, C.rod[1]); },
  hogt: (P) => { P.rect(2, 6, 4, 5, C.sten[2]); for (let i = 0; i < 4; i++) P.rect(6 + i, 5 - i, 1, 7 + i * 2, C.sten[1]); P.rect(12, 6, 1, 5, C.gul[1]); P.rect(14, 4, 1, 9, C.gul[1]); },
  notis: (P) => { P.ellips(8, 7, 4, 5, C.gul[1]); P.rect(3, 10, 11, 2, C.gul[2]); P.rect(6, 4, 1, 5, C.gul[0]); P.rect(7, 13, 3, 1, C.gul[3]); },
  sprak: (P) => { P.ellips(8, 8, 6, 6, C.vatten[2]); P.ellips(6, 6, 3, 2, C.gras[1]); P.ellips(10, 10, 2, 2, C.gras[1]); P.px(5, 4, C.vatten[0]); },
  pris: (P) => { P.ellips(8, 3, 2, 2, C.gul[1]); P.rect(6, 5, 5, 6, C.gul[1]); P.rect(6, 5, 1, 6, C.gul[0]); P.rect(10, 5, 1, 6, C.gul[2]); P.rect(7, 11, 3, 1, C.gul[2]); P.rect(4, 12, 9, 3, D); P.rect(4, 12, 9, 1, 0x6a5c70); },
  stunt: (P) => { P.ellips(5, 12, 3, 3, D); P.ellips(13, 12, 2, 3, D); P.px(5, 12, C.sten[0]); P.px(13, 12, C.sten[0]); P.rect(5, 8, 8, 2, C.rod[1]); P.rect(11, 5, 1, 4, C.sten[1]); P.ellips(7, 4, 2, 2, C.gul[1]); P.rect(6, 6, 4, 3, C.bla[1]); },
  mega: (P) => { for (let i = 0; i < 9; i++) P.rect(4 + i, 7 - (i >> 1), 1, 3 + (i >> 1) * 2, i > 6 ? C.rod[0] : C.rod[1]); P.rect(2, 7, 2, 3, D); P.rect(5, 11, 2, 4, D); },
  dela: (P) => { P.rect(3, 7, 11, 8, C.vitt[0]); P.rect(4, 8, 9, 6, C.vitt[2]); P.rect(8, 1, 1, 9, TEAL[2]); P.linje(8, 1, 5, 4, TEAL[2]); P.linje(8, 1, 11, 4, TEAL[2]); },
  plus: (P) => { P.rect(4, 7, 9, 3, C.gras[1]); P.rect(7, 4, 3, 9, C.gras[1]); P.rect(4, 7, 9, 1, C.gras[0]); },
  fraga: (P) => { P.ellips(8, 8, 6, 6, TEAL[1]); P.rect(6, 4, 4, 2, C.vitt[0]); P.rect(9, 5, 2, 3, C.vitt[0]); P.rect(7, 8, 2, 2, C.vitt[0]); P.rect(7, 11, 2, 2, C.vitt[0]); },
  stil: (P) => { P.rect(3, 9, 5, 6, C.tra[2]); P.rect(4, 3, 3, 7, C.sten[1]); P.rect(3, 1, 5, 4, C.rod[1]); P.ellips(11, 11, 4, 3, C.lila[1]); P.px(10, 10, C.gul[0]); P.px(13, 11, C.vitt[0]); },
};
for (const [k, a] of Object.entries({ rals: 'kamera', vind: 0, rok: 0, regn: 0, tank: 0, kran: 0, gata: 0, orkester: 0, drake: 0, gronduk: 0, fontan: 0 })) if (a) IK[k] = IK[a];
Object.assign(IK, {
  rals: (P) => { P.rect(1, 6, 15, 1, C.sten[1]); P.rect(1, 11, 15, 1, C.sten[1]); for (let x = 2; x < 16; x += 4) P.rect(x, 4, 2, 10, C.tra[2]); }, vind: (P) => { P.ellips(8, 7, 6, 6, C.sten[2]); P.ellips(8, 7, 5, 5, C.vitt[0]); P.linje(4, 4, 12, 10, TEAL[2]); P.linje(12, 4, 4, 10, TEAL[2]); P.ellips(8, 7, 1, 1, C.rod[1]); P.rect(5, 14, 7, 1, C.sten[3]); },
  rok: (P) => { P.rect(2, 9, 8, 5, D); P.rect(10, 10, 2, 3, C.sten[2]); P.ellips(13, 8, 2, 2, C.vitt[0]); P.ellips(10, 5, 3, 2, C.vitt[1]); P.ellips(13, 3, 2, 2, C.vitt[0]); P.px(4, 11, C.rod[1]); }, regn: (P) => { P.rect(1, 3, 15, 2, C.sten[2]); P.rect(1, 3, 15, 1, C.sten[1]); for (let x = 2; x < 15; x += 3) for (let y = 6 + (x % 2) * 2; y < 15; y += 4) P.rect(x, y, 1, 2, C.vatten[1]); },
  tank: (P) => { P.rect(1, 5, 15, 9, C.sten[2]); P.rect(2, 6, 13, 7, C.vatten[2]); P.rect(2, 6, 13, 1, C.vatten[0]); P.ellips(8, 9, 2, 1, C.gul[1]); P.px(11, 9, C.gul[1]); }, kran: (P) => { P.linje(2, 13, 13, 3, C.gul[2]); P.linje(3, 13, 14, 3, C.gul[1]); P.rect(12, 3, 3, 4, D); P.rect(2, 12, 6, 3, C.sten[3]); },
  gata: (P) => { P.rect(1, 3, 6, 12, C.rod[2]); P.rect(9, 5, 6, 10, TEAL[1]); for (const [x, y] of [[2, 5], [4, 8], [10, 7], [12, 10]]) P.rect(x, y, 2, 2, C.gul[0]); }, orkester: (P) => { P.ellips(6, 11, 3, 3, C.tra[1]); P.ellips(6, 6, 2, 2, C.tra[1]); P.rect(6, 1, 1, 12, D); P.linje(11, 2, 13, 14, C.vitt[1]); },
  drake: (P) => { REKV.saga[0](P); }, gronduk: (P) => { P.rect(1, 2, 15, 1, C.sten[1]); P.rect(2, 3, 13, 11, 0x58c858); P.rect(2, 3, 13, 1, 0x9ae07a); P.rect(5, 4, 1, 10, 0x40a848); P.rect(11, 4, 1, 10, 0x40a848); }, fontan: (P) => { P.ellips(8, 13, 7, 2, C.sten[1]); P.ellips(8, 12, 5, 1, C.vatten[1]); P.rect(7, 7, 3, 5, C.sten[0]); P.linje(8, 3, 4, 8, C.vatten[0]); P.linje(8, 3, 12, 8, C.vatten[0]); P.px(8, 2, C.gul[0]); },
});
export const ikon = (n) => bild('i:' + n, 18, 18, (P) => { const q = Pix(17, 17); (IK[n] || IK.film)(q); for (let y = 0; y < 17; y++) for (let x = 0; x < 17; x++) if (q.get(x, y) >= 0) P.px(x + 1, y + 1, q.get(x, y)); });
const TOM = [0xe0d0b0, 0xc8b490, 0xa89470];
// stjärnor: 0 tom, 1 halv, 2 hel
export const stj = (n) => bild('s:' + n, 11, 11, (P) => { stjarna(P, 1, 1, n === 2 ? C.gul : TOM); if (n === 1) { const q = Pix(11, 11); stjarna(q, 1, 1, C.gul); for (let y = 0; y < 11; y++) for (let x = 0; x < 6; x++) if (q.get(x, y) >= 0) P.px(x, y, q.get(x, y)); } });

// de stora stjärnorna i tagningarna och på premiären: 17×17
const STOR = ['.......#.......', '.......#.......', '......###......', '......###......', '.....#####.....', '###############', '.#############.', '..###########..', '...#########...', '...#########...', '...#########...', '..#####.#####..', '..####...####..', '.###.......###.', '.#...........#.'];
export const stjS = (n) => bild('S:' + n, 17, 17, (P) => STOR.forEach((l, j) => [...l].forEach((ch, i) => { if (ch !== '#') return; const r = n === 2 || (n === 1 && i < 8) ? C.gul : TOM; P.px(i + 1, j + 1, i + j < 13 ? r[0] : i > 8 && j > 6 ? r[2] : r[1]); })));

// ---------- hunden Klappa: 26×20, sidvy åt höger. lage: sitt | ga | skall | sov ----------
export const klappa = (lage, fi) => bild(`h:${lage}:${fi}`, 28, 22, (P) => {
  const F = [0xfff8ec, 0xf0dcc0, 0xd0b490], M = C.tra; const sk = lage === 'skall' && fi & 1, up = sk ? -1 : 0;
  if (lage === 'sov') { P.ellips(11, 16, 8, 4, F[1]); P.ellips(10, 15, 6, 3, F[0]); P.ellips(19, 17, 4, 3, F[1]); P.rect(15, 15, 3, 4, M[2]); P.rect(19, 17, 2, 1, D); P.rect(6, 13, 5, 3, M[1]); return; }
  const g = lage === 'ga' ? [[0, 2], [1, 1], [2, 0], [1, 1]][fi & 3] : [0, 0]; P.rect(6, 10, 11, 6, F[1]); P.rect(6, 10, 11, 2, F[0]); P.rect(8, 10, 5, 3, M[1]); P.rect(6, 15, 11, 1, F[2]);
  for (const [x, d] of [[6, g[0]], [9, g[1]], [13, g[0]], [15, g[1]]]) P.rect(x, 16, 2, 4 - d, x % 2 ? F[2] : F[1]); const sv = (fi >> 1) & 1; P.linje(5, 10, 3, 7 - sv, F[0]); P.px(3, 6 - sv, F[0]);
  P.ellips(18, 7 + up, 4, 4, F[1]); P.ellips(17, 6 + up, 3, 3, F[0]); P.rect(13, 4 + up, 3, 6, M[2]); P.rect(13, 4 + up, 1, 6, M[1]); P.rect(21, 7 + up, 3, 3, F[0]); P.rect(23, 7 + up, 2, 1, D); P.px(19, 6 + up, D); P.px(19, 5 + up, F[0]); P.rect(15, 11 + up, 5, 1, C.rod[1]);
  if (sk) { P.rect(21, 10, 3, 1, C.rod[1]); P.rect(21, 11, 2, 1, F[1]); } else { P.rect(20, 10, 7, 5, D); P.rect(21, 12, 4, 1, C.vitt[1]); for (let i = 0; i < 7; i++) P.px(20 + i, 10, i & 1 ? C.vitt[0] : D); }
});

// ---------- hallen: 196×104. tier 0 lada, 1 målad studio, 2 guldstudio ----------
export const HB = 196, HH = 104;
const VAGG = [[C.tra[1], C.tra[2], C.tra[3], C.tra[4]], [TEAL[0], TEAL[1], TEAL[2], TEAL[3]], [0xf8e6c2, 0xf0d4a4, 0xd8b078, 0xa87c4c]];
const GOLV = [[0xd8a468, 0xc48c50, 0xa87040], [0xe0b078, 0xcc9860, 0xb07c48], [0xe8c090, 0xd8a870, 0xb88850]];
function rumBas(P, w, h, v, t) {
  const V = VAGG[t], G = GOLV[t]; P.rect(0, 0, w, h, V[1]); if (t === 0) for (let x = 0; x < w; x += 9) { P.rect(x, 0, 1, v, V[2]); P.rect(x + 1, 0, 1, v, V[0]); for (let y = (x * 7) % 19 + 5; y < v; y += 21) P.rect(x + 4, y, 2, 1, V[2]); }
  else { P.rect(0, 0, w, 3, V[0]); for (let x = 4; x < w; x += 12) for (let y = 7; y < v - 14; y += 10) P.px(x + (y % 20 > 9 ? 6 : 0), y, V[0]); P.rect(0, v - 13, w, 13, t === 1 ? C.tra[1] : C.rod[2]); P.rect(0, v - 13, w, 1, t === 1 ? C.tra[0] : C.gul[1]); for (let x = 6; x < w; x += 12) P.rect(x, v - 11, 1, 9, t === 1 ? C.tra[2] : C.rod[3]); }
  P.rect(0, v - 2, w, 2, V[3]); P.rect(0, v, w, h - v, G[1]); for (let y = v; y < h; y += 7) { P.rect(0, y, w, 1, G[2]); P.rect(0, y + 1, w, 1, G[0]); for (let x = ((y * 5) % 23) + 4; x < w; x += 31) P.rect(x, y + 1, 1, 6, G[2]); }
  P.rect(0, 0, 3, h, V[3]); P.rect(w - 3, 0, 3, h, V[3]); P.rect(0, 0, 1, h, V[2]); P.rect(w - 3, 0, 1, h, V[2]); P.rect(0, 0, w, 2, V[3]);
}
export const hall = (t) => bild('hall:' + t, HB, HH, (P) => {
  rumBas(P, HB, HH, 58, t); const r = C.rod; for (const s of [0, 1]) for (let i = 0; i < 30; i++) { const x = s ? HB - 4 - i : 3 + i, l = 56 - (i > 20 ? (i - 20) * 4 : 0); P.rect(x, 3, 1, l, i % 5 === 0 ? r[3] : i % 5 === 1 ? r[1] : r[2]); if (l > 40) P.px(x, 3 + l - 1, C.gul[2]); }
  P.rect(3, 3, HB - 6, 5, r[2]); P.rect(3, 3, HB - 6, 1, r[1]); for (let x = 6; x < HB - 6; x += 10) { P.ellips(x + 4, 8, 4, 3, r[2]); P.rect(x + 1, 7, 6, 1, r[1]); P.px(x + 4, 11, C.gul[1]); }
  for (let x = 30; x < HB - 30; x += 2) P.px(x, 98, (x >> 1) & 1 ? C.gul[1] : D); P.linje(62, 82, 66, 86, C.vitt[0]); P.linje(66, 82, 62, 86, C.vitt[0]); P.linje(120, 82, 124, 86, C.vitt[0]); P.linje(124, 82, 120, 86, C.vitt[0]);
}, false);
export const tomt = () => bild('tomt', HB, HH, (P) => { P.rect(4, 8, HB - 8, HH - 14, C.jord[1]); for (let i = 0; i < 120; i++) P.px(6 + hash(i, 1) * (HB - 12), 10 + hash(i, 2) * (HH - 18), i & 1 ? C.jord[0] : C.jord[2]); for (let x = 4; x < HB - 6; x += 16) { P.rect(x, 4, 3, 11, C.tra[2]); P.rect(x, 4, 1, 11, C.tra[0]); P.rect(x, HH - 14, 3, 11, C.tra[2]); } for (const y of [7, HH - 11]) P.rect(4, y, HB - 8, 2, C.tra[1]); P.rect(20, 66, 40, 4, C.tra[1]); P.rect(22, 62, 36, 4, C.tra[0]); P.rect(20, 70, 40, 3, C.tra[3]); for (let i = 0; i < 5; i++) P.rect(140 + (i % 3) * 11 - (i > 2 ? -5 : 0), 74 - (i > 2 ? 6 : 0), 10, 5, C.rod[2 - (i & 1)]); });

// ---------- rummen: 64×64, en per spår. niva 0 = tomt rum med tejpad ruta ----------
export const RB = 64, RH = 64;
const RUM = {
  loge(P, n) { const r = [C.tra, C.rod, C.lila][n]; P.rect(20, 10, 24, 30, C.tra[3]); P.rect(22, 12, 20, 28, r[1]); P.rect(22, 12, 20, 1, r[0]); P.rect(22, 12, 1, 28, r[0]); stjarna(P, 28, 17, C.gul); P.px(39, 28, C.gul[0]); P.rect(8, 46, 14, 8, r[2]); P.rect(8, 42, 14, 5, r[1]); P.rect(6, 44, 3, 10, r[2]); P.rect(21, 44, 3, 10, r[2]); if (n) { P.rect(48, 34, 4, 8, C.bla[1]); for (const [x, y] of [[47, 30], [51, 28], [54, 31]]) P.ellips(x, y, 2, 2, [C.rod[0], C.gul[1], C.vitt[0]][x % 3]); } if (n > 1) for (let x = 20; x < 46; x += 4) P.px(x, 9, C.gul[0]); },
  kostym(P, n) { P.rect(8, 16, 48, 2, C.sten[2]); P.rect(8, 16, 2, 32, C.sten[2]); P.rect(54, 16, 2, 32, C.sten[2]); const f = [C.rod, C.gul, C.bla, C.lila, C.gras, TEAL, C.vitt]; for (let i = 0; i < 4 + n * 2; i++) { const w = n ? 5 : 8, x = 11 + i * (w + 1), r = f[i % 7]; P.rect(x, 20, w, 20 - (i % 3) * 3, r[1]); P.rect(x, 20, 1, 20 - (i % 3) * 3, r[0]); P.rect(x + w - 1, 20, 1, 20 - (i % 3) * 3, r[2]); P.rect(x + 1, 18, 1, 2, C.sten[1]); } P.rect(12, 46, 9, 5, C.tra[4]); P.rect(24, 46, 10, 5, C.gul[2]); P.rect(24, 45, 10, 1, C.gul[0]); if (n) { P.ellips(44, 48, 6, 2, C.tra[1]); P.ellips(44, 46, 3, 3, C.tra[1]); } },
  smink(P, n) { P.rect(12, 10, 40, 24, n > 1 ? C.gul[2] : C.tra[3]); P.rect(15, 13, 34, 18, C.vatten[0]); P.linje(19, 27, 29, 14, C.vitt[0]); P.linje(22, 28, 32, 15, C.vitt[0]); for (let x = 14; x < 52; x += 6 - n) { P.px(x, 11, C.gul[0]); P.px(x + 1, 11, C.gul[0]); } P.rect(8, 38, 48, 4, C.tra[1]); P.rect(8, 38, 48, 1, C.tra[0]); P.rect(10, 42, 4, 11, C.tra[3]); P.rect(50, 42, 4, 11, C.tra[3]); for (const [x, c] of [[14, C.rod], [20, C.lila], [27, C.gul], [40, TEAL], [46, C.rod]]) { P.rect(x, 34, 3, 4, c[1]); P.px(x, 34, c[0]); } P.rect(26, 47, 12, 3, C.rod[1]); P.rect(31, 50, 2, 5, C.sten[2]); },
  klipp(P, n) { P.rect(8, 34, 48, 4, C.tra[1]); P.rect(8, 34, 48, 1, C.tra[0]); P.rect(10, 38, 5, 14, C.tra[3]); P.rect(49, 38, 5, 14, C.tra[3]); P.rect(24, 18, 17, 16, D); P.rect(26, 20, 13, 9, n ? C.gul[0] : C.vatten[1]); P.rect(29, 22, 3, 7, D); P.rect(34, 24, 3, 5, D); for (const x of [15, 48]) { P.ellips(x, 26, 6, 6, C.sten[2]); P.ellips(x, 26, 4, 4, C.sten[1]); P.ellips(x, 26, 1, 1, D); } if (n) for (let i = 0; i < 6; i++) { P.rect(12 + i * 7, 8, 1, 7 + (i % 3) * 3, D); P.rect(11 + i * 7, 9, 3, 2, C.gul[1]); } P.rect(20, 46, 9, 7, C.sten[2]); P.ellips(24, 46, 4, 1, C.sten[1]); if (n > 1) { P.ellips(40, 48, 4, 4, C.rod[1]); P.ellips(40, 48, 2, 2, C.rod[0]); } },
  fika(P, n) { P.rect(10, 26, 44, 18, C.rod[1]); for (let x = 10; x < 54; x += 8) P.rect(x, 26, 4, 18, C.vitt[0]); P.rect(8, 24, 48, 3, C.tra[1]); P.rect(8, 8, 48, 6, C.rod[1]); for (let x = 8; x < 56; x += 8) { P.rect(x, 8, 4, 6, C.vitt[0]); P.ellips(x + 2, 14, 2, 1, C.vitt[1]); P.ellips(x + 6, 14, 2, 1, C.rod[2]); } P.rect(10, 14, 2, 11, C.tra[3]); P.rect(52, 14, 2, 11, C.tra[3]); P.rect(15, 18, 7, 6, C.sten[1]); P.rect(17, 16, 3, 2, C.sten[2]); for (let i = 0; i < 2 + n; i++) { P.ellips(28 + i * 7, 22, 3, 2, [C.tra[1], C.rod[0], C.gul[1]][i % 3]); P.px(27 + i * 7, 21, C.vitt[0]); } P.ellips(18, 47, 5, 5, D); P.ellips(18, 47, 2, 2, C.sten[1]); P.ellips(46, 47, 5, 5, D); P.ellips(46, 47, 2, 2, C.sten[1]); },
  tavla(P, n) { P.rect(12, 36, 4, 20, C.tra[2]); P.rect(48, 36, 4, 20, C.tra[2]); P.rect(5, 8, 54, 30, n > 1 ? C.gul[2] : C.tra[3]); P.rect(7, 10, 50, 26, C.vitt[0]); P.rect(9, 12, 22, 22, TEAL[1]); P.ellips(24, 17, 3, 3, C.gul[0]); P.rect(9, 28, 22, 6, C.gras[2]); P.rect(17, 20, 5, 9, C.rod[1]); P.ellips(19, 18, 2, 2, C.hud[0][1]); P.rect(34, 14, 20, 4, C.rod[1]); P.rect(34, 21, 16, 2, C.sten[2]); P.rect(34, 25, 18, 2, C.sten[2]); if (n) for (let x = 7; x < 58; x += 5) { P.px(x, 8, C.gul[0]); P.px(x, 37, C.gul[0]); } stjarna(P, 38, 27, C.gul); },
};
export const rum = (k, niva, t) => bild(`rum:${k}:${niva ? 1 + Math.min(2, (niva - 1) >> 2) : 0}:${t}`, RB, RH, (P) => {
  const B = Pix(RB, RH); rumBas(B, RB, RH, 40, t); if (niva) { const F = Pix(RB, RH); RUM[k](F, Math.min(2, (niva - 1) >> 2)); F.kontur(); for (let i = 0; i < F.d.length; i++) if (F.d[i] >= 0) B.d[i] = F.d[i]; } else { for (let x = 12; x < 52; x += 4) { B.rect(x, 46, 2, 1, C.vitt[0]); B.rect(x, 58, 2, 1, C.vitt[0]); } for (let y = 46; y < 58; y += 4) { B.rect(12, y, 1, 2, C.vitt[0]); B.rect(51, y, 1, 2, C.vitt[0]); } }
  for (let y = 0; y < RH; y++) for (let x = 0; x < RB; x++) P.px(x, y, B.get(x, y));
}, false);
// ladbiografen 196×100: duk 72×40 vid (62,10), bänkar i tre rader
export const bio = (niva, t) => bild(`bio:${Math.min(3, (niva + 2) >> 2)}:${t}`, 196, 100, (P) => {
  const n = Math.min(3, (niva + 2) >> 2); rumBas(P, 196, 100, 56, t); P.rect(56, 6, 84, 46, n > 1 ? C.gul[2] : C.tra[3]); P.rect(56, 6, 84, 1, n > 1 ? C.gul[0] : C.tra[1]); P.rect(58, 8, 80, 42, C.vitt[1]); for (const s of [0, 1]) for (let i = 0; i < 16; i++) P.rect(s ? 141 + i : 39 + i, 3, 1, 52, i % 4 ? C.rod[2] : C.rod[1]);
  for (const x of [14, 170]) { P.rect(x, 20, 10, 14, C.tra[3]); P.rect(x + 2, 22, 6, 10, C.gul[0]); P.ellips(x + 5, 27, 9, 9, C.gul[0], 0.18); } for (let r = 0; r < 3; r++) { const y = 66 + r * 12; for (const x of n > 1 ? [28, 54, 80, 106, 132, 158] : [34, 86, 138]) { const w = n > 1 ? 12 : 26; if (n) { P.rect(x, y, w, 6, n > 1 ? C.rod[1] : C.tra[1]); P.rect(x, y, w, 1, n > 1 ? C.rod[0] : C.tra[0]); P.rect(x, y + 6, w, 2, n > 1 ? C.rod[3] : C.tra[3]); } else { P.rect(x, y, w, 7, C.gul[2]); P.rect(x, y, w, 2, C.gul[1]); for (let i = 1; i < w; i += 4) P.px(x + i, y + 4, C.gul[3]); } } }
}, false);

// ---------- saker i hallen ----------
const niv3 = (n) => (n > 7 ? 2 : n > 3 ? 1 : 0);
export const kamera = (n) => bild('kam:' + niv3(n), 34, 40, (P) => { const t = niv3(n), r = [C.tra, C.sten, C.gul][t]; P.linje(16, 20, 7, 36, r[2]); P.linje(17, 20, 26, 36, r[2]); P.linje(16, 20, 16, 37, r[3]); P.linje(17, 20, 17, 37, r[1]); P.rect(8, 9, 18, 12, t ? D : C.tra[2]); P.rect(8, 9, 18, 1, t ? 0x6a5c70 : C.tra[0]); P.ellips(11, 6, 4, 4, r[2]); P.ellips(21, 6, 4, 4, r[2]); P.ellips(11, 6, 2, 2, r[0]); P.ellips(21, 6, 2, 2, r[0]); P.rect(14, 2, 6, 7, r[1]); P.ellips(17, 5, 2, 2, C.vatten[1]); P.rect(25, 13, 4, 2, r[2]); P.px(11, 14, C.rod[1]); });
export const lampa = (n) => bild('lam:' + niv3(n), 22, 56, (P) => { const t = niv3(n); P.rect(10, 14, 2, 36, C.sten[2]); P.linje(10, 46, 4, 54, C.sten[3]); P.linje(11, 46, 17, 54, C.sten[3]); if (t < 1) { P.ellips(11, 8, 5, 5, C.gul[1]); P.ellips(10, 7, 3, 3, C.gul[0]); P.rect(7, 2, 9, 2, C.sten[3]); } else { P.rect(3, 2, 16, 12, t > 1 ? C.gul[2] : D); P.rect(5, 4, 12, 8, C.gul[0]); P.rect(11, 4, 1, 8, C.gul[2]); P.rect(5, 8, 12, 1, C.gul[2]); P.rect(1, 1, 2, 14, C.sten[3]); P.rect(19, 1, 2, 14, C.sten[3]); } });
export const bom = (n) => bild('bom:' + niv3(n), 50, 14, (P) => { for (let i = 0; i < 38; i++) P.rect(1 + i, 11 - (i >> 3), 1, 1, niv3(n) > 1 ? C.gul[1] : C.sten[1]); P.ellips(42, 7, 6, 3, niv3(n) ? D : C.sten[3]); P.ellips(41, 6, 4, 1, C.sten[1]); });
export const stol = (rod) => bild('stol:' + !!rod, 20, 22, (P) => { const r = rod ? C.rod : TEAL; P.linje(4, 11, 15, 20, C.tra[2]); P.linje(15, 11, 4, 20, C.tra[1]); P.rect(3, 10, 14, 3, r[1]); P.rect(3, 10, 14, 1, r[0]); P.rect(3, 2, 2, 10, C.tra[1]); P.rect(15, 2, 2, 10, C.tra[1]); P.rect(4, 2, 12, 5, r[1]); P.rect(4, 2, 12, 1, r[0]); });
export const lada = () => bild('lada', 20, 18, (P) => { P.rect(1, 3, 17, 13, C.tra[1]); P.rect(1, 3, 17, 2, C.tra[0]); P.ram(1, 5, 17, 11, C.tra[3]); P.linje(3, 6, 15, 14, C.tra[2]); });
export const rals = () => bild('ralsar', 110, 9, (P) => { for (let x = 2; x < 108; x += 8) P.rect(x, 1, 3, 7, C.tra[2]); P.rect(0, 2, 110, 1, C.sten[0]); P.rect(0, 6, 110, 1, C.sten[1]); });

// ---------- backlotten: prylarna 44–60 breda ----------
const PR = {
  vind: [34, 38, (P) => { P.ellips(16, 14, 12, 12, C.sten[2]); P.ellips(16, 14, 10, 10, C.vitt[1]); for (const a of [0, 1.05, 2.1]) { const c = Math.cos(a) * 9, s = Math.sin(a) * 9; P.linje(16 - c, 14 - s, 16 + c, 14 + s, TEAL[2]); P.linje(17 - c, 14 - s, 17 + c, 14 + s, TEAL[1]); } P.ellips(16, 14, 2, 2, C.rod[1]); P.rect(14, 26, 5, 8, C.sten[3]); P.rect(8, 33, 17, 3, C.sten[3]); }],
  rok: [40, 30, (P) => { P.rect(3, 14, 20, 12, D); P.rect(3, 14, 20, 2, 0x6a5c70); P.rect(23, 17, 6, 5, C.sten[2]); P.ellips(33, 16, 4, 4, C.vitt[0]); P.ellips(30, 9, 5, 4, C.vitt[1]); P.ellips(35, 5, 3, 3, C.vitt[0]); P.ellips(8, 21, 2, 2, C.rod[1]); P.rect(5, 26, 4, 2, C.sten[3]); P.rect(17, 26, 4, 2, C.sten[3]); }],
  regn: [48, 44, (P) => { P.rect(3, 4, 3, 38, C.sten[2]); P.rect(41, 4, 3, 38, C.sten[2]); P.rect(3, 3, 41, 4, C.sten[1]); P.rect(3, 3, 41, 1, C.sten[0]); for (let x = 8; x < 40; x += 5) P.rect(x, 7, 2, 2, C.sten[3]); P.ellips(24, 40, 16, 2, C.vatten[1]); }],
  tank: [66, 34, (P) => { P.rect(2, 8, 60, 22, C.sten[2]); P.rect(2, 8, 60, 2, C.sten[0]); P.rect(5, 11, 54, 16, C.vatten[2]); P.rect(5, 11, 54, 2, C.vatten[0]); for (let i = 0; i < 12; i++) P.rect(7 + hash(i, 1) * 48, 14 + hash(i, 2) * 11, 4, 1, C.vatten[1]); P.rect(24, 9, 16, 4, C.tra[2]); for (let i = 0; i < 7; i++) P.rect(32 - i, 1 + i, 1 + i, 1, C.vitt[0]); P.rect(33, 1, 1, 8, C.tra[3]); }],
  kran: [70, 56, (P) => { P.rect(6, 42, 26, 8, C.gul[2]); P.rect(6, 42, 26, 2, C.gul[1]); P.ellips(11, 51, 4, 3, D); P.ellips(27, 51, 4, 3, D); for (let i = 0; i < 42; i++) P.rect(16 + i, 42 - Math.round(i * 0.75), 2, 4, i % 6 < 2 ? C.gul[3] : C.gul[1]); P.rect(54, 9, 11, 8, D); P.rect(54, 9, 11, 1, 0x6a5c70); P.rect(64, 11, 4, 4, C.sten[1]); P.rect(56, 6, 3, 3, C.sten[2]); P.rect(61, 6, 3, 3, C.sten[2]); }],
  gata: [92, 60, (P) => { for (const [x, w, h, r] of [[2, 26, 46, C.rod], [29, 30, 52, C.gul], [60, 28, 44, TEAL]]) { P.rect(x, 56 - h, w, h, r[1]); P.rect(x, 56 - h, w, 3, r[0]); P.rect(x, 56 - h, 1, h, r[0]); P.rect(x + w - 2, 56 - h, 2, h, r[2]); for (let y = 62 - h; y < 36; y += 11) for (const q of [4, w - 11]) { P.rect(x + q, y, 7, 7, C.vitt[0]); P.rect(x + q + 1, y + 1, 5, 5, C.vatten[1]); } P.rect(x + (w >> 1) - 4, 42, 8, 14, C.tra[3]); P.rect(x + 2, 38, w - 4, 3, C.vitt[0]); for (let i = x + 2; i < x + w - 4; i += 6) P.rect(i, 38, 3, 3, r[2]); } }],
  orkester: [56, 40, (P) => { P.ellips(28, 30, 26, 8, C.tra[3]); P.ellips(28, 28, 25, 7, C.tra[1]); for (const [x, r] of [[12, C.tra], [40, C.gul]]) { P.ellips(x, 24, 4, 4, r[1]); P.ellips(x, 17, 3, 3, r[1]); P.rect(x, 7, 1, 20, D); } P.rect(22, 17, 12, 9, D); P.rect(23, 21, 10, 2, C.vitt[0]); P.rect(24, 12, 8, 5, D); }],
  drake: [62, 48, (P) => { const N = C.gras; P.ellips(30, 32, 18, 9, N[2]); P.ellips(28, 30, 16, 7, N[1]); P.rect(42, 12, 7, 22, N[2]); P.rect(42, 12, 3, 22, N[1]); P.ellips(48, 10, 8, 6, N[1]); P.rect(50, 10, 9, 5, N[0]); P.rect(48, 7, 2, 3, D); P.px(48, 7, C.vitt[0]); P.px(57, 11, D); P.rect(43, 2, 2, 4, C.gul[2]); P.rect(49, 2, 2, 4, C.gul[2]); for (let i = 0; i < 6; i++) P.rect(16 + i * 5, 20 - (i & 1), 3, 4, C.gul[1]); P.linje(13, 32, 3, 24, N[2]); P.linje(13, 33, 3, 25, N[2]); P.rect(20, 38, 5, 7, N[3]); P.rect(36, 38, 5, 7, N[3]); P.linje(24, 24, 14, 8, C.rod[1]); for (let i = 0; i < 12; i++) P.rect(14 + i, 8 + i, 12 - i, 1, i % 4 ? C.rod[1] : C.rod[2]); }],
  gronduk: [60, 46, (P) => { P.rect(2, 2, 56, 2, C.sten[1]); P.rect(2, 2, 2, 42, C.sten[2]); P.rect(56, 2, 2, 42, C.sten[2]); P.rect(5, 4, 50, 34, 0x58c858); for (let x = 9; x < 54; x += 9) { P.rect(x, 5, 2, 33, 0x40a848); P.rect(x + 2, 5, 1, 33, 0x9ae07a); } P.rect(5, 38, 50, 5, 0x58c858); P.rect(5, 38, 50, 1, 0x40a848); }],
  fontan: [54, 50, (P) => { P.ellips(26, 40, 24, 7, C.sten[2]); P.ellips(26, 38, 23, 6, C.sten[0]); P.ellips(26, 38, 19, 4, C.vatten[1]); P.rect(23, 20, 7, 19, C.sten[1]); P.rect(23, 20, 2, 19, C.sten[0]); P.ellips(26, 21, 10, 3, C.sten[0]); P.ellips(26, 20, 7, 1, C.vatten[0]); for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++); stjarna(P, 22, 6, C.gul); }],
  stunt: [80, 30, (P) => { for (let i = 0; i < 16; i++) P.rect(3 + i, 24 - (i >> 1), 1, 4 + (i >> 1), i & 1 ? C.tra[1] : C.tra[2]); for (let i = 0; i < 16; i++) P.rect(76 - i, 24 - (i >> 1), 1, 4 + (i >> 1), i & 1 ? C.tra[1] : C.tra[2]); for (let i = 0; i < 4; i++) { P.ellips(29 + i * 7, 23, 3, 4, D); P.ellips(29 + i * 7, 23, 1, 2, C.jord[1]); } P.rect(19, 2, 1, 14, C.sten[1]); P.rect(20, 2, 8, 5, C.rod[1]); P.rect(24, 2, 2, 5, C.vitt[0]); }],
};
export const pryl = (k) => PR[k] && bild('p:' + k, PR[k][0], PR[k][1], PR[k][2]);

// ---------- marken ----------
export const gras = (v) => bild('gras:' + v, 16, 16, (P) => { P.rect(0, 0, 16, 16, C.gras[1]); for (let i = 0; i < 6; i++) { const x = hash(i, v) * 15, y = hash(i, v, 3) * 15; P.px(x, y, C.gras[i & 1 ? 2 : 0]); P.px(x + 1, y, C.gras[i & 1 ? 2 : 0]); if (i < 2) P.px(x, y - 1, C.gras[2]); } if (v === 2) { P.px(5, 6, C.gul[0]); P.px(11, 11, C.vitt[0]); } }, false);
export const gata = (v) => bild('gata:' + v, 16, 16, (P) => { P.rect(0, 0, 16, 16, C.sand[1]); for (let i = 0; i < 7; i++) P.px(hash(i, v + 9) * 16, hash(i, v + 9, 3) * 16, i & 1 ? C.sand[2] : C.sand[0]); if (v & 1) { P.ellips(5, 7, 2, 1, C.sand[2]); P.rect(4, 6, 2, 1, C.sand[0]); } }, false);
export const trad = (v) => bild('trad:' + v, 34, 42, (P) => { P.rect(15, 26, 5, 13, C.tra[3]); P.rect(15, 26, 2, 13, C.tra[2]); const g = v ? [0xf6c070, 0xe89840, 0xc87428, 0x9a4e1e] : [C.gras[0], C.gras[2], C.gras[3], C.gras[4]]; for (const [x, y, r] of [[17, 18, 13], [10, 21, 8], [25, 21, 8]]) P.ellips(x, y, r, r - 2, g[3]); for (const [x, y, r] of [[16, 16, 11], [10, 19, 7], [24, 19, 7]]) P.ellips(x, y, r, r - 2, g[2]); P.ellips(14, 13, 8, 6, g[1]); P.ellips(11, 11, 4, 3, g[0]); for (let i = 0; i < 7; i++) P.px(6 + hash(i, v) * 22, 8 + hash(i, v, 2) * 16, g[0]); });
export const buske = (v) => bild('buske:' + v, 20, 14, (P) => { P.ellips(9, 8, 8, 4, C.gras[4]); P.ellips(8, 7, 7, 4, C.gras[3]); P.ellips(6, 5, 4, 2, C.gras[1]); for (let i = 0; i < 4; i++) P.px(3 + i * 4, 5 + (i & 1) * 3, v ? C.rod[0] : C.gul[1]); });
export const lykta = () => bild('lykta', 12, 36, (P) => { P.rect(5, 10, 2, 23, D); P.rect(3, 32, 6, 2, D); P.rect(3, 3, 6, 7, C.gul[0]); P.rect(3, 3, 6, 1, C.gul[1]); P.rect(2, 1, 8, 2, D); P.rect(5, 0, 2, 1, D); });
export const ror = (n) => bild('mynt3:' + n, 12, 12, (P) => { const w = [4, 3, 1, 3][n]; P.ellips(5, 5, w, 4, C.gul[2]); P.ellips(5, 5, Math.max(0, w - 1), 3, C.gul[1]); P.px(5 - (w >> 1), 3, C.gul[0]); });

// ---------- skådespelarna: figur.js-utseenden och kostym per genre ----------
const L = (body, skin, hair, hcol, top, tcol, bot, bcol, hat = 3, hatc = 0, acc = 3) => ({ body, skin, hair, hcol, top, tcol, bot, bcol, hat, hatc, acc });
export const UTSEENDE = {
  bo: L(0, 0, 0, 0, 1, 1, 1, 0), tilda: L(1, 1, 3, 1, 4, 2, 1, 2), gus: L(0, 2, 5, 2, 10, 6, 13, 0, 3, 0, 12), wilma: L(1, 0, 4, 0, 6, 3, 3, 9), orson: L(0, 1, 18, 5, 17, 13, 11, 2, 3, 0, 2), nova: L(1, 2, 15, 3, 12, 9, 4, 5), cecily: L(1, 1, 7, 1, 0, 0, 5, 4, 3, 0, 21), hugo: L(0, 3, 18, 3, 9, 8, 4, 5, 3, 0, 18),
  morris: L(0, 1, 18, 3, 9, 15, 4, 5, 3, 0, 12), edda: L(1, 1, 20, 3, 4, 8, 5, 5, 3, 0, 17), rocco: L(0, 3, 10, 3, 3, 1, 3, 0), amira: L(1, 3, 13, 9, 19, 9, 10, 1), basil: L(0, 0, 0, 2, 17, 12, 11, 2, 21, 6, 12), june: L(1, 4, 6, 3, 21, 14, 11, 9, 3, 0, 2), salty: L(0, 2, 5, 5, 14, 4, 9, 10, 15, 0), coral: L(1, 3, 19, 3, 14, 7, 13, 7, 3, 0, 6),
  dusty: L(0, 2, 0, 1, 1, 1, 1, 0, 8, 6), sadie: L(1, 0, 11, 0, 15, 4, 14, 2), melody: L(1, 2, 9, 3, 12, 7, 6, 4, 3, 0, 19), felix: L(0, 4, 5, 3, 9, 5, 4, 5, 21, 5), ivy: L(1, 1, 17, 7, 4, 16, 5, 3, 4), tor: L(0, 1, 19, 1, 17, 16, 11, 11, 3, 0, 12), max: L(0, 3, 18, 3, 2, 4, 0, 6), stella: L(1, 0, 8, 1, 2, 3, 2, 0, 3, 0, 6), dotty: L(1, 1, 14, 4, 0, 7, 2, 4, 3, 0, 21),
};
const KOST = { komedi: { hat: 17, top: 10, tcol: 3, acc: 3 }, aventyr: { hat: 20, hatc: 6, top: 21, tcol: 12, bot: 12, bcol: 9, acc: 4 }, rymd: { hat: 13, top: 8, tcol: 0, bot: 4, bcol: 1, acc: 3 }, kostym: { hat: 3, top: 9, tcol: 5, bot: 4, bcol: 5, acc: 17 }, rysare: { hat: 14, hatc: 3, top: 17, tcol: 8, bot: 4, bcol: 5, acc: 3 }, sport: { hat: 23, hatc: 4, top: 2, tcol: 1, bot: 3, bcol: 0, acc: 7 }, deckare: { hat: 20, hatc: 7, top: 6, tcol: 12, bot: 4, bcol: 2, acc: 3 }, sjo: { hat: 12, hatc: 5, top: 14, tcol: 1, bot: 9, bcol: 2, acc: 15 }, western: { hat: 8, hatc: 6, top: 1, tcol: 1, bot: 1, bcol: 0, acc: 0 }, musikal: { hat: 19, hatc: 3, top: 12, tcol: 11, bot: 8, bcol: 5, acc: 18 }, saga: { hat: 11, hatc: 2, top: 11, tcol: 13, bot: 4, bcol: 1, acc: 3 }, hjalte: { hat: 3, top: 2, tcol: 4, bot: 0, bcol: 6, acc: 8 } };
const kminne = new Map();
export function look(s, genre = null) { const k = s + ':' + genre; if (!kminne.has(k)) { const u = { ...UTSEENDE[s], ...(genre ? KOST[genre] : {}) }; if (genre === 'kostym' && u.body) { u.bot = 5; u.top = 0; u.tcol = 5; u.bcol = 4; u.acc = 21; } kminne.set(k, window.FIGUR.norm(u)); } return kminne.get(k); }
export const TEAMLOOK = [L(0, 1, 0, 2, 2, 8, 1, 1, 1, 4), L(1, 3, 4, 3, 5, 9, 1, 0, 3, 0, 19), L(0, 4, 5, 3, 19, 3, 12, 11, 7, 6), L(1, 0, 9, 0, 16, 6, 11, 2, 1, 1)].map((l) => window.FIGUR.norm(l));
export const REGI = window.FIGUR.norm(L(1, 2, 9, 2, 17, 1, 11, 9, 21, 4, 0));
export const slumpLook = (r) => window.FIGUR.norm({ body: r() * 2 | 0, skin: r() * 5 | 0, hair: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 18, 21][r() * 12 | 0], hcol: r() * 6 | 0, hat: r() < 0.35 ? [0, 1, 7, 8, 20, 21][r() * 6 | 0] : 3, hatc: r() * 9 | 0, top: [0, 1, 2, 4, 5, 15, 17, 18][r() * 8 | 0], tcol: r() * 17 | 0, bot: [1, 2, 4, 5, 10, 11][r() * 6 | 0], bcol: r() * 13 | 0, acc: [3, 3, 3, 0, 2, 16][r() * 6 | 0] });
export const portratt = (s, genre) => { const k = `port:${s}:${genre || ''}`; if (!minne.has(k)) { const c = document.createElement('canvas'); c.width = 64; c.height = 60; window.FIGUR.rita(c.getContext('2d'), look(s, genre), 'idle', 0, 0, 32, 62); minne.set(k, c); } return minne.get(k); };

// ---------- affischen 60×84 bildpunkter: kulissen, stjärnan i kostym och manusets sak ----------
export function affisch(genre, manus, stjarna) {
  const k = `aff:${genre}:${manus}:${stjarna || ''}`; if (minne.has(k)) return minne.get(k);
  const P = Pix(60, 84), S = Pix(KW, KH), f = { komedi: C.gul, aventyr: C.gras, rymd: C.bla, kostym: C.lila, rysare: C.lila, sport: C.rod, deckare: C.skiffer, sjo: C.vatten, western: C.jord, musikal: C.rod, saga: C.gul, hjalte: C.bla }[genre]; scen(S, genre);
  P.rect(0, 0, 60, 84, C.tra[3]); P.rect(1, 1, 58, 82, C.tra[1]); P.rect(2, 2, 56, 80, C.vitt[0]); P.rect(4, 4, 52, 60, f[2]); const x0 = [8, 30, 50, 20, 40][manus]; for (let y = 0; y < 50; y++) for (let x = 0; x < 52; x++) P.px(4 + x, 14 + y, S.get(Math.min(KW - 1, x0 + x), y)); for (let y = 0; y < 10; y++) for (let x = 0; x < 52; x++) P.px(4 + x, 4 + y, S.get(Math.min(KW - 1, x0 + x), 0)); for (let y = 0; y < 14; y++) for (let x = 0; x < 52; x++) if ((14 - y) / 15 > A.bayer(x, y)) P.px(4 + x, 63 - y, f[3] ?? f[2]);
  P.rect(4, 64, 52, 2, C.gul[1]); P.rect(8, 69, 44, 4, C.rod[2]); P.rect(8, 69, 44, 1, C.rod[1]); P.rect(16, 75, 28, 1, C.sten[1]); P.rect(20, 78, 20, 1, C.sten[1]);
  const c = document.createElement('canvas'); c.width = 120; c.height = 168; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(P.canvas(), 0, 0, 120, 168); g.save(); g.beginPath(); g.rect(8, 8, 104, 120); g.clip(); if (stjarna) window.FIGUR.rita(g, look(stjarna, genre), 'jubel', 0, 0, 78, 126); g.drawImage(rekv(genre, manus), stjarna ? 10 : 24, stjarna ? 74 : 40, stjarna ? 36 : 72, stjarna ? 36 : 72); g.restore(); minne.set(k, c); return c;
}

// ---------- menyernas ramar som bild-URL:er (9-delas med border-image, 1 bildpunkt = 2 px) ----------
const url = (w, h, f) => { const P = Pix(w, h), c = document.createElement('canvas'); f(P); c.width = w * 2; c.height = h * 2; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(P.canvas(), 0, 0, w * 2, h * 2); return `url(${c.toDataURL()})`; };
const hornTa = (P, w, h) => { for (const [x, y] of [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1], [1, 0], [0, 1], [w - 2, 0], [w - 1, 1], [0, h - 2], [1, h - 1], [w - 2, h - 1], [w - 1, h - 2]]) P.d[y * w + x] = -1; };
const knapp = (r, ner) => url(16, 18, (P) => { const y = ner ? 2 : 0; P.rect(0, y, 16, 18 - y, r[3]); P.rect(1, y + 1, 14, 16 - y, r[2]); P.rect(1, y + 1, 14, ner ? 14 : 12, r[1]); P.rect(1, y + 1, 14, 1, r[0]); P.rect(1, y + 1, 1, 12, r[0]); if (!ner) hornTa(P, 16, 18); else { hornTa(P, 16, 18); for (const x of [0, 1, 14, 15]) P.d[2 * 16 + x] = -1; P.d[3 * 16] = P.d[3 * 16 + 15] = -1; } });
export function menyBilder() {
  const G = [C.gras[0], C.gras[2], C.gras[3], C.gras[4]], Y = [C.gul[0], C.gul[1], C.gul[2], C.gul[3]], GR = [C.vitt[1], C.papper[2], C.papper[3], C.papper[4]], V = {
    '--gron': knapp(G), '--gron2': knapp(G, 1), '--gul': knapp(Y), '--gul2': knapp(Y, 1), '--rod': knapp(C.rod), '--rod2': knapp(C.rod, 1), '--teal': knapp(TEAL), '--teal2': knapp(TEAL, 1), '--gra': knapp(GR), '--gra2': knapp(GR, 1),
    '--kort': url(16, 16, (P) => { P.rect(0, 0, 16, 16, C.papper[4]); P.rect(1, 1, 14, 14, C.papper[1]); P.rect(1, 1, 14, 1, 0xfffaf0); P.rect(1, 2, 14, 12, C.papper[0]); P.rect(1, 13, 14, 2, C.papper[2]); hornTa(P, 16, 16); }), '--kortval': url(16, 16, (P) => { P.rect(0, 0, 16, 16, C.gul[3]); P.rect(1, 1, 14, 14, C.gul[1]); P.rect(2, 2, 12, 12, C.gul[0]); P.rect(3, 3, 10, 10, 0xfffadc); hornTa(P, 16, 16); }),
    '--remsa': url(12, 12, (P) => { P.rect(0, 0, 12, 12, D); P.rect(0, 0, 12, 1, 0x5a4a50); P.rect(3, 4, 6, 5, C.papper[1]); P.rect(3, 4, 6, 1, C.papper[0]); }),
    '--ruta': url(24, 24, (P) => { P.rect(0, 0, 24, 24, D); P.rect(1, 1, 22, 22, C.rod[3]); P.rect(1, 1, 22, 1, C.rod[1]); P.rect(2, 2, 20, 20, C.rod[2]); P.rect(3, 3, 18, 18, C.gul[2]); P.rect(3, 3, 18, 1, C.gul[0]); P.rect(4, 4, 16, 16, C.papper[1]); P.rect(5, 5, 14, 14, C.papper[0]); hornTa(P, 24, 24); }),
    '--bricka': url(16, 16, (P) => { P.rect(0, 0, 16, 16, D); P.rect(1, 1, 14, 14, C.tra[3]); P.rect(1, 1, 14, 1, C.tra[1]); P.rect(1, 13, 14, 2, C.tra[4]); hornTa(P, 16, 16); }),
    '--biljett': url(20, 16, (P) => { P.rect(0, 0, 20, 16, C.gul[3]); P.rect(1, 1, 18, 14, C.gul[1]); P.rect(1, 1, 18, 1, C.gul[0]); P.rect(1, 13, 18, 2, C.gul[2]); for (let y = 2; y < 14; y += 4) for (const x of [0, 19]) { P.d[y * 20 + x] = -1; P.d[(y + 1) * 20 + x] = -1; } }),
    '--bubbla': url(16, 16, (P) => { P.rect(0, 0, 16, 16, C.tra[4]); P.rect(1, 1, 14, 14, 0xfffaf0); P.rect(1, 13, 14, 2, C.papper[2]); hornTa(P, 16, 16); }),
  }; for (const k in V) document.documentElement.style.setProperty(k, V[k]);
}
export const TEALR = TEAL;

// ---------- appikonen (64×64): Klappa med klaffbrädan i munnen framför den röda ridån ----------
export const appikon = () => bild('appikon', 64, 64, (P) => {
  // ridån: breda mörka veck och en gul kappa högst upp
  for (let x = 0; x < 64; x++) { const v = [1, 1, 2, 2, 2, 3, 3, 2][x & 7]; P.rect(x, 0, 1, 64, C.rod[v]); }
  // strålkastarens runda ljus bakom hunden
  P.ellips(32, 33, 30.4, 28.4, C.gul[2]); P.ellips(32, 33, 28.4, 26.4, C.gul[1]); P.ellips(32, 32, 25.4, 23.4, C.gul[0]);
  P.rect(0, 0, 64, 5, C.gul[1]); P.rect(0, 0, 64, 1, C.gul[0]); P.rect(0, 5, 64, 1, C.gul[3]); for (let x = 0; x < 64; x += 4) { P.rect(x, 6, 3, 2, C.gul[2]); P.px(x + 1, 8, C.gul[2]); }
  const H = Pix(64, 64), F = [0xfff8ec, 0xf0dcc0, 0xd0b490], M = C.tra;
  H.ellips(32, 61, 16.4, 9.4, F[1]); H.ellips(30, 60, 11.4, 8.4, F[0]);
  // öronen
  H.ellips(12, 30, 6.4, 12.4, M[3]); H.ellips(12, 28, 5.4, 10.4, M[2]); H.rect(9, 22, 2, 8, M[1]); H.ellips(52, 30, 6.4, 12.4, M[4]); H.ellips(52, 28, 5.4, 10.4, M[3]); H.rect(49, 21, 2, 7, M[2]);
  // huvudet och fläcken runt ögat
  H.ellips(32, 28, 19.4, 17.4, F[2]); H.ellips(31, 27, 18.4, 16.4, F[1]); H.ellips(28, 23, 13.4, 11.4, F[0]);
  H.ellips(42, 24, 8.4, 8.4, M[1]); H.ellips(41, 23, 6.4, 6.4, M[0]);
  // ögonen, ögonbrynen och nosen
  for (const x of [20, 39]) { H.rect(x + 1, 20, 4, 9, D); H.rect(x, 21, 6, 7, D); H.rect(x + 1, 21, 2, 3, C.vitt[0]); H.px(x + 4, 26, C.sten[2]); }
  H.rect(20, 16, 5, 1, M[2]); H.rect(40, 15, 5, 1, M[3]);
  H.ellips(32, 36, 10.4, 6.4, F[0]); H.rect(28, 30, 9, 4, D); H.rect(29, 29, 7, 1, D); H.rect(30, 34, 5, 1, D); H.rect(29, 30, 3, 1, C.sten[1]);
  H.kontur(); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const c = H.get(x, y); if (c >= 0) P.px(x, y, c); }
  // klaffbrädan i munnen
  const K = Pix(64, 64); K.rect(9, 44, 46, 17, D); K.rect(9, 44, 46, 1, C.sten[4]); K.rect(9, 45, 1, 16, C.sten[4]);
  for (let y = 0; y < 7; y++) for (let x = 0; x < 46; x++) { const s = ((x + y) / 5 | 0) & 1; K.px(9 + x, 37 + y, s ? C.vitt[y > 5 ? 2 : 0] : D); }
  STOR.forEach((l, j) => [...l].forEach((c, i) => { if (c === '#') K.px(24 + i, 45 + j, C.gul[j < 6 ? 1 : 2]); }));
  K.kontur(); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const c = K.get(x, y); if (c >= 0) P.px(x, y, c); }
  P.rect(27, 36, 11, 2, F[0]); P.rect(28, 38, 9, 1, F[2]);
}, false);
