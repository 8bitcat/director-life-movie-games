// Veckotemanas motiv (11×11 bildpunkter) och affischramarna. Inga texter här.
// D = kontur, a/b/c = ljus, mitt och skugga, w = gräddvitt, g/h = grönt
const T = {
  stjarna: ['.....D.....', '....DaD....', '....DaD....', 'DDDDaabDDDD', 'DaaaaabbbcD', '.DaaaabbcD.', '..DaaabbD..', '..DaabbcD..', '.DaabDbbcD.', '.DabD.DbcD.', '..DD...DD..'],
  flinga: ['.....w.....', '..w.www.w..', '..ww.w.ww..', '.www.w.www.', '..w.www.w..', 'wwwwwbwwwww', '..w.www.w..', '.www.w.www.', '..ww.w.ww..', '..w.www.w..', '.....w.....'],
  hjarta: ['...........', '.DDD...DDD.', 'DawaD.DaabD', 'DwaaaDaabbD', 'DaaaaaabbbD', 'DaaaaabbbcD', '.DaaabbbcD.', '..DabbbcD..', '...DbbcD...', '....DcD....', '.....D.....'],
  skratt: ['..DDDDDDD..', '.DaaaaaabD.', 'DaaaaaaabbD', 'DaDDaaDDabD', 'DaaaaaaaabD', 'DaDDDDDDDbD', 'DaDwwwwwDbD', 'DaaDrrrDbbD', '.DaaDDDbbD.', '..DDDDDDD..', '...........'],
  not: ['....DDDDDDD', '....DaaaabD', '....DaaabbD', '....DDDDDbD', '....DaD.DbD', '....DaD.DbD', '.DDDDaDDDbD', 'DaaaaDaabbD', 'DaabbDabbcD', 'DabbcDbbcD.', '.DDDD.DDD..'],
  blad: ['.......DDDD', '.....DDhhgD', '...DDhhhgcD', '..DhhhhgcgD', '.DhhhhgcggD', '.DhhhgcgggD', 'DhhhgcgggD.', 'DhhgcggggD.', '.DgcggggD..', 'DcDDDDDD...', 'DD.........'],
  mane: ['...DDDDD...', '..DaaaDD...', '.DaaaD.....', 'DaaaD....D.', 'DaabD...DaD', 'DaabD....D.', 'DaabbD.....', 'DaabbbD..DD', '.DabbbbDDbD', '..DbbbccDD.', '...DDDDD...'],
  kaktus: ['....DDD....', '...DhggD...', 'DD.DhggD.DD', 'DhDDhggDDgD', 'DhDDhgcDDgD', 'DhhDhgcDggD', '.DhhhgcggD.', '..DDhgcDD..', '...DhgcD...', '..DDhgcDD..', '..DDDDDDD..'],
  sol: ['.....a.....', '.a..DDD..a.', '...DaaaD...', '..DawaabD..', '.DawaaabbD.', 'aDaaaaabbDa', '.DaaaabbbD.', '..DaabbbD..', '...DbbbD...', '.a..DDD..a.', '.....a.....'],
  ankare: ['....DDD....', '...DawbD...', '....DDD....', '..DDDbDDD..', '..DaabbbD..', 'D.DDDbDDD.D', 'aD..DbD..Db', 'aaD.DbD.Dbb', 'DabDDbDDbcD', '.DabbbbbcD.', '..DDDDDDD..'],
  boll: ['...DDDDD...', '..DwwDwwD..', '.DwwDDDwwD.', 'DwwwDDDwwwD', 'DDwwwDwwwDD', 'DDwwwwwwwDD', 'DwwDwwwDwwD', '.DDDDwDDDD.', '.DwDwwwDwD.', '..DwwwwwD..', '...DDDDD...'],
  blixt: ['.....DDDDD.', '....DaaabD.', '...DaaabD..', '..DaaabD...', '.DaaabDDDD.', 'DaaaaaabbD.', '.DDDDaabD..', '...DaabD...', '..DabD.....', '.DbD.......', '.DD........'],
  lupp: ['..DDDDD....', '.DbbbbbD...', 'DbwwwffbD..', 'DbwwfffbD..', 'DbwffffbD..', 'DbfffffbD..', '.DbbbbbDD..', '..DDDDDttD.', '.......DttD', '........DtD', '.........D.'],
  pumpa: ['.....gg....', '.....gD....', '.DDDDgDDDD.', 'DaabDaaDabD', 'DaaDDaDDabD', 'DabDaaaDbbD', 'DabaaDaabbD', 'DaDaaaaaDbD', 'DaaDDDDDbcD', '.DabbbbbcD.', '..DDDDDDD..'],
  krona: ['...........', '.D...D...D.', 'DaD.DaD.DbD', 'DaD.DaD.DbD', 'DaaDaaaDbbD', 'DaaaaaaabbD', 'DaraagabrbD', 'DaaaaabbbbD', 'DDDDDDDDDDD', 'DabbbbbbbcD', 'DDDDDDDDDDD'],
  gran: ['.....a.....', '....aaa....', '....DgD....', '...DhhgD...', '..DhrhggD..', '...DhhgD...', '..DhhggaD..', '.DhahhgggD.', 'DhhhhrgggcD', 'DDDDDtDDDDD', '....DtD....'],
};
const FARG = { D: 0x3a2430, w: 0xfff8ec, r: 0xe04848, g: 0x4c9a44, h: 0x86c85a, c: 0x2f6a38, f: 0x9cd4e8, t: 0xa86c3c };
export function motiv(P, namn, x, y, ram) {
  const varm = { stjarna: [0xffe680, 0xf0b838, 0xc08028], hjarta: [0xff90a8, 0xe04868, 0xa82c50], skratt: [0xffe070, 0xf4b83c, 0], not: [0xf8b0d8, 0xc868b0, 0x8c4084], mane: [0xfff4b8, 0xf0cc60, 0xc09040], sol: [0xffe060, 0xf8a838, 0], ankare: [0xe8f0f4, 0xa0b4c0, 0x6c8494], blixt: [0xffe860, 0xf8b830, 0], lupp: [0, 0xe0a840, 0], pumpa: [0xffa850, 0xf07828, 0xc05020], krona: [0xffe680, 0xf0b838, 0xc08028], gran: [0xffe070, 0, 0x2f6a38], flinga: [0, 0x9cd0ec, 0] }[namn] || [ram[0], ram[1], ram[2]];
  T[namn].forEach((r, j) => [...r].forEach((t, i) => { if (t === '.') return; const f = t === 'a' ? varm[0] : t === 'b' ? varm[1] : t === 'c' && varm[2] ? varm[2] : FARG[t]; P.px(x + i, y + j, f); }));
}
// ramen runt en affisch på 60×84: fyra bildpunkter bred, rutmönster och motivet i två hörn
export function temaram(P, t, w = 60, h = 84) {
  const [a, b, c, d] = t.ram; P.ram(0, 0, w, h, d); P.ram(1, 1, w - 2, h - 2, a); P.ram(2, 2, w - 4, h - 4, b); P.ram(3, 3, w - 6, h - 6, c); P.ram(4, 4, w - 8, h - 8, d);
  for (let x = 6; x < w - 6; x += 6) for (const y of [1, h - 3]) { P.rect(x, y, 3, 2, c); P.rect(x, y, 3, 1, b); } for (let y = 6; y < h - 6; y += 6) for (const x of [1, w - 3]) { P.rect(x, y, 2, 3, c); P.rect(x, y, 1, 3, b); }
  for (const [x, y] of [[0, 0], [w - 13, h - 13]]) { P.rect(x, y, 13, 13, d); P.rect(x + 1, y + 1, 11, 11, t.motiv === 'flinga' || t.motiv === 'ankare' ? c : b); motiv(P, t.motiv, x + 1, y + 1, t.ram); }
}
