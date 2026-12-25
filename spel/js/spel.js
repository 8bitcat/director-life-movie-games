// Spelslingan: tiden, huvudet, flikarna, skyltarna i hallarna och allt som binder ihop studion med menyerna.
import * as M from './studio.js';
import * as B from './balans.js';
import * as G from './grafik.js';
import * as V from './varld.js';
import * as P from './plattform.js';
import * as F from './film.js';
import * as S from './sidor.js';
import * as Guide from './guide.js';
import { L, LANG } from './i18n.js';
import { ljudStart, ljud, musik } from './ljud.js';
import { $, e, kn, ik, tal, tid, ruta, stangAlla, iKo, tomKo, sattHinder, sattVantar, lapp, flyg, konfetti, haptik } from './ui.js';
import { App } from './app.js';

document.documentElement.lang = LANG; G.menyBilder();
const fanns = M.ladda(); let holdM = 0, holdS = 0, visM = 0;   // hold = belöningar som inte har flugit fram till räknaren än
Object.assign(App, {
  spara: () => { M.S.borta = Date.now(); M.spara(); },
  butikOppen: () => M.S.guideKlar && (M.S.pass >= 2 || M.S.antal >= 7),
  dolj: null, brist: S.brist, valjFilm: F.valjFilm, upptaget: S.teamUpptaget, tagningar: F.tagningar, guide: () => { stangAlla(); App.byt('dal'); Guide.starta(true); },
  hall: (m, s) => { holdM += m; holdS += s; },
  slapp: (m, s, x, y) => {
    if (m) flyg('mynt', x, y, Math.min(12, 6 + Math.log10(m + 1) | 0), () => { holdM = Math.max(0, holdM - m); });
    if (s) flyg('stoft', x, y, Math.min(8, s), () => { holdS = Math.max(0, holdS - s); });
  },
  malrad: () => {
    const m = M.mal(), i = e('i'); i.style.width = m.nu / m.av * 100 + '%';
    const d = e('div', 'radk', e('b', 'nr', `${m.nu}/${m.av}`), e('span', '', m.typ === 'niva' ? L(['to studio level {0}', 'till studionivå {0}'], m.niva) : L(['Posters', 'Affischer'])), e('div', 'stapel', i));
    d.style.cssText = 'padding:4px 2px 8px;font-size:15px'; return d;
  },
  // studion har två platser: byt(plats) går över till dalen eller havet, och tillHall byter själv när hallen ligger på den andra
  byt: (p) => { if (!V.byt(p)) return false; fart = 0; ljud('hopp'); skyltar(true); genvagar(); return true; },
  tillHall: (i = V.forsta()) => { if (V.L.hallar[i] == null) App.byt(V.platsFor(i)); V.akTill(V.L.hallar[i] ?? V.L.hallar[V.forsta()] ?? V.L.hus); },
  tillKlar: () => { const i = hittaHall((f, k) => M.arKlar(k)); if (i >= 0) App.tillHall(i); },
  hande: (n, d) => { Guide.hande(n); if (n === 'tagningarKlara' && !Guide.kor()) { const f = M.S.hallar[d]; if (f && f.langd !== 'kort' && P.kanFraga()) iKo(S.notisfraga); } },
  filmStartad: (i) => {
    App.tillHall(i); ljud('bygg'); V.damm(208, V.L.hallar[i] + 120, 24); App.rita(); App.spara(); const f = M.S.hallar[i]; P.h('film_start', { genre: f.genre, langd: f.langd });
    setTimeout(() => { if (!ruta() && M.S.hallar[i] === f && !f.tag.length) F.tagningar(i); }, 1500);
  },
  kopt: (p) => {
    Guide.hande('kopt'); if (p.typ === 'hall') App.byt(V.platsFor(+p.vad - 1)); if (p.typ === 'pryl') App.byt(V.havspryl(p.vad) ? 'hav' : 'dal'); App.rita(); App.spara(); V.publikfest(1); ljud('bygg');
    if (p.typ === 'hall' || p.typ === 'pryl') {   // kameran åker dit och bygget syns på plats
      stangAlla(); V.byggUpp(p.typ, p.vad, () => { ljud('jubel'); haptik('MEDIUM'); skyltar(true); }); skyltar(true); setTimeout(() => ljud('bygg'), 600);
    }
    if (p.typ === 'skadis') { stangAlla(); V.nyStjarna(p.vad); setTimeout(() => ljud('jubel'), 1900); }
    if (p.id === 'genre:rysare') M.S.sett.monster = 1;   // Monsterkulissen visas en gång när rysaren har öppnats
    const d = S.beskriv(p); if (p.typ === 'genre') konfetti(20);
    if (p.typ !== 'spar' || !ruta()) lapp(p.typ === 'genre' ? L(['New genre: {0}', 'Ny genre: {0}'], d.namn) : p.typ === 'skadis' ? L(['{0} joins the studio!', '{0} börjar i studion!'], d.namn) : d.namn, p.typ === 'spar' ? p.vad : 'bock', true);
  },
  efterPremiar: (r) => {
    const f = r.f, d = M.dagNr(); if (M.S.idagFilmer?.dag !== d) M.S.idagFilmer = { dag: d, n: 0 }; M.S.idagFilmer.n++; P.h('premiar', { genre: f.genre, stjarnor: r.b }); App.spara(); if (!M.S.sett.vinst) { M.S.sett.vinst = 1; P.h('forsta_vinst'); } if (Guide.kor()) return;
    if (!M.S.sett.fika && M.S.filmNr >= 2) return iKo(fikatips);
    if (r.b >= B.ERBJUD.debutStjarnor && M.farErbjuda('debut') && P.laddad('debut')) iKo(() => { if (!S.erbjudande('debut', 'premiar')) tomKo(); }); else if (M.S.sett.monster && M.farErbjuda('monster') && P.laddad('monster')) iKo(() => { if (!S.erbjudande('monster', 'rysaren')) tomKo(); }); else if (r.b >= 4.5 && !ruta()) P.gladtOgonblick('premiar', M.S.dag.spelade);
  },
  tackKop: () => { App.rita(); App.spara(); },
  byggOm: () => { if (V.skaByggaOm()) { stangAlla(); V.byggOm(() => { ljud('jubel'); konfetti(60); lapp(L(['The studio has a new look!', 'Studion har fått ett nytt utseende!']), 'hall', true); }); setTimeout(() => ljud('bygg'), 500); } },
  rita: () => { V.lagg(); skyltar(true); hud(); },
  guideSlut: (forst) => { if (forst) { lapp(L(['The studio is yours!', 'Studion är din!']), 'hall', true); konfetti(30); } setTimeout(tomKo, 1500); },
});

