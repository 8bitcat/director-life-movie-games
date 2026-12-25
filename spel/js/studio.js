// Studion som modell: inga bilder, inget ljud, inget DOM. Går att köra i Node.
// Tiden tas från Date.now() och slumpen från Math.random(), så att balansagenten kan byta ut dem.
import * as B from './balans.js';
import { GENRER, GENREORDNING, DALGENRER, SKADIS, SKADISORDNING, TEMAN, TEMAAR } from './data.js';

const NYCKEL = 'directorlife.spel', DAG = 864e5;
export let S = null;
let lyssnare = () => {};
export const lyssna = (f) => { lyssnare = f; };
const sag = (n, d) => lyssnare(n, d);
export const dagNr = (t = Date.now()) => { const d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAG); };

// ---------- studioboken ----------
export const BOK = (() => {
  const l = [], ledig = {}; B.SKADIS_PLATSER.forEach((i, k) => { ledig[i] = 'skadis:' + SKADISORDNING[k + 2]; });
  let s = 0, h = 0; const nivaer = {};
  for (let i = 0; i < B.ANTAL_KOP; i++) {
    let id = B.FASTA[i] || ledig[i]; if (!id) { const k = i < B.DAL_KOP ? B.SPAR[s++ % B.SPAR.length] : B.HAVSPAR[h++ % B.HAVSPAR.length]; nivaer[k] = (nivaer[k] || 0) + 1; id = `spar:${k}:${nivaer[k]}`; }
    const [typ, vad, n] = id.split(':'); l.push({ i, id, typ, vad, n: +n || 0, lyft: B.LYFT[typ], niva: 1 + Math.floor(i / B.PER_NIVA) });
  }
  let takt = B.TAKT0; for (const p of l) { p.pris = B.runda(takt * 60 * B.minuter(p.i)); takt *= p.lyft; }
  return l;
})();
export const SPARMAX = Object.fromEntries([...B.SPAR, ...B.HAVSPAR].map((k) => [k, BOK.filter((p) => p.typ === 'spar' && p.vad === k).length]));

export function nySparfil() {
  return { v: 1, start: Date.now(), mynt: 0, stoft: B.STOFT.start, kopta: {}, antal: 0, takt: B.TAKT0, hallar: [null], filmNr: 0, filmer: {}, affischer: {}, affStj: {}, sist: null, spelade: {}, skadisFilmer: {}, drom: {},
    premiar: [], stil: {}, valdStil: {}, agt: {}, tx: [], gratisHopp: true, borta: Date.now(), pass: 0, dag: { nr: 0, spelade: 0, kort: 0 }, gavaDag: 0, best: null, stunt: { dag: 0, n: 0 }, gala: { nasta: 0, film: null, vunna: 0 }, festival: { nasta: 0, filmer: [], n: 0 },
    tema: null, ramar: {}, valdRam: '', bland: {}, erbj: { visat: {}, passet: 0 }, sett: {}, guide: 0, guideKlar: false, basta: 0, tagningar: 0, grona: 0, vangast: null, namn: '' };
}
export function ladda(lagring = globalThis.localStorage) { let d = null; try { d = JSON.parse(lagring?.getItem(NYCKEL) || 'null'); } catch { d = null; } S = Object.assign(nySparfil(), d && d.v === 1 ? d : {}); raknaTakt(); return !!d; }
export function spara(lagring = globalThis.localStorage) { try { lagring?.setItem(NYCKEL, JSON.stringify(S)); } catch { /* fullt */ } }
export function nollstall(fil = null) { S = fil || nySparfil(); raknaTakt(); }
function raknaTakt() { S.takt = BOK.reduce((t, p) => (S.kopta[p.id] ? t * p.lyft : t), B.TAKT0); S.antal = Object.keys(S.kopta).length; }

export const niva = () => B.nivaAv(S.antal);
export const oppen = (f) => S.antal >= B.FUNKTIONER[f];
export const har = (id) => !!S.kopta[id];
export const genrer = () => GENREORDNING.filter((g) => g === 'komedi' || har('genre:' + g));
export const skadisar = () => [...SKADISORDNING.slice(0, 2), ...SKADISORDNING.slice(2).filter((k) => har('skadis:' + k)), ...(S.agt.debut ? ['dotty'] : [])];
export const langder = () => B.LANGDER.filter((l) => l.niva <= niva());
export const sparNiva = (k) => { let n = 0; while (har(`spar:${k}:${n + 1}`)) n++; return n; };
export const havet = () => har('hall:5');   // studion vid havet är öppnad
export const team = () => 1 + [2, 3, 4, 5].filter((n) => har('team:' + n)).length + (S.agt.team || S.agt.filmstad ? 1 : 0);
export const minutPengar = (m) => Math.max(1, B.runda(S.takt * 60 * m));
const ge = (n, kalla) => { n = Math.round(n); S.mynt += n; sag('mynt', { n, kalla }); return n; };
const geStoft = (n, kalla) => { if (n) { S.stoft += n; sag('stoft', { n, kalla }); } return n; };

