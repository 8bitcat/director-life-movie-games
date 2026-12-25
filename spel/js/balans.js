// Alla balanssiffror i Director Life. Inget annat ställe i spelet har egna priser, tider eller belöningar.
// Mäts med balansagenten (C:/GamesProjects/balansagenten, spelet directorlife).

// ---------- studioboken: 200 köp i tio nivåer om tjugo ----------
export const DAL_KOP = 200, ANTAL_KOP = 360, PER_NIVA = 20, NIVAER = 18;   // köp 200–359 är studion vid havet (30 dagar till, nivå 11–18)
export const nivaAv = (n) => Math.min(NIVAER, 1 + Math.floor(n / PER_NIVA));
// Sakerna som bara finns en gång ligger på fasta platser i boken. Resten fylls med uppgraderingar.
export const FASTA = {
  3: 'genre:aventyr', 18: 'genre:rymd', 30: 'genre:kostym', 45: 'genre:rysare', 59: 'genre:sport', 71: 'genre:deckare',
  90: 'genre:sjo', 109: 'genre:western', 128: 'genre:musikal', 149: 'genre:saga', 175: 'genre:hjalte',
  26: 'hall:2', 82: 'hall:3', 145: 'hall:4', 34: 'team:2', 87: 'team:3',
  21: 'pryl:rals', 35: 'pryl:vind', 50: 'pryl:rok', 62: 'pryl:stunt', 74: 'pryl:regn', 94: 'pryl:tank', 105: 'pryl:kran', 112: 'pryl:gata',
  131: 'pryl:orkester', 152: 'pryl:drake', 179: 'pryl:gronduk', 195: 'pryl:fontan',
  // havet: en ny hall först, sedan något nytt ungefär vart femte köp
  200: 'hall:5', 253: 'hall:6', 331: 'hall:7', 235: 'team:4', 307: 'team:5',
  205: 'genre:undervatten', 229: 'genre:mat', 260: 'genre:cirkus', 283: 'genre:dino', 312: 'genre:agent', 337: 'genre:robot',
  217: 'pryl:ubat', 247: 'pryl:gryta', 273: 'pryl:karusell', 295: 'pryl:dino', 324: 'pryl:helikopter', 349: 'pryl:robotarm',
};
export const SKADIS_PLATSER = [6, 12, 24, 32, 40, 48, 55, 68, 76, 85, 96, 102, 115, 119, 134, 140, 155, 161, 169, 182, 189, 192, 211, 224, 240, 267, 288, 301, 317, 343];   // 30 st, två finns från start
export const HAVSPAR = ['bryggbio', 'glass', 'fyr', 'batar', 'lyktor'];
export const SPAR = ['kamera', 'lampor', 'ljud', 'loge', 'kostym', 'smink', 'klipp', 'biograf', 'fika', 'tavla'];

// ---------- inkomst och priser ----------
export const TAKT0 = 0.35;                         // mynt per sekund när ladan är tom
export const LYFT = { spar: 1.09, skadis: 1.09, pryl: 1.11, genre: 1.32, hall: 1.32, team: 1.2 };
// Så många minuters inkomst kostar köp nummer i (räknat på inkomsten när allt före det är köpt)
export const minuter = (i) => (i < 16 ? 0.9 + i * 0.4 : i < 100 ? 7.3 + (i - 16) * 0.105 : i >= DAL_KOP ? 17 + (i - DAL_KOP) * 0.36 : Math.min(MINUTER_TAK, 16.1 + (i - 100) * 0.16));
export const MINUTER_TAK = 27;
export const runda = (x) => { if (x < 100) return Math.round(x); const p = 10 ** (Math.floor(Math.log10(x)) - 1); return Math.round(x / p) * p; };