// ---------- händelser från studion ----------
let nyaF = [];
M.lyssna((n, d) => {
  if (n === 'niva') { V.nyNiva(d.niva - 1, d.niva); holdM += d.mynt; holdS += d.stoft; P.h('niva', { niva: d.niva }); setTimeout(() => stangAlla(), 350); iKo(() => S.nyNiva(d)); }
  if (n === 'funktion') { M.S.sett['n_' + d] = 1; if (!nyaF.length) iKo(() => { const l = nyaF; nyaF = []; S.nyFunktion(l); }); nyaF.push(d); }
  if (n === 'klar') iKo(() => { konfetti(90); lapp(d.havet ? L(['The whole studio by the sea is built!', 'Hela studion vid havet är byggd!']) : L(['The whole film city is built!', 'Hela filmstaden är byggd!']), 'hall', true); });
});
sattHinder(() => Guide.kor());
let holdT = 0; sattVantar(() => { const flyger = V.upptagen() || !!document.querySelector('.flyg') || (!ruta() && Math.abs(M.mynt() - holdM - visM) > Math.max(2, visM * 0.02)); if (!flyger) { holdT = 0; return false; } holdT ||= performance.now(); return performance.now() - holdT < 9000; });   // rutor väntar tills mynten har landat och bygget står klart
// fikabubblan visas en gång, efter den andra filmen
function fikatips() {
  if (M.S.sett.fika || ruta()) return; M.S.sett.fika = 1; const f = V.visaFika(), b = e('button'); b.dataset.id = 'fikabubbla'; b.style.cssText = 'position:absolute;width:60px;height:60px;z-index:3'; b.onclick = () => { if (f.bubbla) fikat(V.fikaLage(f)); b.remove(); }; let lever = true; const folj = () => { if (!lever) return; const p = V.fikaLage(f); b.style.left = p.x - 30 + 'px'; b.style.top = p.y - 26 + 'px'; requestAnimationFrame(folj); }; vu.append(b); folj();
  setTimeout(() => (ruta() ? (M.S.sett.fika = 0, lever = false, b.remove(), tomKo()) : Guide.tipsa({ t: ['The audience is hungry! Tap the bubble to sell a snack. New ones pop up all the time.', 'Publiken är hungrig! Tryck på bubblan och sälj fika. Det kommer nya hela tiden.'], m: '[data-id=fikabubbla]', k: () => !f.bubbla }, () => { lever = false; b.remove(); App.spara(); tomKo(); })), 750);   // hann spelaren öppna en ruta väntar tipset till nästa premiär
}