// ---------- köp ur boken: alla sidor i den nivå man står på är öppna ----------
export const sidan = () => BOK.filter((p) => p.niva === niva() && (p.typ !== 'spar' || p.n === 1 || har(`spar:${p.vad}:${p.n - 1}`) || !har(p.id)));
export const attKopa = () => BOK.filter((p) => p.niva <= niva() && !har(p.id) && (p.typ !== 'spar' || p.n === 1 || har(`spar:${p.vad}:${p.n - 1}`)));
export function kopBok(id) {
  const p = attKopa().find((x) => x.id === id); if (!p) return { ok: false, fel: 'last' }; if (S.mynt < p.pris) return { ok: false, fel: 'mynt', saknas: p.pris - S.mynt };
  const n0 = niva(), oppnaFore = Object.keys(B.FUNKTIONER).filter(oppen); S.mynt -= p.pris; S.kopta[p.id] = 1; S.antal++; S.takt *= p.lyft; if (p.typ === 'hall') S.hallar.push(null);
  sag('kopt', p); for (const f of Object.keys(B.FUNKTIONER)) if (oppen(f) && !oppnaFore.includes(f)) sag('funktion', f);
  if (niva() > n0) { const m = ge(minutPengar(B.NIVA_MIN), 'niva'), st = geStoft(B.STOFT.niva, 'niva'); sag('niva', { niva: niva(), mynt: m, stoft: st }); }
  if (S.antal === B.DAL_KOP || S.antal === B.ANTAL_KOP) sag('klar', { havet: S.antal === B.ANTAL_KOP });
  return { ok: true, p };
}
export const affischTotal = () => (S.antal >= B.DAL_KOP ? 90 : 60);
export const mal = () => { const n = niva(), i = S.antal - (n - 1) * B.PER_NIVA; return S.antal >= B.ANTAL_KOP ? { typ: 'affischer', nu: Object.keys(S.affischer).length, av: affischTotal() } : { typ: 'niva', niva: n + 1, nu: i, av: B.PER_NIVA }; };

