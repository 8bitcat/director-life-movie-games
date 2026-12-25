// Allt som rör telefonen: köp i App Store, notiser (lokala + push från vår server), betygsfrågan, «Fler spel»,
// delning, statistiken och självuppdateringen. På webben gör det mesta ingenting (köpen svarar 'web').
//   ?testkop=1   låtsas köpa (proven)      ?testnotis=1   låtsas att notiser finns (proven)
import { L, LANG } from './i18n.js';
import { VERSION, WEB, APP_STORE_ID, BUNDLE, STATS_APP } from './config.js';
import { vanner } from './vanner.js';
export { vanner };

const Q = (() => { try { return new URLSearchParams(location.search); } catch { return new URLSearchParams(); } })();
const native = () => { try { return !!window.Capacitor?.isNativePlatform?.(); } catch { return false; } };
const plug = (n) => { try { return native() ? window.Capacitor.Plugins?.[n] || null : null; } catch { return null; } };
const st8 = () => window.stats8 || null;
export const DAG = 864e5;

// ---------- statistik ----------
export function startaStats(befintlig){ try { st8()?.start(STATS_APP, { version: VERSION, befintlig }); } catch { /* ok */ } }
export const h = (n, f) => { try { st8()?.h(n, f); } catch { /* ok */ } };