// ---------- huvudet och flikarna ----------
const hudB = (id, i, text, f, cls = '') => { const b = e('button', 'hk ' + cls, ik(i), e('span', '', text)); b.id = id; b.onclick = () => { ljud('klick'); haptik(); f(); }; return b; };
const malB = e('button'); malB.id = 'mal'; malB.onclick = () => { ljud('klick'); S.studio(); };
$('#hud').append(e('div', 'rad', hudB('hmeny', 'meny', L(['Menu', 'Meny']), () => S.meny()), hudB('hmynt', 'mynt', '0', () => S.studio(), 'pk'), hudB('hstoft', 'stoft', '0', () => S.butik('stoft'), 'pk'), hudB('hbutik', 'butik', L(['Shop', 'Butik']), () => S.butik('hud'))), malB);
$('#hstoft').style.flex = '0 1 92px';
const FLIK = [['studio', 'bok', ['Studio', 'Studio'], () => S.studio()], ['stjarnor', 'folk', ['Stars', 'Stjärnor'], () => S.stjarnorna()], ['film', 'film', ['Film', 'Film'], () => filmFlik()],
  ['affischer', 'affisch', ['Posters', 'Affischer'], () => (M.oppen('affischer') ? S.affischer() : lapp(L(['The poster wall opens after {0} purchases', 'Affischväggen öppnas efter {0} köp'], B.FUNKTIONER.affischer - M.S.antal), 'las'))], ['idag', 'idag', ['Today', 'Idag'], () => S.idag()]];