// ---------- filmerna ----------
export const manusId = (g, i) => g + ':' + i;
export function passar(genre, kuliss, stjarna) {
  const k = kuliss === genre ? 2 : GENRER[genre].nara.includes(kuliss) || GENRER[kuliss].nara.includes(genre) ? 1 : 0, a = SKADIS[stjarna], s = a.ratt === genre || (oppen('drom') && a.drom === genre) ? 2 : a.nara === genre ? 1 : 0;
  return { k, s, p: har('pryl:' + GENRER[genre].pryl) };
}
export function betyg(f) {
  const q = passar(f.genre, f.kuliss, f.stjarna), T = B.BETYG;
  return Math.min(5, T.bas + [0, T.kulissNara, T.kulissRatt][q.k] + [0, T.stjarnaNara, T.stjarnaRatt][q.s] + f.tag.filter((t) => t === 2).length * T.tagning + (q.p ? T.pryl : 0));
}
export const upptagna = () => S.hallar.filter((f) => f && Date.now() < f.klar).length;
export const ledigHall = () => (upptagna() < team() ? S.hallar.findIndex((f) => !f) : -1);
export const kanStarta = () => (S.hallar.every((f) => f) ? 'hall' : upptagna() >= team() ? 'team' : 'ok');
export function startaFilm({ genre, manus = 0, kuliss, stjarna, langd, gast = false, uppf = false, hall = -1 }) {
  const i = ledigHall() >= 0 && hall >= 0 && S.hallar[hall] === null ? hall : ledigHall(), l = B.LANGDER.find((x) => x.id === langd); if (i < 0) return { ok: false, fel: kanStarta() };
  if (!langder().includes(l) || !genrer().includes(genre) || !genrer().includes(kuliss) || !skadisar().includes(stjarna)) return { ok: false, fel: 'last' };
  if (S.hallar.some((f) => f && f.stjarna === stjarna)) return { ok: false, fel: 'stjarna' };
  if (gast) { if (!oppen('gast') || S.stoft < B.GAST.pris) return { ok: false, fel: 'stoft' }; S.stoft -= B.GAST.pris; }
  const id = manusId(genre, manus); if (uppf && !(oppen('uppfoljare') && (S.affischer[id] || 0) >= 4)) uppf = false;
  const f = { nr: ++S.filmNr, genre, manus, kuliss, stjarna, langd, gast, uppf, tag: [], trailer: null, start: Date.now(), klar: Date.now() + l.sek * 1000, van: S.vangast && S.vangast.dag === dagNr() && !S.vangast.anv ? (S.vangast.anv = 1) : 0 };
  S.hallar[i] = f; sag('film', { i, f }); return { ok: true, i, f };
}
export const gronBredd = () => Math.max(B.GRON.minst, B.GRON.start - S.tagningar * 0.002);
export function tagning(i, gron) { const f = S.hallar[i]; if (!f || f.tag.length >= B.TAGNINGAR) return null; f.tag.push(gron ? 2 : 1); S.tagningar++; if (gron) S.grona++; sag('tagning', { i, gron, n: f.tag.length }); return f; }
export const kvar = (i) => { const f = S.hallar[i]; return f ? Math.max(0, (f.klar - Date.now()) / 1000) : 0; };
export const arKlar = (i) => !!S.hallar[i] && Date.now() >= S.hallar[i].klar;
// kortfilmen går bara att hoppa över i guiden, annars vore den en gratis pengamaskin
export const hoppKostar = (i) => (S.hallar[i]?.langd === 'kort' ? (S.guideKlar ? null : 0) : S.gratisHopp ? 0 : B.hoppPris(kvar(i)));
export function hoppa(i) {
  const f = S.hallar[i]; if (!f || arKlar(i)) return { ok: false }; const p = hoppKostar(i); if (p === null) return { ok: false, fel: 'kort' }; if (S.stoft < p) return { ok: false, fel: 'stoft', saknas: p - S.stoft };
  if (p === 0 && f.langd !== 'kort') S.gratisHopp = false; S.stoft -= p; f.klar = Date.now(); sag('hopp', { i, p }); return { ok: true, p };
}
export function filmPengar(f) { const l = B.LANGDER.find((x) => x.id === f.langd); return minutPengar(l.ut * B.stjarnFaktor(betyg(f)) * (f.trailer ? (f.trailer === 2 ? B.TRAILER.ratt : B.TRAILER.annan) : 1) * (f.uppf ? B.UPPFOLJARE : 1) * (f.gast ? B.GAST.faktor : 1) * (f.van ? B.VANGAST : 1)); }
// den ena trailerscenen har saken ur filmens manus, den andra en främmande sak
export const rattScen = (f) => (frö(f.nr * 37 + 5) < 0.5 ? 0 : 1);
export function premiar(i, trailer = null) {
  if (!arKlar(i)) return null; const f = S.hallar[i]; if (oppen('trailer') && trailer != null) f.trailer = trailer === rattScen(f) ? 2 : 1;
  const b = betyg(f), id = manusId(f.genre, f.manus), r = { f, b, passar: passar(f.genre, f.kuliss, f.stjarna), stoft: 0 }; S.hallar[i] = null; r.mynt = ge(filmPengar(f), 'film');
  S.filmer[f.genre] = (S.filmer[f.genre] || 0) + 1; S.basta = Math.max(S.basta, b); S.skadisFilmer[f.stjarna] = (S.skadisFilmer[f.stjarna] || 0) + 1;
  const bl = f.genre + '/' + f.kuliss + '/' + f.stjarna; r.nyBlandning = !S.spelade[bl]; r.nyKuliss = DALGENRER.includes(f.genre) && DALGENRER.includes(f.kuliss) && !blandningar(f.genre).includes(f.kuliss); S.spelade[bl] = 1;
  if (b >= 3 && !S.affischer[id]) { r.affisch = id; r.stoft += geStoft(B.STOFT.affisch, 'affisch'); } if (b >= 3 && b >= (S.affischer[id] || 0)) { S.affischer[id] = b; S.affStj[id] = f.stjarna; } S.sist = { genre: f.genre, kuliss: f.kuliss, stjarna: f.stjarna, manus: f.manus, b };
  if (oppen('drom') && SKADIS[f.stjarna].drom === f.genre && !S.drom[f.stjarna]) { S.drom[f.stjarna] = 1; r.drom = true; r.stoft += geStoft(B.STOFT.drom, 'drom'); }
  const q = bestallning(); if (q && !q.klar && q.genre === f.genre && q.kuliss === f.kuliss && (!q.stjarna || q.stjarna === f.stjarna)) { q.klar = 1; r.best = { mynt: ge(minutPengar(B.BESTALLNING_MIN), 'bestallning') }; r.stoft += geStoft(B.STOFT.bestallning, 'bestallning'); }
  const v = tema(), o = v?.best.find((x) => !x.klar && x.genre === f.genre && x.kuliss === f.kuliss);
  if (o) { o.klar = 1; r.tema = { mynt: ge(minutPengar(B.TEMA_MIN), 'tema') }; r.stoft += geStoft(B.STOFT.tema, 'tema'); if (v.best.every((x) => x.klar)) { r.tema.ram = v.id; r.tema.nyRam = !S.ramar[v.id]; S.ramar[v.id] = (S.ramar[v.id] || 0) + 1; if (r.tema.nyRam) S.valdRam = v.id; r.stoft += geStoft(B.STOFT.temaklar, 'tema'); } }
  if (oppen('blandning') && DALGENRER.includes(f.genre)) { const n = blandningar(f.genre).length; for (const g of [4, 8, 12]) if (n >= g && (S.bland[f.genre] || 0) < g) { S.bland[f.genre] = g; r.bland = { antal: n, n: g, mynt: (r.bland?.mynt || 0) + ge(minutPengar(B.BLANDNING_MIN), 'blandning') }; r.stoft += geStoft(B.STOFT.blandning[g], 'blandning'); } }
  if (oppen('gala') && (!S.gala.film || b > S.gala.film.b)) S.gala.film = { b, genre: f.genre, manus: f.manus, stjarna: f.stjarna };
  if (oppen('festival')) { S.festival.filmer.push({ b, genre: f.genre, manus: f.manus }); S.festival.filmer.sort((x, y) => y.b - x.b); const sedda = new Set(); S.festival.filmer = S.festival.filmer.filter((x) => !sedda.has(x.genre) && sedda.add(x.genre)).slice(0, 3); }
  sag('premiar', r); return r;
}