// ---------- köpen (StoreKit 2 via @capgo/native-purchases) ----------
// Produkterna skapas i App Store Connect med asc/asc-iap.mjs (id io.eightbitcat.directorlifemoviegames.<nyckel>).
// once = engångsköp (går att återställa), annars förbrukningsköp. usd = reservpris innan App Store svarat.
export const PRODUKTER = {
  debut: { usd: '$0.99', kr: 12, once: true, namn: ['Debut Pack', 'Debutpaketet'], text: ['60 stardust, the actor Dotty Plum and a red director\'s chair.', '60 stjärnstoft, skådespelaren Dotty Plum och en röd regissörsstol.'] },
  filmstad: { usd: '$9.99', kr: 119, once: true, namn: ['The Whole Film City', 'Hela filmstaden'], text: ['The Second Crew, the Monster Set, 500 stardust and a golden camera.', 'Andra teamet, Monsterkulissen, 500 stjärnstoft och en guldkamera.'] },
  team: { usd: '$4.99', kr: 59, once: true, namn: ['The Second Crew', 'Andra teamet'], text: ['One extra film crew forever: shoot one more film at the same time.', 'Ett extra filmteam för alltid: spela in en film till samtidigt.'] },
  monster: { usd: '$2.99', kr: 39, once: true, namn: ['The Monster Set', 'Monsterkulissen'], text: ['Monster frames for all sets and your posters. Looks only.', 'Monsterramar till alla kulisser och dina affischer. Bara utseende.'] },
  stoft: { usd: '$1.99', kr: 29, namn: ['Bag of Stardust', 'Stoftpåsen'], text: ['150 stardust for skipping waits, guest stars and set styles.', '150 stjärnstoft till att spola fram, gästroller och kulisstilar.'] },
  stoftstor: { usd: '$4.99', kr: 59, namn: ['Chest of Stardust', 'Stoftkistan'], text: ['500 stardust for skipping waits, guest stars and set styles.', '500 stjärnstoft till att spola fram, gästroller och kulisstilar.'] },
};
const PFX = BUNDLE + '.';
const TESTKOP = Q.has('testkop');
const NP = () => plug('NativePurchases');
export const kanKopa = () => !!NP() || TESTKOP;
const priser = {}, belopp = {};
// hur mycket billigare Hela filmstaden är än delarna köpta var för sig, räknat ur App Stores egna priser → procent eller 0
export function spar(){
  const p = (k) => belopp[k] || (TESTKOP ? PRODUKTER[k].kr : 0), f = p('filmstad'), t = p('team'), m = p('monster'), s = p('stoft'), b = p('stoftstor');
  if(!f || !t || !m || !s) return 0;
  const n = Math.floor((1 - f / (t + m + Math.min(s * 500 / 150, b || Infinity))) * 100); return n >= 10 ? n : 0;   // stoftet räknas till det billigaste priset
}
// hur mycket mindre stoftet kostar i kistan än i påsen → procent eller 0
export function sparStoft(){ const p = (k) => belopp[k] || (TESTKOP ? PRODUKTER[k].kr : 0), s = p('stoft') / 150, b = p('stoftstor') / 500; const n = s && b ? Math.floor((1 - b / s) * 100) : 0; return n >= 10 ? n : 0; }
export const prisText = (k) => priser[k] || (NP() ? '...' : PRODUKTER[k].usd);
// p7: ett köp visas bara när App Store har svarat med produkten (eller i proven med ?testkop=1)
export const laddad = (k) => !!priser[k] || TESTKOP;
let ge = () => false, harTx = () => false, sparaTx = () => {}, agt = () => false;
// spel.js talar om hur ett köp ges, vilka transaktioner som redan bokförts och vilka engångsköp spelaren äger
export function kopKopplingar(o){ ge = o.ge; harTx = o.harTx; sparaTx = o.sparaTx; agt = o.agt; }
function bokfor(tx){
  const id = String(tx?.productIdentifier || '');
  if(!id.startsWith(PFX)) return null;
  const k = id.slice(PFX.length);
  if(!PRODUKTER[k] || tx.revocationDate) return null;
  const tid = String(tx.transactionId || tx.id || '');
  if(tid && harTx(tid)) return null;
  const ok = ge(k);
  if(tid) sparaTx(tid);
  return ok ? k : null;
}
let kopPagar = false;
// → 'ok' | 'avbrutet' | 'vantar' | 'fel' | 'web' | 'agt'
export async function kop(k, plats){
  const p = PRODUKTER[k]; if(!p) return 'fel';
  if(p.once && agt(k)) return 'agt';
  try { st8()?.kopStart(k, plats); } catch { /* ok */ }
  const np = NP();
  if(!np){ if(TESTKOP){ ge(k); try { st8()?.kop(k, p.kr, 'SEK', plats); } catch { /* ok */ } return 'ok'; } return 'web'; }
  kopPagar = true;
  try {
    const tx = await np.purchaseProduct({ productIdentifier: PFX + k, productType: 'inapp', quantity: 1, isConsumable: !p.once });
    if(!bokfor(tx) && !tx?.transactionId) ge(k);
    try { st8()?.kop(k, parseFloat(String(prisText(k)).replace(/[^0-9.,]/g, '').replace(',', '.')) || p.kr, String(prisText(k)).replace(/[0-9.,\s]/g, '').slice(0, 3) || 'USD', plats); } catch { /* ok */ }
    return 'ok';
  } catch(e){
    const m = String(e?.message || e || '');
    const r = /pending|deferred/i.test(m) ? 'vantar' : /cancel/i.test(m) ? 'avbrutet' : 'fel';
    try { if(r === 'avbrutet') st8()?.kopAvbrutet(k, plats, 'avbrot'); else if(r === 'vantar') st8()?.kopVantar(k, plats); else st8()?.kopFel(k, plats, m.slice(0, 80)); } catch { /* ok */ }
    return r;
  } finally { kopPagar = false; }
}
// → antal engångsköp som kom tillbaka, eller 'web' / 'fel'
export async function aterstall(tyst = false){
  const np = NP();
  if(!np) return TESTKOP ? 0 : 'web';
  try {
    if(!tyst){ await np.restorePurchases(); try { st8()?.aterstall(); } catch { /* ok */ } }
    const r = await np.getPurchases({ productType: 'inapp', onlyCurrentEntitlements: true });
    let n = 0; for(const tx of r?.purchases || []) if(bokfor(tx)) n++;
    return n;
  } catch { return 'fel'; }
}
export function startaButik(nar){
  const np = NP(); if(!np) return;
  try { np.addListener?.('transactionUpdated', (tx) => { const k = bokfor(tx); if(k){ if(!kopPagar) h('kop', { sku: k, plats: 'sent' }); nar?.(k); } }); } catch { /* ok */ }
  np.getProducts({ productIdentifiers: Object.keys(PRODUKTER).map(k => PFX + k), productType: 'inapp', vantaTills: true })
    .then((r) => { for(const pr of r?.products || []){ const k = String(pr.identifier || pr.productIdentifier || '').slice(PFX.length);
      if(PRODUKTER[k] && pr.priceString){ priser[k] = String(pr.priceString).replace(/[\u00a0\u202f\u2009]/g, ' '); if(+pr.price > 0) belopp[k] = +pr.price; } } nar?.(null); })
    .catch(() => {});
  setTimeout(() => { aterstall(true).then((n) => { if(n > 0) nar?.(null); }).catch(() => {}); }, 3000);
}

