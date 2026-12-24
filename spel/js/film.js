// Filmens väg: välj manus, stjärna, kuliss och längd → tre tagningar → trailer → premiär.
import * as M from './studio.js';
import * as B from './balans.js';
import * as G from './grafik.js';
import * as V from './varld.js';
import * as P from './plattform.js';
import { GENRER, SKADIS, PRYLAR, LANGDNAMN } from './data.js';
import { L } from './i18n.js';
import { ljud, musik } from './ljud.js';
import { e, kn, ik, px, stjarnor, tal, langd, oppnaRuta, ruta, lapp, flyg, konfetti, mitt, haptik } from './ui.js';
import { App } from './app.js';
const F = window.FIGUR;
export const titel = (f) => L(GENRER[f.genre].manus[f.manus]) + (f.uppf ? ' II' : '');
const N = (g) => L(GENRER[g].namn);
// ett utsnitt av kulissen i äkta bildpunkter: w×h i bildpunkter
export function utsnitt(genre, w, h, stil = '') { const c = document.createElement('canvas'); c.width = w; c.height = h; const k = G.kuliss(genre, stil); c.getContext('2d').drawImage(k, -Math.round((k.width - w) / 2), -Math.round((k.height - h) / 2)); return c; }
export const saker = (f) => { const p = M.passar(f.genre, f.kuliss, f.stjarna), T = B.BETYG; return Math.min(5, T.bas + [0, T.kulissNara, T.kulissRatt][p.k] + [0, T.stjarnaNara, T.stjarnaRatt][p.s] + (p.p ? T.pryl : 0)); };
export const hogst = (f) => Math.min(5, saker(f) + 1.5);

