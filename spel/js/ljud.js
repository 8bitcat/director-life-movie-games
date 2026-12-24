// Spelar upp effekterna och musiken från toner.js. Ljud på fil används bara om audio/manifest.json nämner dem, och där får
// bara ljud ligga som Carl har lyssnat på och godkänt. AI-ljuden väntar i ljud-vantar/, utanför appen.
import { effekt, tema, EFFEKTER } from './toner.js';
const NYCKEL = 'directorlife.ljud', VOLYM = { musik: 0.42, effekter: 0.8 }, val = { musik: true, effekter: true };
try { Object.assign(val, JSON.parse(localStorage.getItem(NYCKEL) || '{}')); } catch { /* trasig inställning: allt på */ }
let ac = null, filer = {}, nu = null, vill = null, lista = Promise.resolve(); const kanal = {}, klara = new Map(), pagar = new Map(), senast = {};
// Capacitors filserver svarar utan status (0) på ljudfiler, så ok räcker inte som kontroll (APPLE-FEL.md)
const las = async (url, som) => { const r = await fetch(url); if (!r.ok && r.status !== 0) throw new Error(url + ' ' + r.status); return r[som](); };
const avkoda = async (fil) => { const ab = await las('audio/' + fil, 'arrayBuffer'); return new Promise((ok, fel) => ac.decodeAudioData(ab, ok, fel)); };
// ett ljud i taget ritas, så att starten inte belastar telefonen
function hamta(typ, namn) {
  const k = typ + namn; if (klara.has(k)) return klara.get(k); if (pagar.has(k)) return null;
  const gor = () => (filer[typ]?.[namn] ? avkoda(filer[typ][namn]).catch(() => null) : Promise.resolve(null)).then((b) => b || (typ === 'music' ? tema : effekt)(namn, ac.sampleRate)).catch(() => null).then((b) => { klara.set(k, b); pagar.delete(k); if (typ === 'music') { for (const q of klara.keys()) if (q.startsWith('music') && q !== k && q !== 'musicstudio') klara.delete(q); if (vill === namn) musik(namn, true); } });
  pagar.set(k, true); lista = lista.then(gor); return null;
}
export function ljudStart() {
  if (ac) { if (ac.state !== 'running') ac.resume().catch(() => {}); return; } if (ac === false) return;
  try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { ac = false; return; }
  for (const t in VOLYM) { kanal[t] = ac.createGain(); kanal[t].gain.value = val[t] ? VOLYM[t] : 0; kanal[t].connect(ac.destination); }
  las('audio/manifest.json', 'json').then((m) => { filer = m || {}; }).catch(() => {}).then(() => { for (const n of EFFEKTER.slice(0, 6)) hamta('sfx', n); if (vill) musik(vill, true); for (const n of EFFEKTER.slice(6)) hamta('sfx', n); });
}
export function ljud(namn) {
  if (!ac || !val.effekter) return; const t = ac.currentTime; if (t - (senast[namn] ?? -1) < 0.04) return; const b = hamta('sfx', namn); if (!b) return; senast[namn] = t;
  const s = ac.createBufferSource(); s.buffer = b; s.playbackRate.value = 0.96 + Math.random() * 0.08; s.connect(kanal.effekter); s.start();
}
// ritar en slinga i förväg, så att den är klar när premiären börjar
export const forbered = (namn) => { if (ac && val.musik) hamta('music', namn); };
// byter slinga med en mjuk övergång
export function musik(namn, om = false) {
  if (vill === namn && !om && nu) return; vill = namn; if (!ac || !val.musik) return; const b = hamta('music', namn); if (!b || nu?.namn === namn) return;
  const t = ac.currentTime, s = ac.createBufferSource(), g = ac.createGain(); if (nu) { const f = nu; f.g.gain.cancelScheduledValues(t); f.g.gain.setValueAtTime(f.g.gain.value, t); f.g.gain.linearRampToValueAtTime(0, t + 0.8); f.s.stop(t + 0.9); }
  s.buffer = b; s.loop = true; s.connect(g); g.connect(kanal.musik); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 1); s.start(); nu = { namn, s, g };
}
export const installning = () => val;
export const harMusik = () => true;
export function satt(typ, pa) { val[typ] = !!pa; try { localStorage.setItem(NYCKEL, JSON.stringify(val)); } catch { /* fullt: gäller bara nu */ } if (kanal[typ]) kanal[typ].gain.value = pa ? VOLYM[typ] : 0; if (typ === 'musik' && pa && vill) musik(vill, true); }
export const ljudlage = () => ({ ac: ac && ac.state, spelar: nu?.namn, klara: [...klara].filter(([, b]) => b).map(([k]) => k) });
// tyst när appen ligger i bakgrunden
document.addEventListener('visibilitychange', () => { if (ac) (document.hidden ? ac.suspend() : ac.resume()).catch(() => {}); });