// ---------- dagens beställning, gåvan, stuntbanan, galan och festivalen ----------
const frö = (n) => { let t = Math.imul(n ^ 0x9e3779b9, 1597334677); t ^= t >>> 15; t = Math.imul(t, 2246822519); return ((t ^ (t >>> 13)) >>> 0) / 4294967296; };
export function bestallning() {
  if (!oppen('bestallning')) return null; const d = dagNr(); if (S.best?.dag === d) return S.best;
  const g = genrer(), a = g[Math.floor(frö(d) * g.length)], k = g[Math.floor(frö(d + 7777) * g.length)]; S.best = { dag: d, genre: a, kuliss: k, klar: 0 }; return S.best;
}
// blandningsboken: vilka kulisser en genre har spelats in i
export const blandningar = (g) => DALGENRER.filter((k) => Object.keys(S.spelade).some((x) => x.startsWith(g + '/' + k + '/')));
// Veckans filmtema: måndag till söndag, samma tema samma vecka nästa år. Genrer som inte är öppna byts mot öppna när veckan börjar.
export const veckoNr = (d = dagNr()) => Math.floor((d + 3) / 7);
export const temaId = (v = veckoNr()) => { const m = new Date((v * 7 - 3) * DAG), a = Date.UTC(m.getUTCFullYear(), 0, 1); return TEMAAR[Math.min(51, Math.floor((m - a) / DAG / 7))]; };
export const temaDagarKvar = () => (veckoNr() + 1) * 7 - 3 - dagNr();
export function tema() {
  if (!oppen('tema')) return null; const v = veckoNr(); if (S.tema?.v === v) return S.tema; const id = temaId(v), g = genrer(), best = [];
  TEMAN[id].best.forEach(([a, b], i) => { let n = 0; const byt = (x, q) => (g.includes(x) ? x : g[Math.floor(frö(v * 31 + i * 7 + q + n * 101) * g.length)]); let ge2 = byt(a, 1), ku = byt(b, 2); while (best.some((x) => x.genre === ge2 && x.kuliss === ku) && n++ < 40) { ge2 = byt('', 1); ku = byt('', 2); } best.push({ genre: ge2, kuliss: ku, klar: 0 }); });
  S.tema = { v, id, best }; return S.tema;
}
export const gavaKlar = () => S.gavaDag !== dagNr();
export function taGava() { if (!gavaKlar()) return null; S.gavaDag = dagNr(); const k = S.dag.kort % 7; S.dag.kort++; const r = { kort: k, mynt: ge(minutPengar(B.GAVA_MIN[k]), 'gava'), stoft: geStoft(B.STOFT.gava[k], 'gava') }; sag('gava', r); return r; }
export const stuntKvar = () => (!oppen('stunt') ? 0 : B.STUNT_PER_DAG - (S.stunt.dag === dagNr() ? S.stunt.n : 0));
export function stunt(poang) { if (stuntKvar() <= 0) return null; if (S.stunt.dag !== dagNr()) S.stunt = { dag: dagNr(), n: 0 }; S.stunt.n++; const m = poang > 0 ? ge(minutPengar(B.STUNT_MIN[Math.min(3, poang) - 1]), 'stunt') : 0; sag('stunt', { poang, mynt: m }); return { mynt: m }; }
// Galan kommer sju dagar efter den förra och väntar tills spelaren öppnar den
export const galaKlar = () => oppen('gala') && !!S.gala.film && (S.gala.nasta === 0 || dagNr() >= S.gala.nasta);
export function gala() { if (!galaKlar()) return null; const f = S.gala.film, st = Math.max(1, Math.floor(f.b)), r = { f, stjarnor: st, mynt: ge(minutPengar(B.GALA_MIN), 'gala'), stoft: geStoft(st * B.STOFT.galaStjarna, 'gala') }; S.gala = { nasta: dagNr() + 7, film: null, vunna: S.gala.vunna + 1 }; sag('gala', r); return r; }
export const festivalKlar = () => oppen('festival') && S.festival.filmer.length === 3 && dagNr() >= S.festival.nasta;
export function festival() { if (!festivalKlar()) return null; const l = S.festival.filmer, sum = l.reduce((a, f) => a + f.b, 0), pris = sum >= 13 ? 1 : sum >= 10 ? 2 : 3, r = { l, sum, pris, mynt: ge(minutPengar(B.FESTIVAL_MIN / pris), 'festival'), stoft: geStoft(Math.round(B.STOFT.festival / pris), 'festival') }; S.festival = { nasta: dagNr() + 14, filmer: [], n: S.festival.n + 1 }; sag('festival', r); return r; }
export function kopStil(id) { const p = B.STILAR[id]; if (!p || S.stil[id]) return { ok: false }; if (S.stoft < p) return { ok: false, fel: 'stoft', saknas: p - S.stoft }; S.stoft -= p; S.stil[id] = 1; sag('stil', id); return { ok: true, p }; }

