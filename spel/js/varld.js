// Studion på duken: backlotten överst, hallarna, rummen, ladbiografen och gatan. Allt ritas i 2×2-pixlar.
// Rörelserna (skådespelare, team, hund, publik) lever här. Reglerna och pengarna ligger i studio.js.
import * as G from './grafik.js';
import * as M from './studio.js';
import { FIKA } from './balans.js';
import * as Hav from './varldhav.js';
const F = window.FIGUR, W = 416, HX = 12, RX = 16, r2 = G.rita2;
export const H = { hall: 244, rum: 128, bio: 200, gata: 150 };
const RUMMEN = ['loge', 'kostym', 'smink', 'klipp', 'fika', 'tavla'];
const BACK = [['gata', 'kran'], ['regn', 'drake', 'gronduk'], ['tank', 'fontan', 'orkester'], ['stunt', 'rok', 'vind']], BACKH = [142, 126, 136, 100];
let duk, g, bw = 390, bh = 844, t = 0, y0 = 0, mal = null, topp = 120, bott = 90;
export let L = null;   // den uträknade layouten
// två platser: dalen med hall 1–4 och havet med hall 5–7. Bara den ena ritas, och byt() går över med en våg
let plats = 'dal', vag = 0; export const vidHavet = () => plats === 'hav', platsFor = (i) => (i >= Hav.HAVHALL ? 'hav' : 'dal'), havspryl = (k) => Hav.HAVPRYL.includes(k);
export const forsta = () => (vidHavet() ? Hav.HAVHALL : 0);
export function byt(p) { if (p === plats || (p === 'hav' && !M.havet())) return false; const bk = bygge?.klar; plats = p; vag = 1; bygge = null; if (nyast) { nyast.klar?.(); nyast = null; } folk.forEach((f) => { f.bubbla = 0; }); hund.hall = forsta(); hund.lage = 'sitt'; hund.t = 2; lagg(); y0 = hem(); mal = null; bk?.(); return true; }
// första lediga hallen där man står (−1 om alla är upptagna)
export const ledigHar = () => M.S.hallar.findIndex((f, i) => !f && platsFor(i) === plats);
export const oy = () => Math.round(y0 / 2) * 2, ox = () => Math.round((bw - W) / 4) * 2;
const riktig = () => (vidHavet() ? 3 : M.niva() > 6 ? 2 : M.niva() > 3 ? 1 : 0);
// ombyggnaden på nivå 4 och 7: det gamla huset står kvar tills dammet har sopat förbi (byggOm)
let gammal = null, omb = null; export const tier = (y = 0) => (vidHavet() ? 3 : omb ? (y + 60 > omb.y ? riktig() : gammal) : gammal ?? riktig());
export function nyNiva(fran, till) { const T = (n) => (n > 6 ? 2 : n > 3 ? 1 : 0); if (T(fran) !== T(till)) gammal = T(fran); }
export const skaByggaOm = () => gammal != null && !omb && !vidHavet();
export function byggOm(klar) { if (!skaByggaOm()) return klar?.(); akTill(L.bio); omb = { y: L.gata + 160, klar, vanta: 0.5 }; }
// ett köp byggs upp på plats: kameran åker dit först, sedan växer det ur dammet
let bygge = null, nyast = null;
export const byggs = () => bygge;
export function byggUpp(typ, vad, klar) { const y = typ === 'hall' ? L.hallar[+vad - 1] : L.back.find((b) => b.har.includes(vad))?.y; if (y == null) return klar?.(); bygge = { typ, vad: typ === 'hall' ? +vad - 1 : vad, y, u: 0, t: 0, d: 0, klar }; akTill(y); }
// en ny skådespelare kommer från gatan med sin resväska
export function nyStjarna(s, klar) { nyast?.klar?.(); nyast = { s, x: W + 30, y: L.gata + 74, t: 0, fas: 'in', klar }; akTill(L.gata - 60); }
export const upptagen = () => !!(bygge || omb || (nyast && nyast.klar));
export const lugn = () => mal == null;
function stegScener(dt) {
  if (bygge) { const b = bygge; if (mal == null || b.t > 1.5) { if (!b.u) b.start = true; b.u = Math.min(1, b.u + dt / 1.1); b.d -= dt; if (b.d <= 0) { b.d = 0.1; const q = b.typ === 'hall' ? { x: W / 2, y: b.y + H.hall * (1 - b.u), n: 8 } : { x: b.x ?? W / 2, y: b.bas ?? b.y + 90, n: 5 }; damm(q.x + (Math.random() - 0.5) * (b.typ === 'hall' ? 300 : 40), q.y, q.n); } if (b.u >= 1) { bygge = null; gnistor(b.x ?? W / 2, (b.bas ?? b.y + 110) - 50, 30); b.klar?.(); } } else b.t += dt; }
  if (omb) { if ((omb.vanta -= dt) < 0) { omb.y -= dt * 620; akTill(omb.y - 120); for (let i = 0; i < 3; i++) damm(40 + Math.random() * 340, omb.y, 3); if (omb.y < L.hus - 90) { const k = omb.klar; omb = gammal = null; k?.(); } } }
  if (nyast) { const n = nyast; n.t += dt; if (n.fas === 'in') { n.x -= dt * 130; if (n.x <= 208) { n.x = 208; n.fas = 'vink'; n.t = 0; } } else if (n.fas === 'vink') { if (n.t > 1.7) { n.fas = 'upp'; n.klar?.(); n.klar = null; } } else { n.y -= dt * 90; if (n.y < L.bio + 124) nyast = null; } }
}