// ---------- 1. välj film ----------
let val = null;
function forslag(genre) {
  const lediga = M.skadisar().filter((k) => !M.S.hallar.some((f) => f && f.stjarna === k)), g = genre || M.genrer().slice().sort((a, b) => kvarManus(b) - kvarManus(a) || M.genrer().indexOf(b) - M.genrer().indexOf(a)).find((x) => lediga.some((k) => M.passar(x, x, k).s)) || 'komedi';
  const manus = [0, 1, 2, 3, 4].find((i) => !M.S.affischer[M.manusId(g, i)]) ?? M.S.filmNr % 5; return { genre: g, manus, kuliss: g, stjarna: basta(g, lediga), langd: val?.langd || 'kort', gast: false, uppf: false };
}
const kvarManus = (g) => [0, 1, 2, 3, 4].filter((i) => !M.S.affischer[M.manusId(g, i)]).length;
const basta = (g, l) => l.slice().sort((a, b) => M.passar(g, g, b).s - M.passar(g, g, a).s || (M.S.skadisFilmer[a] || 0) - (M.S.skadisFilmer[b] || 0))[0];
export function valjFilm(forval) {
  const st = M.kanStarta(); if (st !== 'ok') return App.upptaget(st);
  const lediga = M.skadisar().filter((k) => !M.S.hallar.some((f) => f && f.stjarna === k)); val = Object.assign(forslag(forval?.genre), forval || {}); if (!lediga.includes(val.stjarna)) val.stjarna = basta(val.genre, lediga); if (!M.langder().some((l) => l.id === val.langd)) val.langd = 'kort';
  const pr = (l) => { const f = { ...val, langd: l.id, tag: [2, 2, 2], trailer: M.oppen('trailer') ? 1 : null }; return pris2(M.filmPengar(f)); }, pris2 = (n) => e('span', 'pris', ik('mynt'), e('span', 'nr', tal(n)));
  const vaxel = (i, a, b, pa, f) => { const x = e('button', 'kort' + (pa ? ' val' : ''), ik(i), e('div', 'tx', e('b', '', a), b), pa ? ik('bock') : ik('plus')); x.onclick = () => { ljud('klick'); f(); }; return x; };
  oppnaRuta({ id: 'film', titel: L(['New film', 'Ny film']), ikonNamn: 'film', kropp: (r) => { rita(r, true); return undefined; } });
  function hylla(namn, l) { const h = e('div', 'hyll', l); h.dataset.hyll = namn; return h; }
  function bit(vald, f, ...inn) { const b = e('button', 'bit' + (vald ? ' val' : ''), inn); b.onclick = () => { ljud('klick'); haptik(); f(); }; return b; }
  function rita(r, forst) {
    const lagen = {}; r.kropp.querySelectorAll('[data-hyll]').forEach((h) => { lagen[h.dataset.hyll] = h.scrollLeft; }); const andra = (o) => { Object.assign(val, o); if (o.genre) { val.manus = [0, 1, 2, 3, 4].find((i) => !M.S.affischer[M.manusId(o.genre, i)]) ?? 0; val.uppf = false; } rita(r); };
    const g = M.genrer(), dag = M.bestallning(), k = [];
    if (dag && !dag.klar) k.push(e('button', 'kort', ik('idag'), e('div', 'tx', e('b', '', L(['Today\'s order', 'Dagens beställning'])), L(['{0} on the {1} set', '{0} i kulissen {1}'], N(dag.genre), L(GENRER[dag.kuliss].kuliss))), ik('hopp'))), k[0].onclick = () => { ljud('klick'); andra({ genre: dag.genre, kuliss: dag.kuliss, stjarna: basta(dag.genre, lediga) }); };
    k.push(e('h3', '', L(['Genre', 'Genre'])), hylla('genre', g.map((x) => bit(x === val.genre, () => andra({ genre: x, kuliss: x, stjarna: basta(x, lediga) }), px(G.rekv(x, 0)), e('span', '', N(x)), kvarManus(x) ? e('span', 'm nr', `${5 - kvarManus(x)}/5`) : ik('bock')))));
    k.push(e('h3', '', L(['Script', 'Manus'])), hylla('manus', [0, 1, 2, 3, 4].map((i) => { const b = M.S.affischer[M.manusId(val.genre, i)]; return bit(i === val.manus, () => andra({ manus: i, uppf: false }), px(G.rekv(val.genre, i)), e('span', '', L(GENRER[val.genre].manus[i])), b ? e('span', 'm nr', '★ ' + b.toLocaleString()) : e('span', 'm mm', L(['New', 'Ny']))); })));
    k.push(e('h3', '', L(['Star', 'Stjärna'])), hylla('stjarna', lediga.slice().sort((a, b) => M.passar(val.genre, val.kuliss, b).s - M.passar(val.genre, val.kuliss, a).s).map((s) => { const p = M.passar(val.genre, val.kuliss, s).s, dr = M.oppen('drom') && SKADIS[s].drom === val.genre && !M.S.drom[s]; const b = bit(s === val.stjarna, () => andra({ stjarna: s }), e('div', '', portr(s)), e('span', '', SKADIS[s].namn), e('span', p ? 'm' : 'm mm', dr ? L(['Dream role', 'Drömroll']) : p === 2 ? L(['Perfect', 'Perfekt']) : p ? L(['Good', 'Bra']) : N(SKADIS[s].ratt))); b.dataset.s = s; return b; })));
    k.push(e('h3', '', L(['Length', 'Längd'])), hylla('langd', B.LANGDER.map((l) => { const op = l.niva <= M.niva(); const b = bit(l.id === val.langd, () => (op ? andra({ langd: l.id }) : lapp(L(['Opens at studio level {0}', 'Öppnas på studionivå {0}'], l.niva), 'las')), e('span', '', L(LANGDNAMN[l.id])), op ? e('span', 'nr', langd(l.sek)) : ik('las'), op ? pr(l) : e('span', 'm mm nr', L(['Level {0}', 'Nivå {0}'], l.niva))); if (!op) b.classList.add('opt'); b.dataset.l = l.id; return b; })));
    k.push(e('h3', '', L(['Set', 'Kuliss'])), hylla('kuliss', g.slice().sort((a, b) => M.passar(val.genre, b, val.stjarna).k - M.passar(val.genre, a, val.stjarna).k).map((x) => { const p = M.passar(val.genre, x, val.stjarna).k; return bit(x === val.kuliss, () => andra({ kuliss: x }), px(utsnitt(x, 50, 34)), e('span', '', L(GENRER[x].kuliss)), e('span', p ? 'm' : 'm mm', p === 2 ? L(['Perfect', 'Perfekt']) : p ? L(['Good', 'Bra']) : L(['Odd', 'Udda']))); })));
    const id = M.manusId(val.genre, val.manus), kanU = M.oppen('uppfoljare') && (M.S.affischer[id] || 0) >= 4;
    if (kanU) k.push(vaxel('klipp', L(['Make it a sequel', 'Gör en uppföljare']), L(['25% more ticket money', '25 % mer biljettpengar']), val.uppf, () => andra({ uppf: !val.uppf })));
    if (M.oppen('gast')) k.push(vaxel('stoft', L(['Guest star cameo', 'Gästroll']), L(['50% more ticket money for {0} stardust', '50 % mer biljettpengar för {0} stjärnstoft'], B.GAST.pris), val.gast, () => (M.S.stoft < B.GAST.pris ? App.brist('stoft', B.GAST.pris - M.S.stoft, 'gast') : andra({ gast: !val.gast }))));
    if (M.S.vangast && M.S.vangast.dag === M.dagNr() && !M.S.vangast.anv) k.push(e('div', 'kort', ik('van'), e('div', 'tx', e('b', '', L(['{0} is visiting', '{0} är på besök'], M.S.vangast.namn)), L(['15% more ticket money for this film', '15 % mer biljettpengar för den här filmen']))));
    const s = saker(val), h = hogst(val), fot = e('div', 'radk', e('div', 'tx', e('div', 'liten', L(['With three perfect takes', 'Med tre perfekta tagningar'])), stjarnor(h)), kn(L(['Shoot!', 'Spela in!']), 'gron', () => { const f = M.startaFilm(val); if (!f.ok) return App.upptaget(f.fel); r.stang(true); App.filmStartad(f.i); }, { cls: 'stor', id: 'spelain', ikon: 'kamera', ljud: 'klapp' })); fot.firstChild.style.flex = 1;
    r.satt(k, fot); if (!forst) r.kropp.querySelectorAll('[data-hyll]').forEach((x) => { x.scrollLeft = lagen[x.dataset.hyll] || 0; });
  }
}
export function portr(s, genre) { const c = document.createElement('canvas'); c.width = 68; c.height = 74; F.rita(c.getContext('2d'), G.look(s, genre), 'idle', 0, 0, 34, 72); return px(c, 1); }