for (const [id, i, n, f] of FLIK) { const b = e('button', '', ik(i), e('span', '', L(n))); b.dataset.flik = id; b.onclick = () => { ljud('klick'); haptik(); f(); }; $('#nav').append(b); }
// hallen med en film som passar: helst på platsen där man står
const hittaHall = (q) => { const l = M.S.hallar.map((f, i) => (f && q(f, i) ? i : -1)).filter((i) => i >= 0); return l.find((i) => V.L.hallar[i] != null) ?? l[0] ?? -1; };
function filmFlik() {
  const k = hittaHall((f, i) => M.arKlar(i)); if (k >= 0) { App.tillHall(k); return F.premiar(k); }
  const t = hittaHall((f) => f.tag.length < 3); if (t >= 0) { App.tillHall(t); return F.tagningar(t); } F.valjFilm();
}
// ---------- genvägarna till havet (eller dalen), bakgården och bion (byter till «Hallen» när man redan är där) ----------
const gen = e('div'); gen.id = 'gen'; document.body.append(gen); const havB = e('button', 'hk'); havB.dataset.id = 'genhav'; havB.onclick = () => { haptik(); App.byt(V.vidHavet() ? 'dal' : 'hav'); }; gen.append(havB); const genB = ['stunt', 'biograf'].map((i, k) => { const b = e('button', 'hk', ik(i), e('span', '', '')); b.dataset.id = k ? 'genbio' : 'gengard'; b.onclick = () => { ljud('klick'); haptik(); if (b.dataset.dar) App.tillHall(); else V.akTill(k ? V.L.bio : Math.max(V.L.brygga ?? 76, V.L.angsslut - 330)); }; gen.append(b); return b; }); let genSig = '';
function genvagar() {
  gen.style.display = M.S.guideKlar && !Guide.kor() ? '' : 'none'; const y = V.vyMitt(), dar = [y < V.L.byggnad + 40, y > V.L.bio - 20], n = V.bubblor2(), hv = V.vidHavet(), kl = M.S.hallar.filter((f, i) => f && V.L.hallar[i] == null && M.arKlar(i)).length, s = [dar, n, V.L.back.length, hv, kl, M.havet()].join(); if (s === genSig) return; genSig = s;
  havB.style.display = M.havet() ? '' : 'none'; havB.replaceChildren(ik(hv ? 'hall' : 'hav'), e('span', '', hv ? L(['Valley', 'Dalen']) : L(['Beach', 'Havet']))); if (kl) havB.append(e('i', 'antal', kl));
  genB.forEach((b, k) => { b.dataset.dar = dar[k] ? 1 : ''; b.firstChild.replaceWith(ik(dar[k] ? 'hall' : k ? 'biograf' : 'stunt')); b.lastChild.textContent = dar[k] ? L(['Stage', 'Hallen']) : k ? L(['Cinema', 'Bion']) : hv ? L(['Pier', 'Bryggan']) : L(['Yard', 'Gården']); b.style.display = !k && !V.L.back.length ? 'none' : ''; b.querySelector('i')?.remove(); if (k && n && !dar[k]) b.append(e('i', 'antal', n)); });
}
let sigMal = '';
function hud() {
  genvagar();
  const m = Math.max(0, M.mynt() - holdM); visM += (m - visM) * 0.35; if (Math.abs(m - visM) < 1) visM = m;
  const a = tal(visM + 0.01), s = tal(Math.max(0, M.S.stoft - holdS)), q = $('#hmynt span'), w = $('#hstoft span'); if (q.textContent !== a) q.textContent = a; if (w.textContent !== s) w.textContent = s;
  const g = M.mal(), sg = g.typ + g.nu + g.niva; if (sg !== sigMal) { sigMal = sg; malB.replaceChildren(...App.malrad().childNodes); }
  const best = M.bestallning(), prick = (f, v) => $(`#nav [data-flik=${f}]`).classList.toggle('prick', v), klar = M.S.guideKlar;
  prick('studio', klar && M.attKopa().some((b) => b.pris <= M.S.mynt)); prick('idag', klar && (M.gavaKlar() || M.galaKlar() || M.festivalKlar() || M.stuntKvar() > 0 || !!(best && !best.klar) || (M.oppen('tema') && M.S.sett.temaV !== M.veckoNr())));
  prick('film', klar && (M.S.hallar.some((f, i) => f && (M.arKlar(i) || f.tag.length < 3)) || M.kanStarta() === 'ok')); $('#nav [data-flik=affischer]').classList.toggle('last', !M.oppen('affischer'));
}