export function start(c) { duk = c; g = c.getContext('2d', { alpha: false }); storlek(); lagg(); y0 = hem(); }
export function storlek(tp = topp, bt = bott) { topp = tp; bott = bt; bw = innerWidth; bh = innerHeight; duk.width = bw; duk.height = bh; g.imageSmoothingEnabled = false; if (L) y0 = klamp(y0); }
export function lagg() {
  if (vidHavet()) return (L = Hav.lagg(H));
  const l = { back: [], hallar: [] }; let y = 76; BACK.forEach((rad, i) => { const har = rad.filter((k) => M.har('pryl:' + k)); if (har.length) { l.back.push({ y, h: BACKH[i], har }); y += BACKH[i]; } }); if (!l.back.length) y += 40; l.angsslut = y; y += 14;
  l.byggnad = y; const n = Math.min(Hav.HAVHALL, M.S.hallar.length); if (n < 4) { l.tomt = y; y += H.hall + 6; } y += 56; l.hus = y; for (let i = n - 1; i >= 0; i--) { l.hallar[i] = y; y += H.hall; }
  l.rum = {}; RUMMEN.forEach((k, i) => { l.rum[k] = { x: RX + (i % 3) * 128, y: y + (i > 2 ? H.rum : 0) }; }); y += H.rum * 2; l.bio = y; y += H.bio; l.gata = y; y += H.gata; l.h = y; L = l; return l;
}
const klamp = (v) => Math.max(-topp, Math.min(L.h - bh + bott, v));
export const hem = () => klamp((L.hallar[forsta()] ?? L.hus) - Math.max(topp + 6, (bh - H.hall) / 2 - 60));
export function skrolla(dy) { mal = null; y0 = klamp(y0 + dy); }
export function akTill(y, direkt) { const v = klamp(y - topp - Math.max(20, (bh - topp - bott - H.hall) / 2)); if (direkt) { y0 = v; mal = null; } else mal = v; }
export const vyTill = (x, y) => [x + ox(), y - oy()];