// ---------- betygsfrågan (Apples egen ruta, bara i glada ögonblick) ----------
const RK = 'directorlife.betyg';
export function gladtOgonblick(varfor, speldagar){
  let s = {}; try { s = JSON.parse(localStorage.getItem(RK) || '{}') || {}; } catch { /* ok */ }
  s.glad = (s.glad | 0) + 1;
  const P = plug('InAppReview') || window.__betygTest;
  const ok = P?.requestReview && (speldagar >= 3 || s.glad >= 3) && !(s.sist && Date.now() - s.sist < 120 * DAG);
  if(ok){ s.sist = Date.now(); s.varfor = String(varfor).slice(0, 16); try { st8()?.betyg('visad'); } catch { /* ok */ }
    setTimeout(() => { try { P.requestReview()?.catch?.(() => {}); } catch { /* ok */ } }, 1800); }
  try { localStorage.setItem(RK, JSON.stringify(s)); } catch { /* ok */ }
  return !!ok;
}
export function betygKnapp(){ try { st8()?.betyg('knapp'); } catch { /* ok */ } oppna(`https://apps.apple.com/app/id${APP_STORE_ID}?action=write-review`); }

// ---------- länkar, «Fler spel» och delning ----------
export function oppna(url){ try { window.open(url, '_blank'); } catch { /* ok */ } }
export const integritetUrl = () => WEB + 'spel/privacy.html';
const RESERV = [
  { id: '6818844405', sv: 'Pixelcity: Familj & husdjur', en: 'Pixelcity: Life Sim' },
  { id: '6844266864', sv: 'Add & Conquer', en: 'Add & Conquer' },
  { id: '6846571385', sv: 'Cafe Tycoon', en: 'Cafe Tycoon' },
  { id: '6850369907', sv: 'Idle Cinema: Popcorn Empire', en: 'Idle Cinema: Popcorn Empire' },
  { id: '6843474604', sv: 'Moon Dust Inc', en: 'Moon Dust Inc' },
  { id: '6839119728', sv: 'Mobilfabriken: Tycoon', en: 'Smartphone Empire: Tycoon' },
  { id: '6840295031', sv: 'Imperium: Lagar & Nationer', en: 'Imperium: Laws & Nations' },
  { id: '6848601191', sv: 'Dawnkeep Heroes', en: 'Dawnkeep Heroes' },
  { id: '6849155141', sv: 'Museum Tycoon: Dino Bones', en: 'Museum Tycoon: Dino Bones' },
].filter(g => g.id !== APP_STORE_ID);
const storeUrl = (id) => `https://apps.apple.com/app/id${id}?pt=129555837&ct=${STATS_APP}-flerspel&mt=8`;
let fler = null, hamtar = false;
export function flerSpel(){
  if(!fler && !hamtar && window.flerspel8){ hamtar = true;
    window.flerspel8.hamta({ app: STATS_APP, bundle: BUNDLE, reserv: RESERV.map(g => ({ id: g.id, bundle: '', namn: g[LANG] || g.en, ikon: '', url: storeUrl(g.id) })) })
      .then((l) => { if(Array.isArray(l) && l.length) fler = l.filter(a => a.id !== APP_STORE_ID && a.bundle !== BUNDLE); }).catch(() => {}).finally(() => { hamtar = false; }); }
  return fler || RESERV.map(g => ({ id: g.id, namn: g[LANG] || g.en, ikon: '', url: storeUrl(g.id) }));
}
const IKONER = {};
export function flerIkon(a, px = 22){
  if(IKONER[a.id] !== undefined) return IKONER[a.id];
  IKONER[a.id] = null; if(!a.ikon) return (IKONER[a.id] = false);
  const im = new Image();
  im.onload = () => { const c = document.createElement('canvas'); c.width = px; c.height = px; const x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.drawImage(im, 0, 0, px, px); IKONER[a.id] = c; };
  im.onerror = () => { IKONER[a.id] = false; }; im.src = a.ikon; return null;
}
export function oppnaSpel(a){ try { st8()?.flerSpel(String(a.namn || a.id).toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 30)); } catch { /* ok */ } oppna(a.url || storeUrl(a.id)); }
// affischen som bild: delas som fil där telefonen klarar det, annars skickas texten med länken som förut
export async function delaBild(c, namn){
  try {
    const b = atob(c.toDataURL('image/png').split(',')[1]), u = new Uint8Array(b.length); for(let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    const files = [new File([u], 'director-life.png', { type: 'image/png' })];
    if(navigator.canShare?.({ files })){ h('affisch_delad', { satt: 'bild' }); await navigator.share({ files, text: L(['Now showing: {0}. Made in Director Life: Movie Games.', 'Nu på bio: {0}. Gjord i Director Life: Movie Games.'], namn) + ' https://apps.apple.com/app/id' + APP_STORE_ID }); return 'bild'; }
  } catch(e){ if(/abort|cancel/i.test(String(e?.name || e?.message))) return 'avbruten'; }
  h('affisch_delad', { satt: 'text' }); return dela();
}
export function dela(){
  const kod = vanner.kod();
  const text = L(['I run a film studio in a barn in Director Life: Movie Games. Come and make movies with me!', 'Jag driver en filmstudio i en lada i Director Life: Movie Games. Kom och gör film med mig!']) + (kod ? ' ' + L(['My friend code: {0}', 'Min kompiskod: {0}'], kod) : '');
  if(window.flerspel8) return window.flerspel8.dela({ id: APP_STORE_ID, titel: 'Director Life: Movie Games', text });
  return Promise.resolve('avbruten');
}

// ---------- notiser ----------
// Lokala, schemalagda när appen går i bakgrunden: kassaskåpet är fullt, kvällens premiär kl. 18, dagens gåva och en
// påminnelse efter 3 och 7 dagar. Högst 2 per dag, aldrig 21–08, inget efter 14 dagar. Push-koden skickas till vår server.
const NK = 'directorlife.notis';
const TESTN = Q.has('testnotis');
const LN = () => plug('LocalNotifications') || (TESTN ? { checkPermissions: async () => ({ display: 'prompt' }), requestPermissions: async () => ({ display: 'granted' }) } : null);
const PN = () => plug('PushNotifications');
const N = (() => { try { return { fragad: false, token: '', ...JSON.parse(localStorage.getItem(NK) || '{}') }; } catch { return { fragad: false, token: '' }; } })();
const sparaN = () => { try { localStorage.setItem(NK, JSON.stringify(N)); } catch { /* ok */ } };
const IDS = { film: 601, best: 602, gava: 603, tre: 604, sju: 605, gala: 606 };
const tillat = (ms) => { const d = new Date(ms); if(d.getHours() >= 21){ d.setDate(d.getDate() + 1); d.setHours(9, 0, 0, 0); } else if(d.getHours() < 8) d.setHours(9, 0, 0, 0); return d.getTime(); };
const kl = (dagar, t, m = 0) => { const d = new Date(); d.setDate(d.getDate() + dagar); d.setHours(t, m, 0, 0); return d.getTime(); };
let lage = () => ({});
// lage() → { filmKlar: ms|null, titel, best: true|false, galaKlar: ms|null }
export function notisPlan(t = Date.now()){
  const s = lage(), ut = [];
  if(s.filmKlar && s.filmKlar > t + 5 * 60e3) ut.push({ id: IDS.film, prio: 0, t: s.filmKlar, body: L(['Premiere night! The audience is already queueing for {0}.', 'Premiärkväll! Publiken står redan i kö till {0}.'], s.titel) });
  if(s.best) ut.push({ id: IDS.best, prio: 1, t: kl(1, 17, 0), body: L(['Today\'s order is in. Dare you make that film?', 'Dagens beställning har kommit. Vågar du göra den filmen?']) });
  if(s.galaKlar && s.galaKlar > t) ut.push({ id: IDS.gala, prio: 1, t: s.galaKlar, body: L(['The red carpet is out. The film gala is waiting for you.', 'Röda mattan är utrullad. Filmgalan väntar på dig.']) });
  ut.push({ id: IDS.gava, prio: 2, t: kl(1, 18, 0), body: L(['Klappa has found a gift for the studio.', 'Klappa har hittat en gåva till studion.']) });
  const server = !!(N.token && !N.av);
  if(!server){ ut.push({ id: IDS.tre, prio: 2, t: kl(3, 17, 30), body: L(['The camera is dusty and Klappa keeps looking at the door.', 'Kameran dammar och Klappa tittar mot dörren.']) }); ut.push({ id: IDS.sju, prio: 2, t: kl(7, 17, 30), body: L(['A whole week without a premiere. The barn is ready when you are.', 'En hel vecka utan premiär. Ladan är redo när du är det.']) }); }
  for(const n of ut){ n.t = tillat(n.t); n.title = 'Director Life'; }
  const perDag = new Map(), beh = [];
  for(const n of ut.sort((a, b) => a.prio - b.prio)){ const d = new Date(n.t).toDateString(), c = perDag.get(d) || 0; if(c < 2){ perDag.set(d, c + 1); beh.push(n); } }
  return beh.filter(n => n.t > t && n.t < t + 14 * DAG).sort((a, b) => a.t - b.t);
}
async function harLov(){ const ln = LN(); if(!ln) return false; try { return (await ln.checkPermissions())?.display === 'granted'; } catch { return false; } }
async function rensa(){ const ln = LN(); if(!ln?.cancel) return; try { await ln.cancel({ notifications: Object.values(IDS).map(id => ({ id })) }); } catch { /* ok */ } }
async function schemalagg(){
  const ln = LN(); if(!ln?.schedule || N.av || !(await harLov())) return;
  try { await rensa(); const l = notisPlan(); if(l.length) await ln.schedule({ notifications: l.map(n => ({ id: n.id, title: n.title, body: n.body, schedule: { at: new Date(n.t), allowWhileIdle: true } })) }); }
  catch(e){ console.warn('notiser:', e?.message || e); }
}
let serverInfo = () => ({});
// «jag är här» till director.8bitcat.io: språk, pushkod (null = notiser av), nivå och svit. Servern skickar
// kom tillbaka-push efter 3/7/14 dagar och «din kompis driver sin bio just nu» till kompisarna. Kastar aldrig.
// Dagens resultat: stjarnor = antal biljetter sålda i dag (0–99, höjs under dagen), rang = biografens nivå.
let senastDag = '';
export function tillServern(){
  try {
    const i = serverInfo() || {};
    vanner.reg({ namn: i.namn, sprak: LANG, token: N.token && !N.av ? N.token : null, rang: i.stjarnor | 0, streak: i.svit | 0 }).then(() => {
      if(i.idag > 0){ const d = new Date(), dag = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const nyckel = dag + ':' + i.idag; if(nyckel !== senastDag){ senastDag = nyckel; vanner.rapportera({ dag, stjarnor: Math.min(99, i.idag), streak: i.svit | 0, rang: i.stjarnor | 0 }); } }
    }).catch(() => {});
  } catch { /* inget nät */ }
}
async function registreraPush(){ const pn = PN(); if(!pn) return; try { const p = await pn.checkPermissions(); if(p?.receive === 'prompt') await pn.requestPermissions(); if((await pn.checkPermissions())?.receive === 'granted') await pn.register(); } catch { /* ok */ } }
export const kanFraga = () => !N.fragad && !!LN();
export async function fragaNotis(){
  const ln = LN(); if(N.fragad) return; N.fragad = true; sparaN(); if(!ln) return;
  try { if((await ln.checkPermissions())?.display === 'prompt'){ const r = await ln.requestPermissions(); h(r?.display === 'granted' ? 'notis_ja' : 'notis_nej'); } } catch { /* ok */ }
  registreraPush();
}
export function nejNotis(){ N.fragad = true; N.av = true; sparaN(); h('notis_nej'); }
export const notisPa = () => N.fragad && !N.av;
export function satNotis(pa){ N.av = !pa; sparaN(); if(pa){ if(!N.fragad) fragaNotis(); else registreraPush(); } else rensa(); tillServern(); }
export function startaNotiser(o){
  lage = o.lage; serverInfo = o.serverInfo || serverInfo;
  const ln = LN(), pn = PN();
  if(ln?.addListener) ln.addListener('localNotificationActionPerformed', () => { h('notis_oppnad'); o.oppnad?.(); });
  if(pn?.addListener){
    pn.addListener('registration', (tok) => { if(tok?.value){ N.token = tok.value; sparaN(); tillServern(); } });
    pn.addListener('pushNotificationActionPerformed', () => { h('notis_oppnad'); o.oppnad?.(); });
    if(N.fragad && !N.av) registreraPush();
  }
  document.addEventListener('visibilitychange', () => { if(document.hidden) schemalagg(); else { rensa(); tillServern(); } });
  rensa(); tillServern();
}

// ---------- självuppdatering (@capgo/capacitor-updater i manuellt läge) ----------
// version.json på webben säger vilken spelversion som gäller; ett nyare paket hämtas och används vid nästa start.
const UPD = () => plug('CapacitorUpdater');
const nyare = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for(let i = 0; i < 3; i++) if((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
let letar = false;
async function leta(){
  const U = UPD(); if(!U || letar) return; letar = true;
  try {
    const r = await fetch(WEB + 'version.json?t=' + Date.now(), { cache: 'no-store' }); if(!r.ok) return;
    const { version: v, zip, sha256 } = await r.json();
    if(!v || !zip || !/^[0-9a-f]{64}$/.test(sha256 || '') || !nyare(v, VERSION)) return;
    const lista = (await U.list())?.bundles || [];
    let paket = lista.find(b => b.version === v && b.status !== 'error');
    if(!paket) paket = await U.download({ url: WEB + zip, version: v, checksum: sha256 });
    if(paket?.id) await U.next({ id: paket.id });
  } catch(e){ console.warn('självuppdatering:', e?.message || e); } finally { letar = false; }
}
export function startaUppdatering(){
  const U = UPD(); if(!U) return;
  try { U.notifyAppReady(); } catch { /* ok */ }
  setTimeout(leta, 3000);
  document.addEventListener('visibilitychange', () => { if(!document.hidden) leta(); });
}