// ---------- 2. tagningarna ----------
const scenC = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.style.width = w + 'px'; c.style.height = h + 'px'; c.getContext('2d').imageSmoothingEnabled = false; return c; };
const AKT = { komedi: ['fniss', 'dans', 'wave'], aventyr: ['walk', 'stracka', 'sword'], rymd: ['wave', 'jubel', 'stracka'], kostym: ['wave', 'dans', 'stracka'], rysare: ['stracka', 'walk', 'fniss'], sport: ['walk', 'jubel', 'stracka'], deckare: ['walk', 'idle', 'wave'], sjo: ['sword', 'wave', 'walk'], western: ['idle', 'stracka', 'walk'], musikal: ['dans', 'jubel', 'dans'], saga: ['sword', 'dans', 'wave'], hjalte: ['stracka', 'jubel', 'walk'] };
export function ritaScen(c, f, t, akt = 0) { const g = c.getContext('2d'), k = G.kuliss(f.kuliss, M.S.valdStil.alla || ''), x0 = Math.round((c.width - k.width * 2) / 4) * 2, a = AKT[f.genre][akt % 3], y = Math.min(c.height - 8, 118); g.fillStyle = '#c48c50'; g.fillRect(0, 0, c.width, c.height); G.rita2(g, k, x0, c.height > 116 ? 2 : -6); const fr = Math.floor(t * (F.ANIM[a]?.fps || 6)); const dx = a === 'walk' ? Math.round(Math.sin(t * 1.4) * 22) * 2 : 0, dir = a === 'walk' ? (Math.cos(t * 1.4) > 0 ? 3 : 2) : 0; g.fillStyle = 'rgba(60,30,30,.3)'; g.fillRect(c.width / 2 - 32 + dx, y - 4, 24, 6); F.rita(g, G.look(f.stjarna, f.genre), a, dir, fr, c.width / 2 - 20 + dx, y); g.drawImage(G.rekv(f.genre, f.manus), Math.round(c.width / 4 + 22) * 2, y - 44, 36, 36); }
export function tagningar(i) {
  const f = M.S.hallar[i]; if (!f) return; const bredd = M.gronBredd(); let pos = 0, riktn = 1, gron = 0.5, vantar = true, t = 0, sist = performance.now(), lever = true, skall = 1.2; const c = scenC(300, 124), hund = scenC(56, 44), matare = e('div'), zon = e('i'), nal = e('i'), svar = e('div', 'mittat'), prickar = e('div', 'mittat');
  matare.style.cssText = 'position:relative;height:34px;margin:8px 4px;background:#e8604c;border:4px solid #3a2a30;box-shadow:inset 0 4px 0 #f0917c'; zon.style.cssText = 'position:absolute;top:0;bottom:0;background:#6fc04e;box-shadow:inset 0 4px 0 #a0e07a'; nal.style.cssText = 'position:absolute;top:-10px;bottom:-10px;width:8px;margin-left:-4px;background:#fff8ec;border:2px solid #3a2a30'; matare.append(zon, nal); svar.style.cssText = 'height:26px;font-size:20px;font-weight:700'; prickar.className = 'mittat stjs'; prickar.style.cssText = 'display:flex;justify-content:center;gap:8px;height:40px';
  const ram = e('div', '', c, hund); ram.style.cssText = 'position:relative;width:308px;margin:0 auto;border:4px solid #3a2a30'; hund.style.cssText += ';position:absolute;right:4px;bottom:2px';
  const knapp = kn(L(['Action!', 'Tagning!']), 'gul', () => slag(), { cls: 'stor bred', id: 'action', ljud: 'klapp' });
  const r = oppnaRuta({ id: 'tagning', mitt: true, titel: titel(f), ikonNamn: 'kamera', kropp: [ram, prickar, matare, svar], fot: knapp, vidStang: () => { lever = false; App.rita(); if (f.tag.length >= 3) App.hande('tagningarKlara', i); } });
  const nyTagning = () => { const n = f.tag.length; prickar.replaceChildren(...[0, 1, 2].map((k) => px(G.stjS(f.tag[k] === 2 ? 2 : f.tag[k] ? 1 : 0)))); if (n >= 3) { knapp.disabled = true; const p = f.tag.filter((x) => x === 2).length; svar.textContent = p === 3 ? L(['Three perfect takes!', 'Tre perfekta tagningar!']) : L(['All three takes are done', 'Alla tre tagningar är klara']); if (p === 3) konfetti(20); setTimeout(() => r.stang(), 1000); return; } gron = 0.12 + bredd / 2 + Math.random() * (0.76 - bredd); zon.style.left = (gron - bredd / 2) * 100 + '%'; zon.style.width = bredd * 100 + '%'; vantar = false; skall = 0.7; ljud('skall'); V.skall(i); svar.textContent = L(['Take {0} of 3', 'Tagning {0} av 3'], n + 1); svar.style.color = ''; };
  function slag() { if (vantar || f.tag.length >= 3) return; vantar = true; const bra = Math.abs(pos - gron) <= bredd / 2 + 0.008; M.tagning(i, bra); svar.textContent = bra ? L(['Perfect take!', 'Perfekt tagning!']) : L(['Good take!', 'Bra tagning!']); svar.style.color = bra ? '#3f8f3a' : '#a8563f'; if (bra) { ljud('perfekt'); haptik('MEDIUM'); } else { matare.animate([{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], 180); } prickar.replaceChildren(...[0, 1, 2].map((k) => px(G.stjS(f.tag[k] === 2 ? 2 : f.tag[k] ? 1 : 0)))); App.hande('tagning', bra); setTimeout(() => lever && nyTagning(), 750); }
  const kor = (nu) => { if (!lever) return; const dt = Math.min(0.05, (nu - sist) / 1000); sist = nu; t += dt; if (!vantar) { pos += riktn * dt * 0.85; if (pos > 1) { pos = 1; riktn = -1; } if (pos < 0) { pos = 0; riktn = 1; } nal.style.left = pos * 100 + '%'; } ritaScen(c, f, t, f.tag.length); skall -= dt; const h = hund.getContext('2d'); h.clearRect(0, 0, 56, 44); h.save(); h.translate(56, 0); h.scale(-1, 1); h.drawImage(G.klappa(skall > 0 ? 'skall' : 'sitt', Math.floor(t * 7)), 0, 0, 56, 44); h.restore(); requestAnimationFrame(kor); };
  setTimeout(nyTagning, 350); requestAnimationFrame(kor); window.__tagning = { get pos() { return pos; }, get gron() { return gron; }, bredd, get redo() { return !vantar; }, slag };
}

// ---------- 3. trailern och premiären ----------
export function premiar(i) {
  const f = M.S.hallar[i]; if (!f || !M.arKlar(i)) return;
  if (f.tag.length < 3 && !f.fragat) { f.fragat = 1; return tagningar(i); }
  if (!M.oppen('trailer')) return visa(i, null);
  let lever = true; const c = [scenC(300, 118), scenC(300, 118)], r = oppnaRuta({ id: 'trailer', mitt: true, titel: L(['Pick the trailer scene', 'Välj trailerscen']), ikonNamn: 'klipp', stangbar: true, vidStang: () => { lever = false; }, kropp: [e('p', 'mittat', L(['A trailer gives 10% more ticket money.', 'En trailer ger 10 % mer biljettpengar.'])), c.map((x, k) => { const b = e('button', 'bit', x, e('span', '', L(['Scene {0}', 'Scen {0}'], k + 1))); b.style.cssText = 'width:100%;margin-bottom:6px'; b.dataset.id = 'trailer' + k; b.onclick = () => { ljud('klapp'); r.stang(true); setTimeout(() => visa(i, k), 180); }; return b; })] });
  const t0 = performance.now(), kor = (nu) => { if (!lever) return; c.forEach((x, k) => ritaScen(x, f, (nu - t0) / 1000 + k * 1.3, k)); requestAnimationFrame(kor); }; requestAnimationFrame(kor);
}
function brister(r) { const f = r.f, p = r.passar, u = []; const gr = f.tag.filter((x) => x === 2).length;
  if (p.k < 2) u.push(['stil', L(['The set {0} suits this genre better', 'Kulissen {0} passar genren bättre'], L(GENRER[f.genre].kuliss))]); if (p.s < 2) u.push(['folk', L(['{0} shines in {1}', '{0} är bäst i {1}'], SKADIS[f.stjarna].namn, N(SKADIS[f.stjarna].ratt))]);
  if (gr < 3) u.push(['kamera', L(['Perfect takes: {0} of 3', 'Perfekta tagningar: {0} av 3'], gr)]); if (!p.p && r.b < 5) u.push(['hammare', L(['{0} adds half a star to this genre', '{0} ger en halv stjärna i den här genren'], L(PRYLAR[GENRER[f.genre].pryl]))]); return u; }
function visa(i, trailer) {
  const r = M.premiar(i, trailer); if (!r) return; App.hall(r.mynt + (r.best?.mynt || 0), r.stoft); const f = r.f, c = scenC(316, 190), g = c.getContext('2d'); let lever = true, t = 0, sist = performance.now(), tanda = 0, klar = false, tagen = false; const st = e('div', 'stjs'); st.style.cssText = 'justify-content:center;display:flex;gap:4px;margin:6px 0;height:33px';
  const inn = e('div', 'kol'), publik = [0, 1, 2, 3, 4, 5].map(() => G.slumpLook(Math.random)), fyll = (b) => st.replaceChildren(...[0, 1, 2, 3, 4].map((i) => px(G.stjS(b >= i + 1 ? 2 : b >= i + 0.5 ? 1 : 0)))); fyll(0); musik('tema-' + f.genre); ljud('ridaa');
  const samla = kn('', 'gron', () => hamta(), { cls: 'stor bred', id: 'hamta', ljud: 'biljett', barn: e('span', 'pris', L(['Collect', 'Hämta']), ' ', ik('mynt'), e('span', 'nr', tal(r.mynt + (r.best?.mynt || 0)))) });
  const rt = oppnaRuta({ id: 'premiar', mitt: true, titel: titel(f), ikonNamn: 'biograf', stangbar: false, kropp: [Object.assign(c, { onclick: () => snabb() }), st, inn], fot: samla, vidStang: () => { lever = false; musik('studio'); } }); c.style.margin = '0 auto';
  const steg = r.b * 2; const tand = () => { if (!lever || klar) return; tanda = Math.min(steg, tanda + 2); fyll(tanda / 2); ljud('stjarna'); haptik(); if (tanda < steg) setTimeout(tand, 330); else slut(); }; setTimeout(tand, 1250); const snabb = () => { if (!klar) { t = Math.max(t, 1.2); fyll(r.b); slut(); } };
  function slut() { if (klar) return; klar = true; ljud('jubel'); V.publikfest(4 + Math.round(r.b)); if (r.b >= 4) konfetti(r.b >= 5 ? 60 : 30); const rad = (i2, a, b) => e('div', 'kort', ik(i2), e('div', 'tx', e('b', '', a), b));
    const ut = []; if (r.affisch) ut.push(e('div', 'radk', px(G.affisch(f.genre, f.manus, f.stjarna), 1), e('div', '', e('b', '', L(['New poster!', 'Ny affisch!'])), e('p', 'liten', L(['It hangs on your wall now. {0} of 60.', 'Den hänger på din vägg nu. {0} av 60.'], Object.keys(M.S.affischer).length)), e('span', 'pris', '+', ik('stoft'), e('span', 'nr', B.STOFT.affisch)))));
    if (r.best) ut.push(rad('idag', L(['Order delivered!', 'Beställningen levererad!']), e('span', 'pris', '+', ik('mynt'), tal(r.best.mynt), ' ', ik('stoft'), B.STOFT.bestallning))); if (r.drom) ut.push(rad('folk', L(['A dream role for {0}!', 'En drömroll för {0}!'], SKADIS[f.stjarna].namn), e('span', 'pris', '+', ik('stoft'), B.STOFT.drom)));
    const br = r.b < 5 ? brister(r).slice(0, 2) : []; if (br.length) ut.push(e('div', 'liten', L(['To get more stars:', 'För fler stjärnor:'])), br.map((b) => e('div', 'radk liten', ik(b[0]), b[1]))); else if (r.b >= 5) ut.push(e('p', 'mittat', e('b', '', L(['Five stars! A masterpiece.', 'Fem stjärnor! Ett mästerverk.'])))); ut.push(App.malrad()); inn.replaceChildren(...ut.flat(2)); inn.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], 200); App.hande('premiarKlar', r); }
  function hamta() { if (tagen) return; tagen = true; if (!klar) { fyll(r.b); klar = true; App.hande('premiarKlar', r); } const [x, y] = mitt(samla); App.slapp(r.mynt + (r.best?.mynt || 0), r.stoft, x, y); if (r.affisch) flyg('affisch', x, y - 200, 1); rt.stang(true); App.rita(); App.efterPremiar(r); }
  const kor = (nu) => { if (!lever) return; const dt = Math.min(0.05, (nu - sist) / 1000); sist = nu; t += dt; g.fillStyle = '#2e2026'; g.fillRect(0, 0, 316, 190); const s = kor.s || (kor.s = scenC(240, 120)); ritaScen(s, f, t, Math.floor(t / 2.2)); g.drawImage(s, 38, 10); g.fillStyle = '#e8b23a'; g.fillRect(34, 6, 248, 4); g.fillRect(34, 130, 248, 4); g.fillRect(34, 6, 4, 128); g.fillRect(278, 6, 4, 128);
    const o = Math.max(0, 1 - Math.max(0, t - 0.35) / 0.8), wv = Math.round((26 + 100 * o) / 2) * 2; for (const v of [0, 1]) for (let x = 0; x < wv + 8; x += 8) { g.fillStyle = ['#8a2a30', '#a83a3a', '#c84c44', '#a83a3a'][(x / 8) % 4]; g.fillRect(v ? 316 - x - 8 : x, 0, 8, 140); } g.fillStyle = '#c84c44'; for (let x = 0; x < 316; x += 20) { g.fillRect(x, 0, 18, 12); g.fillRect(x + 4, 12, 10, 4); }
    publik.forEach((p, k) => F.rita(g, p, klar ? 'jubel' : t > 1 && Math.floor(t * 2 + k) % 5 === 0 ? 'wave' : 'idle', 1, Math.floor(t * (klar ? 10 : 4)) + k * 2, 40 + k * 48, 208 + (k & 1) * 6)); requestAnimationFrame(kor); }; requestAnimationFrame(kor);
}