// ---------- publiken ----------
const folk = [], bubblor = []; let nastaFolk = 0, nastaFika = 4;
const PLATS = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) if (i !== 3) PLATS.push([72 + i * 44, 146 + r * 22, r]);
export const maxFolk = () => Math.min(PLATS.length, vidHavet() ? 6 + (M.sparNiva('bryggbio') >> 1) : 4 + M.niva() + (M.sparNiva('biograf') >> 1));
function nyGast() {
  const ledig = PLATS.filter((p) => !folk.some((f) => f.plats === p)); if (!ledig.length || folk.length >= maxFolk()) return; const plats = ledig[Math.random() * ledig.length | 0], v = Math.random() < 0.5;
  folk.push({ look: G.slumpLook(Math.random), plats, x: v ? -30 : W + 30, y: H.bio + 60 + Math.random() * 40, dir: v ? 3 : 2, lage: 'in', fas: Math.random() * 9, sitt: 22 + Math.random() * 40, fart: 52 + Math.random() * 22 });
}
// fikabubblan i guiden: se till att någon sitter i bion och vill ha fika
export function visaFika() { let f = folk.find((x) => x.bubbla); if (!f) { f = folk.find((x) => x.lage === 'sitt'); if (!f) { const plats = PLATS[2]; f = { look: G.slumpLook(Math.random), plats, x: plats[0], y: plats[1], dir: 1, lage: 'sitt', fas: 1, sitt: 40, fart: 60 }; folk.push(f); } f.bubbla = 1; f.bt = 0; } akTill(L.bio); return f; }
export const fikaLage = (f) => ({ typ: 'fika', f, x: f.x, y: L.bio + f.y - 80 });
export const bubblor2 = () => folk.filter((f) => f.bubbla).length;
export const vyMitt = () => y0 + topp + (bh - topp - bott) / 2;
export function publikfest(n = 6) { for (let i = 0; i < n; i++) setTimeout(nyGast, i * 300); for (const f of folk) if (f.lage === 'sitt') f.jubel = 2.4; }
function stegFolk(dt) {
  nastaFolk -= dt; if (nastaFolk <= 0) { nyGast(); nastaFolk = 2.5 + Math.random() * 4; }
  for (let i = folk.length; i--;) { const f = folk[i], ga = (tx, ty) => { const dx = tx - f.x, dy = ty - f.y, s = f.fart * dt; if (Math.abs(dy) > 2 && (f.lage === 'upp' || Math.abs(dx) < 2)) { f.dir = dy > 0 ? 0 : 1; f.y += Math.sign(dy) * Math.min(s, Math.abs(dy)); return false; } if (Math.abs(dx) > 2) { f.dir = dx > 0 ? 3 : 2; f.x += Math.sign(dx) * Math.min(s, Math.abs(dx)); return false; } return true; };
    if (f.lage === 'in') { if (ga(208, f.y)) f.lage = 'upp'; } else if (f.lage === 'upp') { if (ga(208, f.plats[1])) f.lage = 'rad'; } else if (f.lage === 'rad') { if (ga(f.plats[0], f.plats[1])) { f.lage = 'sitt'; f.dir = 1; } }
    else if (f.lage === 'sitt') { f.sitt -= dt; f.jubel = Math.max(0, (f.jubel || 0) - dt); if (Math.random() < dt * 0.03) f.jubel = 1.2; if (f.sitt <= 0 && !f.bubbla) f.lage = 'ner'; }
    else if (f.lage === 'ner') { if (ga(208, H.bio + 64)) { f.lage = 'ut'; f.mot = Math.random() < 0.5 ? -40 : W + 40; } } else if (ga(f.mot, f.y)) folk.splice(i, 1); }
  nastaFika -= dt; if (nastaFika <= 0) { nastaFika = FIKA.var; const l = folk.filter((f) => f.lage === 'sitt' && !f.bubbla); if (l.length && folk.filter((f) => f.bubbla).length < 3 && M.S.guideKlar) { const f = l[Math.random() * l.length | 0]; f.bubbla = 1; f.bt = 0; } }
}
// ---------- hunden Klappa ----------
const hund = { x: 262, lage: 'sitt', vand: true, t: 2, hall: 0, skall: 0 };
export function skall(hall) { if (hall != null) hund.hall = hall; hund.skall = 1.1; }
function stegHund(dt) {
  hund.skall = Math.max(0, hund.skall - dt); if (hund.skall) return; hund.t -= dt; if (hund.lage === 'ga') { const d = hund.mal - hund.x; hund.vand = d < 0; if (Math.abs(d) < 3) { hund.lage = 'sitt'; hund.t = 3 + Math.random() * 5; } else hund.x += Math.sign(d) * 46 * dt; }
  else if (hund.t <= 0) { if (hund.lage === 'sitt' && Math.random() < 0.25) { hund.lage = 'sov'; hund.t = 6; } else { hund.lage = 'ga'; hund.mal = 40 + Math.random() * 240; } }
}
// ---------- effekter ----------
const partiklar = [];
export function damm(x, y, n = 14) { for (let i = 0; i < n; i++) partiklar.push({ x: x + (Math.random() - 0.5) * 80, y: y + (Math.random() - 0.5) * 24, vx: (Math.random() - 0.5) * 60, vy: -20 - Math.random() * 40, l: 0.7 + Math.random() * 0.4, f: ['#e8d8b8', '#d0bc98', '#fff8ec'][i % 3], s: 6 }); }
export function gnistor(x, y, n = 18) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 40 + Math.random() * 90; partiklar.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, l: 0.6 + Math.random() * 0.5, f: ['#f6d050', '#fff8ec', '#e8604c', '#5cb0a8'][i % 4], s: 4, ty: 160 }); } }
export function steg(dt) {
  t += dt; vag = Math.max(0, vag - dt * 2.2); if (mal != null) { const d = mal - y0; y0 += d * Math.min(1, dt * 7); if (Math.abs(d) < 1) { y0 = mal; mal = null; } } stegFolk(dt); stegHund(dt); stegScener(dt);
  for (let i = partiklar.length; i--;) { const p = partiklar[i]; p.l -= dt; if (p.l <= 0) { partiklar.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.ty || 30) * dt; }
}
// ---------- ritningen ----------
const fig = (look, anim, dir, fas, x, y) => { const A = F.ANIM[anim] || F.ANIM.idle; skugga(x, y); F.rita(g, look, anim, dir, Math.floor((t + fas) * A.fps), Math.round(x / 2) * 2, Math.round(y / 2) * 2); };
const skugga = (x, y, b = 11) => { g.fillStyle = 'rgba(70,40,30,.26)'; const X = Math.round(x / 2) * 2, Y = Math.round(y / 2) * 2; g.fillRect(X - b, Y - 2, b * 2, 4); g.fillRect(X - b + 4, Y - 4, b * 2 - 8, 8); };
const jord = (x, y, b) => { const X = Math.round(x / 2) * 2, Y = Math.round(y / 2) * 2, B = Math.round(b / 2) * 2; g.fillStyle = '#74482c'; g.fillRect(X - B + 10, Y + 10, B * 2 - 20, 2); g.fillStyle = '#d8a868'; g.fillRect(X - B, Y - 8, B * 2, 12); g.fillRect(X - B + 6, Y - 14, B * 2 - 12, 24); g.fillStyle = '#c08c54'; for (let i = 0; i < B * 2 - 16; i += 14) g.fillRect(X - B + 8 + i, Y - 8 + (i * 5 % 16), 4, 2); };
const spegel = (c, x, y) => { g.save(); g.translate(Math.round(x / 2) * 2 + c.width * 2, Math.round(y / 2) * 2); g.scale(-1, 1); g.drawImage(c, 0, 0, c.width * 2, c.height * 2); g.restore(); };
const REPLIK = ['wave', 'idle', 'dans', 'idle', 'jubel', 'idle', 'fniss', 'stracka'];
function ritaHund(x, y) { const l = hund.skall ? 'skall' : hund.lage, c = G.klappa(l, Math.floor(t * (l === 'ga' ? 8 : l === 'skall' ? 7 : 2))); skugga(x + 26, y + 40, 18); (hund.vand ? spegel : r2.bind(null, g))(c, x, y); }
function hallen(i, y) {
  const T = tier(y), f = M.S.hallar[i], klar = M.arKlar(i), s = (k) => M.sparNiva(k), kam = s('kamera'), lam = s('lampor'); r2(g, G.hall(T), HX, y);
  const bygger = f && (Date.now() - f.start) / 1000 < 2.2, st = M.S.valdStil.alla || '';
  if (f) { const c = G.kuliss(f.kuliss, st), up = bygger ? Math.max(0, 1 - (Date.now() - f.start) / 1400) : 0; if (up) { g.save(); g.beginPath(); g.rect(HX, y + 24, 392, 128); g.clip(); r2(g, c, 90, y + 32 + up * 120); g.restore(); } else r2(g, c, 90, y + 32); }
  else { r2(g, G.lada(), 270, y + 124); r2(g, G.lada(), 246, y + 132); }
  skugga(66, y + 170, 16); skugga(350, y + 170, 16); r2(g, G.lampa(lam), 44, y + 62); spegel(G.lampa(lam), 324, y + 62);
  if (f && !klar && !bygger) { g.fillStyle = 'rgba(255,226,120,.13)'; for (let k = 0; k < 5; k++) { g.fillRect(80 + k * 10, y + 70 + k * 16, 60, 16); g.fillRect(276 - k * 10, y + 70 + k * 16, 60, 16); } }
  if (M.har('pryl:rals')) r2(g, G.rals(), 184, y + 218);
  if (hund.hall === i) ritaHund(hund.x, y + 140);
  if (f) { const LK = G.look(f.stjarna, f.genre);
    if (bygger) { fig(G.TEAMLOOK[i % 4], 'mala', 3, 0, 120, y + 176); fig(G.TEAMLOOK[(i + 1) % 4], 'spika', 2, 0.4, 296, y + 176); fig(LK, 'idle', 0, 0, 208, y + 182); }
    else { const n = Math.floor((t + i * 3) / 2.4) % REPLIK.length, a = klar ? 'jubel' : REPLIK[n]; fig(LK, a, 0, i, 192, y + 178); fig(G.TEAMLOOK[(i + 2) % 4], klar ? 'klappa' : 'idle', 3, 1.7, 122, y + 176); const m = (i + f.nr) % 4; fig(motspel(f), klar ? 'jubel' : REPLIK[(n + 3) % 8], 0, 2 + m, 238, y + 176); const b = G.bom(s('ljud')); r2(g, b, 128 + Math.round(Math.sin(t * 1.2) * 3) * 2, y + 66 + Math.round(Math.sin(t * 1.9)) * 2); } }
  else { const x = 180 + Math.sin(t * 0.35 + i * 2) * 70, d = Math.cos(t * 0.35 + i * 2) > 0 ? 3 : 2; fig(G.TEAMLOOK[i % 4], 'walk', d, 0, x, y + 178); }
  // regissören går mellan hallarna: sitter i den hall som spelar in (annars hall 1)
  const reg = regihall(); if (reg === i) { r2(g, G.stol(M.S.agt.debut), 18, y + 142); fig(G.REGI, f && !klar ? 'klappa' : 'idle', f ? 3 : 0, 0, 40, y + 180); }
  const kx = M.har('pryl:rals') && f && !klar ? 300 + Math.round(Math.sin(t * 0.5) * 14) * 2 : 318; skugga(kx + 36, y + 206, 26); spegel(G.kamera(M.S.agt.filmstad ? 9 : kam), kx, y + 118);
}
const MOT = new Map(); const motspel = (f) => { if (!MOT.has(f.nr)) { if (MOT.size > 12) MOT.clear(); const l = M.skadisar().filter((k) => k !== f.stjarna && !M.S.hallar.some((q) => q && q.stjarna === k)); MOT.set(f.nr, G.look(l[f.nr % Math.max(1, l.length)] || 'gus', f.genre)); } return MOT.get(f.nr); };
export const regihall = () => { const i = M.S.hallar.findIndex((f, k) => f && L.hallar[k] != null && !M.arKlar(k)); return i < 0 ? forsta() : i; };
const radPrylar = (b, liv2) => { const sum = b.har.reduce((s, k) => s + G.pryl(k).width * 2, 0), m = (W - sum) / (b.har.length + 1); let x = m; for (const k of b.har) { const c = G.pryl(k), py = b.y + b.h - 6 - c.height * 2, vx = bygge && bygge.vad === k; if (!liv2) jord(x + c.width, b.y + b.h - 8, c.width + 6); if (vx) { bygge.x = x + c.width; bygge.bas = b.y + b.h - 8; if (bygge.u) { g.save(); g.beginPath(); g.rect(x - 4, py - 8, c.width * 2 + 8, c.height * 2 + 8); g.clip(); r2(g, c, x, py + (1 - bygge.u) * c.height * 2); g.restore(); } } else { skugga(x + c.width, b.y + b.h - 8, c.width - 8); r2(g, c, x, py); (liv2 || liv)(k, Math.round(x / 2) * 2, Math.round(py / 2) * 2); } x += c.width * 2 + m; } };
const hallarna = (syns) => L.hallar.forEach((y, i) => { if (!syns(y - 30, H.hall + 60)) return; if (bygge?.vad !== i || bygge.typ !== 'hall') return hallen(i, y); r2(g, G.tomt(vidHavet()), HX, y); if (bygge.u) { const u = Math.round(H.hall * bygge.u / 2) * 2; g.save(); g.beginPath(); g.rect(HX - 6, y + H.hall - u, 404, u); g.clip(); hallen(i, y); g.restore(); } });
const publik = (y, stolar) => { for (let r = 0; r < 3; r++) { for (const f of folk) if (f.lage === 'sitt' && f.plats[2] === r) F.rita(g, f.look, f.jubel ? 'jubel' : 'idle', 1, Math.floor((t + f.fas) * (f.jubel ? 10 : 3)), f.x, y + f.plats[1]); stolar(r); } };
function bion(y) {
  const n = M.sparNiva('biograf'); r2(g, G.bio(n, tier(y)), HX, y); const s = M.S.sist; g.save(); g.beginPath(); g.rect(HX + 116, y + 16, 160, 84); g.clip(); g.fillStyle = '#fff8ec'; g.fillRect(HX + 116, y + 16, 160, 84);
  if (s) { r2(g, G.kuliss(s.kuliss, ''), HX + 78, y + 2); F.rita(g, G.look(s.stjarna, s.genre), REPLIK[Math.floor(t / 1.6) % 8], 0, Math.floor(t * 6), HX + 196 + Math.round(Math.sin(t * 0.7) * 12) * 2, y + 98); } else { g.fillStyle = '#e8d8b8'; for (let i = 0; i < 6; i++) g.fillRect(HX + 124 + i * 26, y + 54, 12, 4); } g.restore();
  publik(y, (r) => r2(g, G.stolar(n), 44, y + 128 + r * 22));
}
const SLUMP = (x, y) => { const h = window.ARK.hash(x / 32, y / 32, 3); return h < 0.4 ? 0 : h < 0.8 ? 1 : h < 0.93 ? 2 : 3; };
export function rita() {
  const Y = oy(), X = ox(); g.setTransform(1, 0, 0, 1, 0, 0); const syns = (y, h) => y + h > Y && y < Y + bh; g.fillStyle = vidHavet() ? '#4cb0d8' : '#6fb04e'; g.fillRect(0, 0, bw, bh); g.setTransform(1, 0, 0, 1, X, -Y);
  if (vidHavet()) Hav.rita({ g, L, X, Y, t, bw, bh, syns, skugga, fig, gaster: G.TEAMLOOK, publik, hallarna: () => hallarna(syns), radPrylar: (b, l) => radPrylar(b, (k, x, y) => l({ g, t }, k, x, y)) }); else ritaDal(X, Y, syns);
  ritaFolk(); if (vag > 0) ritaVag();
}
function ritaDal(X, Y, syns) {
  const vg = Math.ceil((L.gata + 36) / 32) * 32, v0 = -Math.ceil((X + 32) / 32) * 32; for (let y = Math.floor(Y / 32) * 32; y < Y + bh; y += 32) for (let x = v0; x < bw - X; x += 32) { const v = SLUMP(x, y); r2(g, y >= vg && y < vg + 96 ? G.gata(v & 3, y === vg ? 0 : y === vg + 64 ? 2 : 1) : G.gras(v), x, y); }
  if (syns(-160, 250)) for (let r = 0; r < 4; r++) for (let x = v0 - 20 + (r & 1) * 30; x < bw - X; x += 58) r2(g, G.trad((x + r * 3) % 7 === 0 ? 1 : 0), x, -130 + r * 34);
  for (const b of L.back) if (syns(b.y, b.h)) radPrylar(b);
  if (!L.back.length && syns(76, 60)) { r2(g, G.buske(0), 60, 84); r2(g, G.buske(1), 300, 92); r2(g, G.trad(1), 340, 40); }
  if (L.tomt != null && syns(L.tomt, H.hall)) r2(g, G.tomt(), HX, L.tomt);
  if (syns(L.hus - 70, L.gata - L.hus + 70)) { g.fillStyle = '#4a2c26'; g.fillRect(HX - 6, L.hus - 4, 404, L.gata - L.hus + 4); r2(g, G.tak(tier(L.hus - 60)), HX - 14, L.hus - 64); }
  hallarna(syns);
  const lediga = M.skadisar().filter((k) => !M.S.hallar.some((f) => f && f.stjarna === k)); RUMMEN.forEach((k, i) => { const p = L.rum[k]; if (!syns(p.y, H.rum)) return; r2(g, G.rum(k, M.sparNiva(k), tier(p.y)), p.x, p.y); const s = lediga[(i + Math.floor(t / 40)) % lediga.length]; if (s && (M.sparNiva(k) || i === 0) && lediga.indexOf(s) >= 0 && i < lediga.length) fig(G.look(s), ['stracka', 'dans', 'wave', 'idle', 'fniss', 'klappa'][i], 0, i * 1.3, p.x + (k === 'loge' ? 92 : 98), p.y + 122); });
  if (syns(L.bio, H.bio)) bion(L.bio);
  if (syns(L.gata - 30, H.gata + 110)) { r2(g, G.sockel(), HX - 8, L.gata); r2(g, G.kiosk(), 26, L.gata - 48); for (const x of [120, 236]) r2(g, G.rep(), x, L.gata + 18); r2(g, G.buske(0), 330, L.gata + 2); r2(g, G.buske(1), 290, L.gata + 6); r2(g, G.lykta(), 376, L.gata - 40); r2(g, G.lykta(), 4, L.gata - 40); }
}
// vågen som sveper över skärmen när man byter plats
function ritaVag() { const h = Math.round(bh * vag / 2) * 2, y = oy(), x0 = -ox(); g.fillStyle = '#4cb0d8'; g.fillRect(x0, y, bw, h); for (let x = 0; x < bw; x += 2) { const k = Math.round(Math.sin(x / 26 + t * 6) * 5) * 2; g.fillStyle = '#4cb0d8'; g.fillRect(x0 + x, y + h - 2, 2, 14 + k); g.fillStyle = '#ffffff'; g.fillRect(x0 + x, y + h + 12 + k, 2, 6); } }
function ritaFolk() {
  for (const f of folk.filter((f) => f.lage !== 'sitt').sort((a, b) => a.y - b.y)) fig(f.look, 'walk', f.dir, f.fas, f.x, L.bio + f.y);
  if (nyast) { const n = nyast; r2(g, G.vaska(), n.x + (n.fas === 'in' ? 14 : 16), n.y - 26); fig(G.look(n.s), n.fas === 'vink' ? 'wave' : 'walk', n.fas === 'in' ? 2 : n.fas === 'vink' ? 0 : 1, 0, n.x, n.y); }
  for (const f of folk) if (f.bubbla) { f.bt = Math.min(1, (f.bt || 0) + 0.12); const hopp = Math.round(Math.sin(t * 3 + f.fas)) * 2, x = f.x - 18, y = L.bio + f.y - 96 + hopp + (1 - f.bt) * 14; g.fillStyle = '#5a3a30'; g.fillRect(x - 4, y - 2, 44, 42); g.fillStyle = '#fffaf0'; g.fillRect(x - 2, y, 40, 38); g.fillStyle = '#5a3a30'; g.fillRect(x + 14, y + 40, 8, 4); g.drawImage(G.ikon('fika'), x, y, 36, 36); }
  for (const p of partiklar) { g.fillStyle = p.f; g.fillRect(Math.round(p.x / 2) * 2, Math.round(p.y / 2) * 2, p.s, p.s); }
}
// ---------- livet på bakgården: varje pryl gör något (x, y = prylens övre vänstra hörn, mått i bildpunkter) ----------
function liv(k, x, y) {
  const R = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(x + Math.round(a) * 2, y + Math.round(b) * 2, w * 2, h * 2); }, fr = (i, v = 1) => { const u = t * v + i; return u - Math.floor(u); };
  if (k === 'vind') g.drawImage(G.flakt(Math.floor(t * 14) % 4), x, y, 76, 88);
  else if (k === 'rok') for (let i = 0; i < 6; i++) { const u = fr(i / 6, 0.35), r = 2 + Math.round(u * 4); g.globalAlpha = 1 - u * u; R(36 + Math.sin(i * 2 + u * 4) * 4 - r, 14 - u * 22 - r, r * 2, r * 2 - 1, i & 1 ? '#fffaf0' : '#e4dce8'); R(36 + Math.sin(i * 2 + u * 4) * 4 - r + 1, 13 - u * 22 - r, r * 2 - 2, 1, '#ffffff'); g.globalAlpha = 1; }
  else if (k === 'regn') { for (let i = 0; i < 26; i++) { const u = fr(i * 0.37, 1.5); R(9 + (i * 7 % 36), 11 + u * 29, 1, 4, i & 1 ? '#6cc4e4' : '#b8ecfc'); } for (let i = 0; i < 4; i++) { const u = fr(i * 0.27, 1.6), b = 1 + Math.round(u * 3); R(14 + i * 8 - b, 43 + (i & 1) * 2, b * 2, 1, '#d8f4fc'); } }
  else if (k === 'tank') { for (let i = 0; i < 7; i++) { const u = fr(i * 0.31, 0.45); R(18 + i * 7 + Math.sin(u * 9 + i), 36 - u * 19, i & 1 ? 1 : 2, i & 1 ? 1 : 2, '#e8fcff'); } for (let i = 0; i < 4; i++) R(6 + (i * 16 + t * 5) % 56, 15 + (i & 1), 5, 1, '#e8fcff'); }
  else if (k === 'kran') { if (Math.floor(t * 1.6) & 1) { R(59, 9, 2, 2, '#ff6a4c'); R(59, 9, 1, 1, '#ffd0b8'); } const u = fr(0, 0.25); if (u < 0.12) { R(73, 8, 1, 7, '#ffffff'); R(70, 11, 7, 1, '#ffffff'); } }
  else if (k === 'gata') { for (const [i, a, b] of [[0, 7, 24], [1, 22, 36], [2, 39, 16], [3, 56, 28], [4, 72, 26], [5, 87, 38]]) if (Math.sin(t * 0.7 + i * 2.1) > 0.2) { R(a + 1, b + 1, 5, 5, '#ffe27a'); R(a + 1, b + 1, 5, 1, '#fff6c4'); if (i % 3 === 0) R(a + 2 + Math.floor(t) % 2, b + 3, 2, 3, '#8a5a34'); } }
  else if (k === 'orkester') for (let i = 0; i < 4; i++) { const u = fr(i / 4, 0.4), a = 14 + i * 13 + Math.sin(u * 6 + i) * 3, b = 16 - u * 22, c = ['#d8504a', '#3f8f8a', '#7a4ca8', '#c88a2a'][i]; g.globalAlpha = Math.min(1, (1 - u) * 2.5); R(a, b + 4, 2, 2, c); R(a + 2, b, 1, 5, c); R(a + 3, b, 2, 1, c); R(a + 3, b + 1, 1, 1, c); g.globalAlpha = 1; }
  else if (k === 'drake') { const b = fr(0, 0.3); if (b < 0.06) { R(56, 8, 4, 5, '#74c454'); R(56, 11, 4, 1, '#2f6e44'); } const u = fr(0.4, 0.3); if (u < 0.5) for (let i = 0; i < 3; i++) { const v = u * 2 - i * 0.14; if (v > 0 && v < 0.75) { const r = 1 + Math.round(v * 3); g.globalAlpha = 1 - v; R(71 + v * 12, 12 - v * 9 - r, r * 2, r * 2, '#f4ecf0'); g.globalAlpha = 1; } } }
  else if (k === 'gronduk') { const u = fr(0, 0.11); if (u > 0.55) { const s = G.kuliss(['rymd', 'sjo', 'saga'][Math.floor(t * 0.11) % 3]), q = Math.min(1, (u - 0.55) * 12, (1 - u) * 12), h = Math.round(36 * q); if (h > 0) g.drawImage(s, Math.round((s.width - 53) / 2), 18, 53, h, x + 14, y + 10 + (36 - h), 106, h * 2); } }
  else if (k === 'fontan') { for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const u = fr(i / 9, 0.9); R(32 + s * (6 + u * 8), 15 + u * u * 11, 1, 2, '#ffffff'); const v = fr(i / 9 + 0.05, 0.8); R(32 + s * (14 + v * 9), 26 + v * v * 20, 1, 2, i & 1 ? '#ffffff' : '#d8f4fc'); } const u = fr(0, 0.5); if (u < 0.25) { R(38, 2, 1, 5, '#ffffff'); R(36, 4, 5, 1, '#ffffff'); } }
  else if (k === 'stunt') { for (let j = 0; j < 7; j++) for (let i = 0; i < 11; i++) R(25 + i, 3 + j + Math.sin(t * 7 - i * 0.7) * Math.min(1.4, i * 0.25), 1, 1, ((i >> 1) + (j >> 1)) & 1 ? '#fffaf0' : '#3a2a30'); }
}
// ---------- vad man trycker på → { typ, … } ----------
export function traff(px, py) {
  const x = px - ox(), y = py + oy(); for (const f of folk) if (f.bubbla && Math.abs(x - f.x) < 30 && Math.abs(y - (L.bio + f.y - 76)) < 34) return { typ: 'fika', f, x: f.x, y: L.bio + f.y - 80 };
  const hy = L.hallar[hund.hall]; if (hy != null && x > hund.x - 6 && x < hund.x + 60 && y > hy + 132 && y < hy + 194) return { typ: 'hund', x: hund.x + 26, y: hy + 150 };
  for (let i = 0; i < L.hallar.length; i++) if (y >= L.hallar[i] && y < L.hallar[i] + H.hall) return { typ: 'hall', i }; const hv = vidHavet() && Hav.traff(x, y, L); if (hv) return hv; for (const k in L.rum) { const p = L.rum[k]; if (x >= p.x && x < p.x + 128 && y >= p.y && y < p.y + 128) return { typ: 'rum', k }; }
  if (L.tomt != null && y >= L.tomt && y < L.tomt + H.hall) return { typ: 'tomt' }; if (y >= L.bio && y < L.bio + H.bio) return { typ: 'bio' }; if (y >= (L.brygga ?? 60) && y < L.byggnad) return { typ: 'backlot' }; return null;
}
export const fikat = (f) => { f.bubbla = 0; f.jubel = 1.2; f.sitt += 8; };
export const folkAntal = () => folk.length;
