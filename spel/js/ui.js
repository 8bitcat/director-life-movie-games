// Menyernas byggstenar i DOM: knappar, rutor i en kö, lappar, flygande belöningar och konfetti.
import { L, LANG } from './i18n.js';
import { ikon, stj } from './grafik.js';
import { ljud } from './ljud.js';
export const $ = (s, r = document) => r.querySelector(s);
export function e(tag, cls, ...barn) { const el = document.createElement(tag); if (cls) el.className = cls; for (const b of barn.flat(3)) if (b != null && b !== false) el.append(b.nodeType ? b : String(b)); return el; }
export const px = (c, k = 2) => { const n = document.createElement('canvas'); n.width = c.width; n.height = c.height; n.getContext('2d').drawImage(c, 0, 0); n.style.width = c.width * k + 'px'; n.style.height = c.height * k + 'px'; return n; };
export const ik = (n) => px(ikon(n));
export const stjarnor = (b, k = 2) => e('span', 'stjs', [0, 1, 2, 3, 4].map((i) => px(stj(b >= i + 1 ? 2 : b >= i + 0.5 ? 1 : 0), k)));
const LOK = { nb: 'nb-NO', ms: 'ms-MY' }[LANG] || LANG;
const SUF = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No'];
export function tal(n) { n = Math.floor(n); if (n < 1e5) return n.toLocaleString(LOK).replace(/\s/g, '\u00a0'); let i = 0, v = n; while (v >= 1000 && i < SUF.length - 1) { v /= 1000; i++; } const d = v < 10 ? 2 : v < 100 ? 1 : 0, f = 10 ** d; return (Math.floor(v * f) / f).toLocaleString(LOK, { maximumFractionDigits: d }) + '\u00a0' + SUF[i]; }
export const tid = (s) => { s = Math.max(0, Math.ceil(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), q = s % 60, z = (x) => String(x).padStart(2, '0'); return h ? `${h}:${z(m)}:${z(q)}` : `${m}:${z(q)}`; };
export const langd = (s) => (s < 60 ? L(['{0} sec', '{0} sek'], s) : s < 3600 ? L(['{0} min', '{0} min'], s / 60 | 0) : L(['{0} h', '{0} tim'], +(s / 3600).toFixed(1))).replace(' ', '\u00a0');
export const pris = (n, sort = 'mynt') => e('span', 'pris', ik(sort), e('span', 'nr', tal(n)));
export function kn(text, farg, f, o = {}) { const b = e('button', 'kn ' + (farg || ''), o.ikon && ik(o.ikon), o.barn || e('span', '', text, o.liten && e('small', '', o.liten))); if (o.id) b.dataset.id = o.id; if (o.cls) b.classList.add(...o.cls.split(' ')); b.onclick = (ev) => { ljud(o.ljud || 'klick'); haptik(); f?.(ev, b); }; return b; }
export const haptik = (s = 'LIGHT') => { try { window.Capacitor?.Plugins?.Haptics?.impact?.({ style: s }); } catch { /* ok */ } };

// ---------- rutorna: en åt gången, resten väntar i kön ----------
const oppna = [], ko = []; let hinder = () => false; export const sattHinder = (f) => { hinder = f; }; let vantar = () => false; export const sattVantar = (f) => { vantar = f; };   // vantar: kön står still medan något byggs eller mynten flyger
export const ruta = () => oppna[oppna.length - 1] || null;
export function oppnaRuta({ titel, ikonNamn, kropp, fot, mitt = false, stangbar = true, vidStang, id, klass }) {
  const r = { id }, sl = e('div', 'sloja' + (mitt ? ' mitt' : '')), bx = e('div', 'ruta ' + (klass || '')), kr = e('div', 'kropp'); r.sl = sl; r.kropp = kr; r.box = bx; if (id) bx.dataset.ruta = id;
  r.stang = (tyst) => { if (r.borta) return; r.borta = true; oppna.splice(oppna.indexOf(r), 1); if (!tyst) ljud('stang'); sl.classList.add('bort'); setTimeout(() => sl.remove(), 170); vidStang?.(); setTimeout(tomKo, 200); };
  if (titel) { const h2 = e('h2', '', titel); r.titel = h2; bx.append(e('div', 'huvud', ikonNamn && ik(ikonNamn), h2, stangbar && kn('✕', 'rod', () => r.stang(), { cls: 'stang', id: 'stang' }))); }
  bx.append(kr); const ft = e('div', 'fot'); r.fot = ft; r.satt = (k, f) => { const y = kr.scrollTop; kr.replaceChildren(...[k].flat(3).filter(Boolean)); if (f !== undefined) { ft.replaceChildren(...[f].flat(3).filter(Boolean)); } if (ft.childNodes.length) { if (!ft.parentNode) bx.append(ft); } else ft.remove(); kr.scrollTop = y; requestAnimationFrame(mer); };
  // K6: «▼ 3 till» när listan fortsätter nedanför kanten
  const mm = e('div', 'mer'); const mer = () => { const under = [...kr.querySelectorAll('.kort, .bit, .aff, h3')].filter((x) => x.getBoundingClientRect().top > kr.getBoundingClientRect().bottom - 12).length, vis = kr.scrollHeight - kr.clientHeight - kr.scrollTop > 24; if (!vis) { mm.remove(); return; } mm.textContent = under ? '↓ ' + L(['{0} more', '{0} till'], under) : '↓'; if (!mm.parentNode) { bx.append(mm); mm.style.top = 'auto'; } mm.style.bottom = Math.max(6, bx.getBoundingClientRect().bottom - kr.getBoundingClientRect().bottom - 6) + 'px'; }; kr.addEventListener('scroll', mer, { passive: true });
  if (stangbar) sl.addEventListener('click', (ev) => { if (ev.target === sl) r.stang(); }); sl.append(bx); $('#slojor').append(sl); oppna.push(r); ljud('oppna'); const k = typeof kropp === 'function' ? kropp(r) : kropp, ff = typeof fot === 'function' ? fot(r) : fot; if (k !== undefined || ff !== undefined) r.satt(k ?? [], ff ?? []); return r;
}
export function stangAlla() { while (oppna.length) oppna[oppna.length - 1].stang(true); }
export const iKo = (f) => { ko.push(f); setTimeout(tomKo, 250); };
export function tomKo() { if (!ko.length || oppna.length || hinder()) return; if (vantar()) return void setTimeout(tomKo, 200); ko.shift()(); }
export const koLangd = () => ko.length;

// ---------- lappar (en i taget), flygande mynt och konfetti ----------
const lk = []; let lappNu = false;
// sen = vänta tills rutan är stängd, så att lappen aldrig ligger över rutans rubrik och flikar (K5)
export function lapp(text, ikonNamn, sen) { if (sen && ruta()) return void setTimeout(() => lapp(text, ikonNamn, sen), 400); if (hinder() || lk.some((l) => l[0] === text)) return; lk.push([text, ikonNamn]); if (!lappNu) nastaLapp(); }
function nastaLapp() { const l = lk.shift(); if (!l) { lappNu = false; return; } lappNu = true; const el = e('div', 'lapp', l[1] && ik(l[1]), l[0]); $('#lappar').append(el); setTimeout(() => { el.classList.add('bort'); setTimeout(() => { el.remove(); nastaLapp(); }, 200); }, 1700); }
export function flyg(sort, x, y, n = 8, klar) {
  const m = $(sort === 'mynt' ? '#hmynt' : sort === 'stoft' ? '#hstoft' : '#nav [data-flik=affischer]')?.getBoundingClientRect(); if (!m) return klar?.(); const tx = m.left + 10, ty = m.top + 6; let kvar = n;
  for (let i = 0; i < n; i++) { const c = ik(sort === 'affisch' ? 'affisch' : sort); c.classList.add('flyg'); document.body.append(c); const sx = x - 18 + (Math.random() - 0.5) * 70, sy = y - 18 + (Math.random() - 0.5) * 40, hx = (sx + tx) / 2 + (Math.random() - 0.5) * 140, hy = Math.min(sy, ty) - 30 - Math.random() * 60, t0 = performance.now() + i * 55, T = 520 + Math.random() * 160;
    const kor = (nu) => { const u = Math.min(1, Math.max(0, (nu - t0) / T)), a = (1 - u) ** 2, b = 2 * u * (1 - u), d = u * u, X = a * sx + b * hx + d * tx, Y = a * sy + b * hy + d * ty; c.style.transform = `translate(${Math.round(X / 2) * 2}px,${Math.round(Y / 2) * 2}px)`; c.style.opacity = nu < t0 ? 0 : 1; if (u < 1) return requestAnimationFrame(kor); c.remove(); ljud(sort === 'stoft' ? 'stoft' : 'mynt'); studs(sort); if (!--kvar) klar?.(); }; requestAnimationFrame(kor); }
}
export function studs(sort) { const h = $(sort === 'mynt' ? '#hmynt' : '#hstoft'); if (!h) return; h.classList.remove('studs'); void h.offsetWidth; h.classList.add('studs'); }
export function konfetti(n = 46) { const F = ['#e8604c', '#f6d050', '#5cb0a8', '#fff8ec', '#b07ad8', '#52ac70']; for (let i = 0; i < n; i++) { const c = e('i', 'konf'); c.style.background = F[i % 6]; document.body.append(c); const x = Math.random() * innerWidth, d = 60 * (Math.random() - 0.5); c.animate([{ transform: `translate(${x}px,-20px)` }, { transform: `translate(${x + d}px,${innerHeight * 0.55}px) rotate(180deg)` }, { transform: `translate(${x - d}px,${innerHeight + 20}px) rotate(360deg)` }], { duration: 1500 + Math.random() * 1400, delay: Math.random() * 400, easing: 'linear' }).onfinish = () => c.remove(); } }
export const mitt = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