// ---------- skyltarna i hallarna ----------
const vu = $('#vu'); let paneler = [];
function skyltar(tvinga) {
  if (tvinga) {
    vu.replaceChildren(); paneler = M.S.hallar.map((f, i) => { const d = e('div', 'hp'); if (V.L.hallar[i] == null) return { d, sig: '', borta: true }; d.style.top = V.L.hallar[i] + 'px'; d.dataset.hall = i; if (V.byggs()?.typ === 'hall' && V.byggs().vad === i) d.style.visibility = 'hidden'; vu.append(d); return { d, sig: '' }; });
    if (V.L.tomt != null) { const n = M.S.hallar.length + 1, b = M.BOK.find((x) => x.id === 'hall:' + n), t = e('div', 'vskylt', L(['Stage {0}: in the studio book at level {1}', 'Hall {0}: i studioboken på nivå {1}'], n, b.niva)); t.style.top = V.L.tomt + 60 + 'px'; vu.append(t); }
  }
  paneler.forEach((p, i) => {
    const f = M.S.hallar[i], klar = f && M.arKlar(i), hk = f && !klar ? M.hoppKostar(i) : null, st = f ? '' : M.kanStarta(), sig = f ? [f.nr, klar, f.tag.length, hk].join() : 'tom' + st;
    if (sig !== p.sig) { p.sig = sig; p.tid = p.led = null; if (!p.borta) bygg(p, i, f, klar, hk, st); if (klar && !tvinga) { ljud('fanfar'); if (!p.borta) V.gnistor(208, V.L.hallar[i] + 60, 20); } }
    if (p.led) { const l = M.S.hallar.map((x, k) => (x && !M.arKlar(k) ? M.kvar(k) : 1e9)), m = Math.min(...l), s = L(['Free in {0}', 'Ledigt om {0}'], tid(m < 1e9 ? m : 0)); if (p.led.textContent !== s) p.led.textContent = s; }
    if (p.tid) { p.tid.textContent = tid(M.kvar(i)); p.st.style.width = 100 - M.kvar(i) / ((f.klar - f.start) / 1000) * 100 + '%'; }
  });
}
function bygg(p, i, f, klar, hk, st) {
  const ned = e('div', 'ned');
  if (!f) { ned.append(st === 'team' ? kn(L(['The crew is busy', 'Teamet är upptaget']), 'gra', () => S.teamUpptaget('team'), { ikon: 'klocka', id: 'upptaget', barn: (p.led = e('span', 'nr')) }) : kn(L(['New film', 'Ny film']), 'gron', () => F.valjFilm({ hall: i }), { ikon: 'film', id: 'nyfilm', cls: 'stor' })); p.d.replaceChildren(ned); return; }
  if (klar) ned.append(kn(L(['Premiere!', 'Premiär!']), 'rod', () => F.premiar(i), { ikon: 'biograf', id: 'premiar', cls: 'stor puls' }));
  else {
    if (f.tag.length < 3) ned.append(kn(L(['Action!', 'Tagning!']) + ` ${f.tag.length}/3`, 'gul', () => F.tagningar(i), { ikon: 'kamera', id: 'tagning', cls: 'puls' }));
    if (hk !== null) ned.append(kn('', 'teal', () => hoppa(i), { id: 'hopp', ikon: 'hopp', ljud: 'hopp', barn: e('span', 'pris', L(['Skip', 'Spola fram']), hk ? [' ', ik('stoft'), e('span', 'nr', hk)] : null) }));
  }
  const kids = [e('div', 'titel', F.titel(f)), ned];
  if (!klar) { p.st = e('i'); p.tid = e('span', 'nr'); p.tid.style.cssText = 'background:#3a2a30;color:#fff8ec;padding:1px 6px;font-size:15px'; kids.push(e('div', 'tid radk', e('div', 'stapel', p.st), p.tid)); }
  p.d.replaceChildren(...kids);
}
function hoppa(i) { const r = M.hoppa(i); if (!r.ok) { if (r.fel === 'stoft') App.brist('stoft', r.saknas, 'hopp'); return; } ljud('hopp'); V.gnistor(208, V.L.hallar[i] + 80, 26); skyltar(); App.spara(); }

// ---------- fingret: dra för att bläddra, tryck på saker ----------
const duk = $('#spel'); let dr = null, fart = 0;
duk.addEventListener('pointerdown', (ev) => { dr = { y: ev.clientY, y0: ev.clientY, t: ev.timeStamp, flytt: false }; fart = 0; duk.setPointerCapture?.(ev.pointerId); });
duk.addEventListener('pointermove', (ev) => { if (!dr) return; const d = dr.y - ev.clientY; if (Math.abs(ev.clientY - dr.y0) > 8) dr.flytt = true; if (dr.flytt) { V.skrolla(d); fart = d / Math.max(1, ev.timeStamp - dr.t) * 1000; } dr.y = ev.clientY; dr.t = ev.timeStamp; });
const slappt = (ev) => { if (!dr) return; if (!dr.flytt && ev.type === 'pointerup') tryck(ev.clientX, ev.clientY); else if (ev.timeStamp - dr.t > 80) fart = 0; dr = null; };
duk.addEventListener('pointerup', slappt); duk.addEventListener('pointercancel', slappt); duk.addEventListener('wheel', (ev) => V.skrolla(ev.deltaY), { passive: true });
function fikat(t) { V.fikat(t.f); const n = M.fika(), [a, b] = V.vyTill(t.x, t.y); App.hall(n, 0); App.slapp(n, 0, a, b); ljud('biljett'); haptik(); }
function tryck(x, y) {
  if (Guide.kor()) return; const t = V.traff(x, y); if (!t) return;
  if (t.typ === 'fika') return fikat(t);
  if (t.typ === 'hund') { V.skall(); ljud('skall'); V.gnistor(t.x, t.y, 8); haptik(); return; }
  if (t.typ === 'hall') {
    const f = M.S.hallar[t.i]; if (!f) (M.kanStarta() === 'ok' ? F.valjFilm({ hall: t.i }) : S.teamUpptaget('team')); else if (M.arKlar(t.i)) F.premiar(t.i); else if (f.tag.length < 3) F.tagningar(t.i); else { V.skall(t.i); ljud('skall'); }
    return;
  }
  ljud('klick'); if (t.typ === 'rum') S.studio('bok', t.k); else if (t.typ === 'bio') S.studio('bok', 'biograf'); else S.studio();
}
addEventListener('pointerdown', () => { ljudStart(); if (!ruta()) musik('studio'); }, { capture: true });