export function fika() { const n = ge(Math.max(1, S.takt * B.FIKA.sek), 'fika'); sag('fika', n); return n; }

// ---------- tiden ----------
export function steg(dt) { S.mynt += S.takt * dt; }
export function borta() { const sek = Math.max(0, (Date.now() - S.borta) / 1000); S.borta = Date.now(); if (sek < 120 || !S.guideKlar) return 0; const n = Math.round(Math.min(sek, B.BORTA.maxSek) * S.takt * B.BORTA.andel); if (n > 0) ge(n, 'borta'); return n; }
export function nyttPass() { S.pass++; const d = dagNr(); if (S.dag.nr !== d) { S.dag.nr = d; S.dag.spelade++; } }
export const mynt = () => Math.floor(S.mynt);

// ---------- köpen i App Store: vad som levereras ----------
const FLERGANG = ['stoft', 'stoftstor'];   // går att köpa hur många gånger som helst
export function geKop(k) {
  const K = B.KOP[k]; if (!K) return false; if (!FLERGANG.includes(k)) { if (S.agt[k]) return false; S.agt[k] = 1; }
  if (K.stoft) geStoft(K.stoft + (k === 'filmstad' && S.agt.team ? K.teamErsattning : 0), 'kop'); if (k === 'monster' || k === 'filmstad') { S.stil.monster = 1; S.agt.monster = 1; } sag('kopSpel', k); return true;
}
// Högst ett erbjudande per pass, oavsett sort
export function farErbjuda(k) {
  if (!S.guideKlar || S.pass < 2 || S.erbj.passet === S.pass) return false;
  if (k === 'debut') return S.pass >= B.ERBJUD.debutPass && !S.agt.debut && !S.erbj.visat.debut;
  if (k === 'team') return !S.agt.team && !S.agt.filmstad; if (k === 'monster') return !S.agt.monster && !S.erbj.visat.monster; return k === 'stoft';
}
export function erbjudet(k) { S.erbj.passet = S.pass; S.erbj.visat[k] = (S.erbj.visat[k] || 0) + 1; }
