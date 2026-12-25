// Guiden: spelaren gör varje steg själv. Resten av skärmen är nedtonad, målet lyser, och fel tryck skakar målet.
import * as M from './studio.js';
import * as P from './plattform.js';
import { L } from './i18n.js';
import { ljud } from './ljud.js';
import { $, e, kn, px, ruta, haptik } from './ui.js';
import { klappa } from './grafik.js';
import { App } from './app.js';
let igang = false, tips = null, steg = 0, bas, elr, hander = {}, sedan = 0, repris = false;
export const kor = () => igang;
const har = (id) => ruta()?.id === id;
let STEG = null; const GUIDEN = [
  { t: ['Welcome to Tallydale! This old barn is your film studio now. Klappa and I will help you.', 'Välkommen till Tallydale! Den här gamla ladan är din filmstudio nu. Klappa och jag hjälper dig.'], info: 1 },
  { t: ['An empty stage! Tap New film.', 'En tom hall! Tryck på Ny film.'], m: '.hp [data-id=nyfilm]', k: () => har('film') || M.S.hallar[0] },
  { t: ['Bo Barley loves comedy, and the diner fits it perfectly. Tap Shoot!', 'Bo Barley älskar komedi och kaféet passar perfekt. Tryck på Spela in!'], m: '[data-id=spelain]', k: () => !!M.S.hallar[0], oppna: () => { if (!ruta()) App.valjFilm(); } },
  { t: ['Tap Action! when the needle is in the green. Three takes!', 'Tryck på Tagning! när visaren är i det gröna. Tre tagningar!'], m: '[data-id=action]', hal: '[data-ruta=tagning]', k: () => (M.S.hallar[0]?.tag.length || 0) >= 3 && !har('tagning'), oppna: () => { if (M.S.hallar[0] && !ruta()) App.tagningar(0); } },
  { t: ['Filming takes a while. The first skip is on me!', 'Inspelningen tar en stund. Jag bjuder på att spola fram!'], m: '.hp [data-id=hopp]', k: () => !M.S.hallar[0] || M.arKlar(0) },
  { t: ['The film is ready. Time for the premiere!', 'Filmen är klar. Dags för premiär!'], m: '.hp [data-id=premiar]', k: () => har('premiar') || !M.S.hallar[0] },
  { t: ['The audience loved it! Collect the ticket money.', 'Publiken älskade den! Hämta biljettpengarna.'], m: '[data-ruta=premiar] [data-id=hamta]', hal: '[data-ruta=premiar]', k: () => (hander.premiarKlar ? !har('premiar') : !M.S.hallar[0] && !ruta()), vanta: () => hander.premiarKlar, topp: 1 },
  { t: ['Now make the barn better. Open the Studio book.', 'Nu gör vi ladan bättre. Öppna Studioboken.'], m: '#nav [data-flik=studio]', k: () => har('studio') || hander.kopt },
  { t: ['Buy the first upgrade. Everything you buy earns more coins.', 'Köp den första uppgraderingen. Allt du köper ger mer mynt.'], m: '[data-ruta=studio] .kn.gron[data-id^=kop-]', k: () => hander.kopt },
  { t: ['20 purchases take you to the next level, with new genres and stars. Close the book.', '20 köp tar dig till nästa nivå, med nya genrer och stjärnor. Stäng boken.'], m: '[data-ruta=studio] [data-id=stang]', k: () => !har('studio') },
  { t: ['Klappa has found something for you. Tap Today.', 'Klappa har hittat något till dig. Tryck på Idag.'], m: '#nav [data-flik=idag]', k: () => har('idag') || !M.gavaKlar() },
  { t: ['Open your first gift!', 'Öppna din första gåva!'], m: '[data-ruta=idag] [data-id=gava]', k: () => !M.gavaKlar() },
];
export function starta(om = false) {
  if (igang) return; STEG = GUIDEN; tips = null;
  igang = true; repris = om; steg = om ? 0 : Math.min(M.S.guide || 0, STEG.length - 1); hander = {}; bas = $('#guide'); bas.replaceChildren();
  oppna();
}
// ett enda steg utanför guiden, t.ex. fikabubblan första gången: { t, m, k } som i GUIDEN
export function tipsa(s, klar) { if (igang) return false; STEG = [s]; tips = klar || (() => {}); igang = true; repris = true; steg = 0; hander = {}; bas = $('#guide'); bas.replaceChildren(); oppna(); return true; }
function oppna() {
  elr = { m: [0, 1, 2, 3].map(() => e('div', 'mork')), ram: e('div', 'ram'), bub: e('div', 'bub') };
  elr.m.forEach((d) => { d.onpointerdown = (ev) => { ev.preventDefault(); if (STEG[steg]?.info) return; ljud('oj'); elr.ram.classList.remove('skaka'); void elr.ram.offsetWidth; elr.ram.classList.add('skaka'); setTimeout(() => elr.ram.classList.remove('skaka'), 320); haptik(); }; });
  bas.append(...elr.m, elr.ram, elr.bub); bubbla(); requestAnimationFrame(tick);
}
function bubbla() {
  const s = STEG[steg]; sedan = performance.now(); const c = px(klappa('sitt', 0)); c.style.marginTop = '-6px';
  elr.bub.replaceChildren(c, e('div', 'tx', L(s.t)), s.info ? kn(L(['Let\'s go!', 'Nu kör vi!']), 'gron', () => fram(), { id: 'guidenasta' }) : '', kn(L(['Skip', 'Hoppa över']), 'gra', () => slut(true), { id: 'hoppaover' }));
  elr.bub.style.animation = 'none'; void elr.bub.offsetWidth; elr.bub.style.animation = '';
}
function fram() {
  if (!igang) return; if (!repris) P.h('guide_steg_' + (steg + 1)); steg++; if (!repris) { M.S.guide = steg; M.spara(); }
  if (steg >= STEG.length) return slut(false); bubbla();
}
function slut(hoppad) {
  igang = false; bas.replaceChildren(); if (tips) { const f = tips; tips = null; return f(hoppad); } const forst = !M.S.guideKlar; M.S.guideKlar = true; M.S.borta = Date.now();
  if (forst) { P.h(hoppad ? 'guide_hoppad' : 'guide_klar', { steg }); if (!hoppad) P.h('intro_klar'); } App.spara(); App.rita(); App.guideSlut?.(forst);
}
export function hande(n) { hander[n] = true; }
const lagg = (d, x, y, w, h) => { d.style.cssText = `left:${x}px;top:${y}px;width:${Math.max(0, w)}px;height:${Math.max(0, h)}px`; };
function tick(nu) {
  if (!igang) return; const s = STEG[steg], W = innerWidth, H = innerHeight, { m, ram, bub } = elr;
  if (!s.info && s.k()) { fram(); if (igang) requestAnimationFrame(tick); return; }
  let el = s.info ? null : [...document.querySelectorAll(s.m)].find((x) => x.offsetParent && !x.closest('.bort')); if (s.vanta && !s.vanta()) el = null;
  if (s.info) { lagg(m[0], 0, 0, W, H); for (const i of [1, 2, 3]) lagg(m[i], 0, 0, 0, 0); ram.style.display = 'none'; bub.style.display = ''; bub.style.top = Math.round(H * 0.4) + 'px'; }
  else if (!el) {
    m.forEach((d) => lagg(d, 0, 0, 0, 0)); ram.style.display = 'none'; bub.style.display = 'none';
    if (tips) { if (nu - sedan > 5000) return slut(true); } else if (nu - sedan > 700) { if (s.oppna) s.oppna(); else if (steg === 1 || steg === 4 || steg === 5) App.tillHall(0); }
    if (nu - sedan > 6000 && (repris || steg > 6) && !ruta() && !tips) fram();
  } else {
    const r = el.getBoundingClientRect(), hl = (s.hal && document.querySelector(s.hal)?.getBoundingClientRect()) || { left: r.left - 6, top: r.top - 6, right: r.right + 6, bottom: r.bottom + 6 };
    lagg(m[0], 0, 0, W, hl.top); lagg(m[1], 0, hl.bottom, W, H - hl.bottom); lagg(m[2], 0, hl.top, hl.left, hl.bottom - hl.top); lagg(m[3], hl.right, hl.top, W - hl.right, hl.bottom - hl.top);
    ram.style.display = ''; Object.assign(ram.style, { left: r.left - 6 + 'px', top: r.top - 6 + 'px', width: r.width + 12 + 'px', height: r.height + 12 + 'px' });
    bub.style.display = ''; const bh = bub.offsetHeight, over = s.topp || hl.top - bh - 16 > 50 && (hl.top > H - hl.bottom || H - hl.bottom < bh + 40);
    const trangt = !over && hl.bottom + 14 + bh > H - 10 && r.top > bh + 70;   // liten skärm: hellre över rutans bild än över knappen
    bub.style.top = Math.round(trangt ? 50 : over ? s.topp ? 50 : hl.top - bh - 14 : Math.min(H - bh - 40, hl.bottom + 14)) + 'px'; sedan = nu;
  }
  requestAnimationFrame(tick);
}