// ---------- slingan ----------
let sist = performance.now(), hudT = 0, sparT = 0, sida = '';
function slinga(nu) {
  const dt = Math.min(0.25, Math.max(0, (nu - sist) / 1000)); sist = nu; M.steg(dt); if (!dr && Math.abs(fart) > 12) { V.skrolla(fart * dt); fart *= Math.exp(-dt * 4); }
  V.steg(Math.min(dt, 0.05)); V.rita(); const s = `translate(${V.ox()}px,${-V.oy()}px)`; if (s !== sida) { sida = s; vu.style.transform = s; }
  hudT += dt; if (hudT > 0.08) { hudT = 0; hud(); skyltar(); } sparT += dt; if (sparT > 5) { sparT = 0; if (M.S.guideKlar) App.spara(); else M.spara(); } requestAnimationFrame(slinga);
}
const matt = () => V.storlek($('#hud').offsetHeight + 4, $('#nav').offsetHeight + 4); addEventListener('resize', matt);

// ---------- start, bortavaro och telefonen ----------
function tillbaka() {
  const sek = (Date.now() - M.S.borta) / 1000, klara = M.S.hallar.filter((f, i) => f && M.arKlar(i) && f.klar > M.S.borta).length, n = M.borta();
  if (sek > 1800 || !M.S.pass) M.nyttPass(); if (n > 0) { App.hall(n, 0); iKo(() => S.borta(n, klara)); }
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (M.S.guideKlar) M.S.borta = Date.now(); M.spara(); } else { sist = performance.now(); tillbaka(); App.rita(); } });
P.startaStats(fanns); tillbaka(); V.start(duk); App.rita(); matt(); V.akTill(V.L.hallar[0], true); visM = Math.max(0, M.mynt() - holdM);
P.kopKopplingar({
  ge: (k) => { const s0 = M.S.stoft, ok = M.geKop(k); if (ok) { App.spara(); const d = M.S.stoft - s0; if (d) { App.hall(0, d); setTimeout(() => App.slapp(0, d, innerWidth / 2, innerHeight / 2), 400); } } return ok; },
  harTx: (t) => M.S.tx.includes(t), sparaTx: (t) => { M.S.tx.push(t); M.S.tx = M.S.tx.slice(-60); M.spara(); }, agt: (k) => !!M.S.agt[k],
});
P.startaButik((k) => { if (ruta()?.id === 'butik') ruta().rita?.(); if (k) App.rita(); });
P.startaNotiser({
  lage: () => {
    const l = M.S.hallar.filter((f) => f && f.klar > Date.now()).sort((a, b) => b.klar - a.klar)[0], gd = M.S.gala.nasta - M.dagNr();
    return { filmKlar: l?.klar, titel: l && F.titel(l), best: M.oppen('bestallning'), galaKlar: M.oppen('gala') && M.S.gala.film && gd > 0 ? new Date().setHours(18, 0, 0, 0) + gd * P.DAG : null };
  },
  serverInfo: () => ({ namn: M.S.namn, stjarnor: M.niva(), svit: M.S.dag.spelade, idag: M.S.idagFilmer?.dag === M.dagNr() ? M.S.idagFilmer.n : 0 }), oppnad: () => App.tillKlar(),
});
// den som redan hade spelat förbi en ny sak när den kom får veta det en gång
const nyss = ['tema', 'blandning', 'havet'].filter((f) => M.oppen(f) && !M.S.sett['n_' + f]); if (fanns && M.S.guideKlar && nyss.length) setTimeout(() => iKo(() => S.nyFunktion(nyss)), 1500); for (const f of nyss) M.S.sett['n_' + f] = 1;
P.startaUppdatering(); P.flerSpel(); if (!M.S.guideKlar) Guide.starta();
requestAnimationFrame(slinga); window.__dl = { M, V, App, S, F, P }; document.body.dataset.klar = '1';