// ---------- filmerna ----------
// sek = inspelningstid, ut = biljettpengar i minuters inkomst vid tre stjärnor, niva = studionivå, hopp = stjärnstoft för att hoppa över hela väntan
export const LANGDER = [
  { id: 'kort', sek: 40, ut: 1, niva: 1, hopp: 0 },
  { id: 'mellan', sek: 600, ut: 2.2, niva: 1, hopp: 6 },
  { id: 'lang', sek: 2700, ut: 3.8, niva: 2, hopp: 15 },
  { id: 'episk', sek: 7200, ut: 7, niva: 3, hopp: 29 },
  { id: 'stor', sek: 21600, ut: 10, niva: 4, hopp: 62 },
];
export const TAGNINGAR = 3;
export const BETYG = { bas: 1, kulissRatt: 1, kulissNara: 0.5, stjarnaRatt: 1, stjarnaNara: 0.5, tagning: 0.5, pryl: 0.5 };   // summan är högst fem stjärnor
export const stjarnFaktor = (b) => 0.55 + 0.15 * b;
export const GRON = { start: 0.34, minst: 0.2 };   // det gröna fältets bredd vid tagning (andel av mätaren) första gången och som minst
export const TRAILER = { ratt: 1.15, annan: 1.05 };   // en av de två scenerna har saken ur manuset och passar bäst
export const UPPFOLJARE = 1.25, GAST = { pris: 12, faktor: 1.5 }, VANGAST = 1.15;

// Biobesökare vill ha fika: en pratbubbla var åttonde sekund som ger några sekunders inkomst vid tryck
export const FIKA = { var: 8, sek: 1.2 };

// ---------- borta ----------
export const BORTA = { andel: 0.045, maxSek: 12000 };   // högst nio minuters inkomst per frånvaro

// ---------- stjärnstoft ----------
export const STOFT = { start: 6, affisch: 2, bestallning: 5, drom: 2, niva: 8, galaStjarna: 4, festival: 15, tema: 0, temaklar: 2, blandning: { 4: 0, 8: 0, 12: 2 }, gava: [2, 0, 3, 0, 4, 0, 8] };
export const GAVA_MIN = [2, 2, 2, 2, 3, 3, 4];           // dagens gåva: minuters inkomst per kort
export const BESTALLNING_MIN = 4, STUNT_MIN = [1, 2, 3], STUNT_PER_DAG = 2, GALA_MIN = 6, FESTIVAL_MIN = 12, TEMA_MIN = 2, BLANDNING_MIN = 2, NIVA_MIN = 2;
export const STILAR = { neon: 30, guld: 45, vinter: 45, retro: 60, sommar: 60, natt: 80, drom: 90, galax: 120 };   // bara utseende
export function hoppPris(sek) {
  const T = LANGDER.filter((l) => l.hopp).map((l) => [l.sek, l.hopp]); if (sek <= 60) return 0;
  if (sek <= T[0][0]) return Math.max(1, Math.ceil(T[0][1] * sek / T[0][0]));
  for (let i = 1; i < T.length; i++) if (sek <= T[i][0]) return Math.ceil(T[i - 1][1] + (T[i][1] - T[i - 1][1]) * (sek - T[i - 1][0]) / (T[i][0] - T[i - 1][0]));
  return T[T.length - 1][1];
}

// ---------- det som öppnas längs vägen (efter så många köp i studioboken) ----------
export const FUNKTIONER = { bestallning: 7, affischer: 7, trailer: 26, drom: 36, tema: 44, gala: 54, stunt: 64, gast: 80, blandning: 88, uppfoljare: 98, festival: 117, havet: DAL_KOP };

// ---------- köpen ----------
export const KOP = {
  debut: { stoft: 60, skadis: 'dotty' }, team: { team: 1 }, monster: {}, stoft: { stoft: 150 }, stoftstor: { stoft: 500 }, filmstad: { stoft: 500, team: 1, teamErsattning: 200 },   // ersättning: den som redan har Andra teamet får stoft i stället
};
export const ERBJUD = { perPass: 1, debutPass: 3, debutStjarnor: 3, filmstadNiva: 4 };
