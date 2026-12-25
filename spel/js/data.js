// Innehållet: genrer, manus, skådespelare och prylar. Texterna är [engelska, svenska], resten av språken ligger i i18n/.
export const GENRER = {
  komedi:  { namn: ['Comedy', 'Komedi'], nara: ['musikal', 'sport'], pryl: 'rals', farg: 0xf6a04a, kuliss: ['Diner', 'Kafé'],
    manus: [['The Runaway Pancake', 'Pannkakan på rymmen'], ['Two Left Boots', 'Två vänsterstövlar'], ['My Boss Is a Goose', 'Min chef är en gås'], ['The Silent Trumpet', 'Den tysta trumpeten'], ['Cake for Nobody', 'Tårta åt ingen']] },
  aventyr: { namn: ['Adventure', 'Äventyr'], nara: ['sjo', 'western'], pryl: 'vind', farg: 0x52ac70, kuliss: ['Jungle', 'Djungel'],
    manus: [['The Upside-Down Map', 'Kartan upp och ner'], ['Lanterns of Oolong', 'Lyktorna i Oolong'], ['The Last Rope Bridge', 'Sista hängbron'], ['Temple of Teapots', 'Tekannornas tempel'], ['Up Mount Maybe', 'Uppför berget Kanske']] },
  rymd:    { namn: ['Space', 'Rymden'], nara: ['hjalte', 'rysare'], pryl: 'gronduk', farg: 0x4e5ca8, kuliss: ['Moon', 'Månen'],
    manus: [['Saucepan Astronauts', 'Kastrull-astronauterna'], ['Goodnight, Pluto', 'Godnatt, Pluto'], ['The Moon Is Late', 'Månen är försenad'], ['Lost Sock in Orbit', 'Strumpan i omloppsbana'], ['Captain Colander', 'Kapten Durkslag']] },
  kostym:  { namn: ['Costume drama', 'Kostymdrama'], nara: ['saga', 'deckare'], pryl: 'fontan', farg: 0xb07ad8, kuliss: ['Ballroom', 'Balsalen'],
    manus: [['The Duchess of Dust', 'Hertiginnan av Damm'], ['Letters to a Hat', 'Brev till en hatt'], ['A Waltz Too Many', 'En vals för mycket'], ['The Velvet Umbrella', 'Sammetsparaplyet'], ['Tea at Midnight', 'Te vid midnatt']] },
  rysare:  { namn: ['Spooky', 'Rysare'], nara: ['deckare', 'rymd'], pryl: 'rok', farg: 0x52307c, kuliss: ['Haunted house', 'Spökhuset'],
    manus: [['The Cow in the Attic', 'Kon på vinden'], ['Knock Knock, Boo', 'Knack knack, bu'], ['The Polite Ghost', 'Det artiga spöket'], ['Creaky Stairs 13', 'Trappsteg tretton'], ['Night of the Turnips', 'Rovornas natt']] },
  sport:   { namn: ['Sports', 'Sport'], nara: ['komedi', 'hjalte'], pryl: 'stunt', farg: 0xe8604c, kuliss: ['Arena', 'Arenan'],
    manus: [['The Slowest Runner', 'Den långsammaste löparen'], ['Eleven Grandmas', 'Elva mormödrar'], ['One More Lap', 'Ett varv till'], ['The Bent Racket', 'Den böjda racketen'], ['Snail Derby', 'Snigelderbyt']] },
  deckare: { namn: ['Detective', 'Deckare'], nara: ['kostym', 'rysare'], pryl: 'regn', farg: 0x4e6e86, kuliss: ['Rainy alley', 'Regngränden'],
    manus: [['Who Ate the Clue?', 'Vem åt upp ledtråden?'], ['The Left-Handed Clock', 'Den vänsterhänta klockan'], ['Rain on Fern Street', 'Regn på Ormbunksgatan'], ['Inspector Crumb', 'Kommissarie Smula'], ['The Missing Butler', 'Butlern som försvann']] },
  sjo:     { namn: ['High seas', 'Sjöäventyr'], nara: ['aventyr', 'western'], pryl: 'tank', farg: 0x3e9ad0, kuliss: ['Ship deck', 'Skeppsdäcket'],
    manus: [['The Seasick Pirate', 'Den sjösjuka piraten'], ['Octopus for Captain', 'Bläckfisk till kapten'], ['Island for Sale', 'Ö till salu'], ['Treasure of Soup Bay', 'Skatten i Soppviken'], ['The Paper Fleet', 'Pappersflottan']] },
  western: { namn: ['Western', 'Western'], nara: ['aventyr', 'sjo'], pryl: 'gata', farg: 0xb98450, kuliss: ['Desert town', 'Ökenstaden'],
    manus: [['Sheriff Cactus', 'Sheriff Kaktus'], ['The Slow Showdown', 'Den långsamma duellen'], ['Horse Without a Name Tag', 'Hästen utan namnlapp'], ['High Noon Nap', 'Tupplur klockan tolv'], ['The Tumbleweed Trail', 'Buskens långa väg']] },
  musikal: { namn: ['Musical', 'Musikal'], nara: ['komedi', 'saga'], pryl: 'orkester', farg: 0xf592b8, kuliss: ['Theatre stage', 'Teaterscenen'],
    manus: [['Tap Shoes in the Rain', 'Steppskor i regnet'], ['The Singing Plumber', 'Den sjungande rörmokaren'], ['Broom Ballet', 'Kvastbaletten'], ['A Song for Klappa', 'En sång till Klappa'], ['Seven Kazoos', 'Sju kazoor']] },
  saga:    { namn: ['Fairy tale', 'Saga'], nara: ['kostym', 'musikal'], pryl: 'drake', farg: 0xf6d050, kuliss: ['Castle', 'Slottet'],
    manus: [['The Allergic Dragon', 'Den allergiska draken'], ['Princess Wrench', 'Prinsessan Skiftnyckel'], ['Frog Refuses Kiss', 'Grodan säger nej'], ['The Giant Who Whispered', 'Jätten som viskade'], ['Three Small Wishes', 'Tre små önskningar']] },
  hjalte:  { namn: ['Superhero', 'Superhjälte'], nara: ['rymd', 'sport'], pryl: 'kran', farg: 0x3d6cb8, kuliss: ['Rooftops', 'Hustaken'],
    manus: [['Captain Cardigan', 'Kapten Kofta'], ['The Amazing Librarian', 'Den otroliga bibliotekarien'], ['Cape in the Wash', 'Manteln i tvätten'], ['Doctor Drizzle', 'Doktor Duggregn'], ['The Mild Hulda', 'Den milda Hulda']] },
};
// de sex genrerna i studion vid havet
Object.assign(GENRER, {
  undervatten: { namn: ['Underwater', 'Undervatten'], nara: ['sjo', 'dino'], pryl: 'ubat', farg: 0x2f9ab0, kuliss: ['Coral reef', 'Korallrevet'],
    manus: [['The Shy Submarine', 'Den blyga ubåten'], ['Mermaid on a Bicycle', 'Sjöjungfru på cykel'], ['Bubbles for Breakfast', 'Bubblor till frukost'], ['The Clam Who Knew Too Much', 'Musslan som visste för mycket'], ['Goldfish of Fortune', 'Lyckans guldfisk']] },
  mat:     { namn: ['Cooking', 'Matfilm'], nara: ['komedi', 'cirkus'], pryl: 'gryta', farg: 0xe88a48, kuliss: ['Grand kitchen', 'Storköket'],
    manus: [['The Last Meatball', 'Den sista köttbullen'], ['Soup of the Century', 'Århundradets soppa'], ['A Pinch of Thunder', 'En nypa åska'], ['The Cheese Whisperer', 'Ostviskaren'], ['Waiter on Skates', 'Kyparen på rullskridskor']] },
  cirkus:  { namn: ['Circus', 'Cirkus'], nara: ['musikal', 'mat'], pryl: 'karusell', farg: 0xd84c5c, kuliss: ['Big top', 'Cirkustältet'],
    manus: [['The Afraid-of-Heights Acrobat', 'Akrobaten med höjdskräck'], ['Clown on Holiday', 'Clownen har semester'], ['The Juggling Baker', 'Den jonglerande bagaren'], ['One Wheel Too Few', 'Ett hjul för lite'], ['The Cannon Said No', 'Kanonen sa nej']] },
  dino:    { namn: ['Dinosaurs', 'Dinosaurier'], nara: ['aventyr', 'undervatten'], pryl: 'dino', farg: 0x7a9c48, kuliss: ['Volcano valley', 'Vulkandalen'],
    manus: [['Vegetarian Rex', 'Den vegetariska rexen'], ['The Egg Is Hatching', 'Ägget kläcks'], ['Dentist to a Dinosaur', 'Dinosauriens tandläkare'], ['The Long Neck Problem', 'Problemet med långa halsar'], ['Footprint in the Pudding', 'Fotspår i puddingen']] },
  agent:   { namn: ['Secret agent', 'Agentfilm'], nara: ['deckare', 'robot'], pryl: 'helikopter', farg: 0x3a4a68, kuliss: ['Secret base', 'Hemliga basen'],
    manus: [['Agent Oatmeal', 'Agent Havregryn'], ['The Umbrella Phone', 'Paraplytelefonen'], ['Licence to Nap', 'Rätt att sova'], ['The Spy Who Sneezed', 'Spionen som nös'], ['Double Agent Bob', 'Dubbelagent Bosse']] },
  robot:   { namn: ['Robots', 'Robotfilm'], nara: ['rymd', 'agent'], pryl: 'robotarm', farg: 0x8a94a8, kuliss: ['Robot workshop', 'Robotverkstan'],
    manus: [['The Toaster Rebellion', 'Brödrostarnas uppror'], ['Beep Means Love', 'Pip betyder kärlek'], ['Rusty Learns to Dance', 'Roffe Rost lär sig dansa'], ['Battery Not Included', 'Batteri ingår ej'], ['The Vacuum Hero', 'Dammsugarhjälten']] },
});
export const DALGENRER = ['komedi', 'aventyr', 'rymd', 'kostym', 'rysare', 'sport', 'deckare', 'sjo', 'western', 'musikal', 'saga', 'hjalte'], HAVGENRER = ['undervatten', 'mat', 'cirkus', 'dino', 'agent', 'robot'];
export const GENREORDNING = [...DALGENRER, ...HAVGENRER];
// ratt = passar perfekt, nara = passar ganska bra, drom = drömrollen
export const SKADIS = {
  bo:      { namn: 'Bo Barley', ratt: 'komedi', nara: 'western', drom: 'rymd' }, tilda: { namn: 'Tilda Finch', ratt: 'aventyr', nara: 'komedi', drom: 'kostym' },
  gus:     { namn: 'Gus Pepper', ratt: 'komedi', nara: 'sport', drom: 'rysare' }, wilma: { namn: 'Wilma Wren', ratt: 'aventyr', nara: 'sjo', drom: 'musikal' },
  orson:   { namn: 'Orson Peel', ratt: 'rymd', nara: 'hjalte', drom: 'komedi' }, nova: { namn: 'Nova Tran', ratt: 'rymd', nara: 'rysare', drom: 'saga' },
  cecily:  { namn: 'Cecily Vane', ratt: 'kostym', nara: 'saga', drom: 'western' }, hugo: { namn: 'Hugo Lark', ratt: 'kostym', nara: 'deckare', drom: 'sport' },
  morris:  { namn: 'Morris Moon', ratt: 'rysare', nara: 'deckare', drom: 'musikal' }, edda: { namn: 'Edda Crow', ratt: 'rysare', nara: 'kostym', drom: 'komedi' },
  rocco:   { namn: 'Rocco Bell', ratt: 'sport', nara: 'komedi', drom: 'kostym' }, amira: { namn: 'Amira Swift', ratt: 'sport', nara: 'hjalte', drom: 'deckare' },
  basil:   { namn: 'Basil Thorn', ratt: 'deckare', nara: 'rysare', drom: 'sjo' }, june: { namn: 'June Okafor', ratt: 'deckare', nara: 'kostym', drom: 'hjalte' },
  salty:   { namn: 'Salty Marlow', ratt: 'sjo', nara: 'aventyr', drom: 'saga' }, coral: { namn: 'Coral Reyes', ratt: 'sjo', nara: 'western', drom: 'rymd' },
  dusty:   { namn: 'Dusty Hollis', ratt: 'western', nara: 'aventyr', drom: 'musikal' }, sadie: { namn: 'Sadie Flint', ratt: 'western', nara: 'sjo', drom: 'kostym' },
  melody:  { namn: 'Melody Park', ratt: 'musikal', nara: 'komedi', drom: 'rysare' }, felix: { namn: 'Felix Tapper', ratt: 'musikal', nara: 'saga', drom: 'hjalte' },
  ivy:     { namn: 'Ivy Bramble', ratt: 'saga', nara: 'kostym', drom: 'sport' }, tor: { namn: 'Tor Ashby', ratt: 'saga', nara: 'aventyr', drom: 'deckare' },
  max:     { namn: 'Max Mighty', ratt: 'hjalte', nara: 'rymd', drom: 'musikal' }, stella: { namn: 'Stella Bright', ratt: 'hjalte', nara: 'sport', drom: 'western' },
  marina:  { namn: 'Marina Swell', ratt: 'undervatten', nara: 'sjo', drom: 'cirkus' }, finn: { namn: 'Finn Bubbles', ratt: 'undervatten', nara: 'dino', drom: 'mat' },
  rosa:    { namn: 'Rosa Basil', ratt: 'mat', nara: 'komedi', drom: 'agent' }, zaza: { namn: 'Zaza Flip', ratt: 'cirkus', nara: 'musikal', drom: 'undervatten' },
  rex:     { namn: 'Rex Fields', ratt: 'dino', nara: 'aventyr', drom: 'robot' }, benny: { namn: 'Benny Butter', ratt: 'mat', nara: 'cirkus', drom: 'dino' },
  vera:    { namn: 'Vera Veil', ratt: 'agent', nara: 'deckare', drom: 'mat' }, otto: { namn: 'Otto Bolt', ratt: 'robot', nara: 'agent', drom: 'cirkus' },
  dotty:   { namn: 'Dotty Plum', ratt: 'komedi', nara: 'musikal', drom: 'saga', kop: true },
};
export const SKADISORDNING = Object.keys(SKADIS).filter((k) => !SKADIS[k].kop);
export const PRYLAR = {
  rals: ['Camera rails', 'Kameraräls'], vind: ['Wind machine', 'Vindmaskin'], rok: ['Smoke machine', 'Rökmaskin'], stunt: ['Stunt track', 'Stuntbana'], regn: ['Rain machine', 'Regnmaskin'], tank: ['Water tank', 'Vattentank'],
  kran: ['Camera crane', 'Kamerakran'], gata: ['Backlot street', 'Utomhusgata'], orkester: ['Orchestra pit', 'Orkesterdike'], drake: ['Dragon puppet', 'Drakdocka'], gronduk: ['Green screen', 'Grön duk'], fontan: ['Star fountain', 'Stjärnfontän'],
  ubat: ['Submarine', 'Ubåt'], gryta: ['Giant pot', 'Jättegryta'], karusell: ['Carousel', 'Karusell'], dino: ['Robot dinosaur', 'Robotdinosaurie'], helikopter: ['Helicopter', 'Helikopter'], robotarm: ['Robot arm', 'Robotarm'],
};
export const SPARNAMN = {
  kamera: ['Camera', 'Kamera'], lampor: ['Lamps', 'Lampor'], ljud: ['Sound boom', 'Ljudbom'], loge: ['Dressing room', 'Loge'], kostym: ['Costume rack', 'Kostymställ'],
  smink: ['Make-up table', 'Sminkbord'], klipp: ['Editing desk', 'Klippbord'], biograf: ['Barn cinema', 'Ladbiografen'], fika: ['Snack cart', 'Fikavagn'], tavla: ['Billboard', 'Reklamtavla'],
  bryggbio: ['Beach cinema', 'Strandbion'], glass: ['Ice cream stand', 'Glasståndet'], fyr: ['Lighthouse', 'Fyren'], batar: ['Boats', 'Båtarna'], lyktor: ['Lanterns', 'Lyktorna'],
};
export const LANGDNAMN = { kort: ['Short', 'Kortfilm'], mellan: ['Featurette', 'Novellfilm'], lang: ['Feature', 'Långfilm'], episk: ['Epic', 'Episk film'], stor: ['Blockbuster', 'Storfilm'] };
export const NIVANAMN = [['Borrowed barn', 'Lånade ladan'], ['Barn studio', 'Ladstudion'], ['Village studio', 'Bystudion'], ['Picture house', 'Filmhuset'], ['Valley pictures', 'Dalens film'],
  ['Big stage', 'Stora scenen'], ['Star studio', 'Stjärnstudion'], ['Silver lot', 'Silverstudion'], ['Golden lot', 'Guldstudion'], ['Film city', 'Filmstaden'],
  ['Beach hut', 'Strandboden'], ['Pier studio', 'Bryggstudion'], ['Lagoon pictures', 'Lagunfilm'], ['Harbour studio', 'Hamnstudion'], ['Island studio', 'Östudion'], ['Lighthouse pictures', 'Fyrfilm'], ['Seven bays studio', 'Sju vikar'], ['Ocean film city', 'Havets filmstad']];
export const STILNAMN = { neon: ['Neon', 'Neon'], guld: ['Gold', 'Guld'], vinter: ['Winter', 'Vinter'], retro: ['Silent era', 'Stumfilm'], sommar: ['Summer', 'Sommar'], natt: ['Midnight', 'Midnatt'], drom: ['Dream', 'Dröm'], galax: ['Galaxy', 'Galax'], monster: ['Monster', 'Monster'] };
// rubrikerna på App Store-bilderna (K27, tools/storebilder.cjs)
export const BUTIKSRUBRIKER = [['Call the takes yourself!', 'Ropa tagning själv!'], ['Premiere your own movies', 'Ha premiär på dina egna filmer'], ['Mix genres, scripts and stars', 'Blanda genrer, manus och stjärnor'], ['Collect all 90 posters', 'Samla alla 90 affischer'], ['Grow a barn into a film city', 'Gör ladan till en filmstad'], ['Open a studio by the sea', 'Öppna en studio vid havet']];
// Veckans filmtema: tre beställningar [genre, kuliss] och en affischram. ram = fyra toner, motiv = figuren i hörnen (G.temaram).
export const TEMAN = {
  nyar:   { namn: ['Sparkle Week', 'Glitterveckan'], best: [['kostym', 'kostym'], ['musikal', 'musikal'], ['komedi', 'kostym']], ram: [0xfff0a0, 0xf6d050, 0x7a4ca8, 0x3a3568], motiv: 'stjarna' },
  vinter: { namn: ['Snow Week', 'Snöveckan'], best: [['aventyr', 'saga'], ['sport', 'sport'], ['saga', 'saga']], ram: [0xffffff, 0xcfe8f6, 0x5c92bc, 0x3a5c80], motiv: 'flinga' },
  hjarta: { namn: ['Sweetheart Week', 'Hjärtveckan'], best: [['kostym', 'kostym'], ['musikal', 'komedi'], ['saga', 'kostym']], ram: [0xffd6e4, 0xf592b8, 0xc84870, 0x7c2848], motiv: 'hjarta' },
  skratt: { namn: ['Giggle Week', 'Fnissveckan'], best: [['komedi', 'komedi'], ['komedi', 'rysare'], ['musikal', 'komedi']], ram: [0xffe49a, 0xf6a04a, 0xc05c34, 0x7a3424], motiv: 'skratt' },
  sang:   { namn: ['Song Week', 'Sångveckan'], best: [['musikal', 'musikal'], ['musikal', 'western'], ['saga', 'musikal']], ram: [0xe8d0f4, 0xb07ad8, 0x7c4caa, 0x4a2c70], motiv: 'not' },
  djungel:{ namn: ['Jungle Week', 'Djungelveckan'], best: [['aventyr', 'aventyr'], ['deckare', 'aventyr'], ['komedi', 'aventyr']], ram: [0xc8e88a, 0x86c04a, 0x3f7a3a, 0x28502c], motiv: 'blad' },
  rymd:   { namn: ['Moon Week', 'Månveckan'], best: [['rymd', 'rymd'], ['western', 'rymd'], ['musikal', 'rymd']], ram: [0xb8c8f0, 0x6e80cc, 0x343e7c, 0x1e2450], motiv: 'mane' },
  western:{ namn: ['Cactus Week', 'Kaktusveckan'], best: [['western', 'western'], ['aventyr', 'western'], ['kostym', 'western']], ram: [0xf4d8a0, 0xd8a058, 0x9a5c34, 0x5e3620], motiv: 'kaktus' },
  sommar: { namn: ['Summer Cinema', 'Sommarbio'], best: [['sjo', 'sjo'], ['komedi', 'sjo'], ['sport', 'aventyr']], ram: [0xfff4b0, 0xffd048, 0x3eb0c8, 0x24788c], motiv: 'sol' },
  hav:    { namn: ['Seven Seas Week', 'Sju hav-veckan'], best: [['sjo', 'sjo'], ['rysare', 'sjo'], ['musikal', 'sjo']], ram: [0xbce8f4, 0x58b4dc, 0x28709c, 0x184868], motiv: 'ankare' },
  sport:  { namn: ['Sports Week', 'Sportveckan'], best: [['sport', 'sport'], ['hjalte', 'sport'], ['komedi', 'sport']], ram: [0xffc8a8, 0xe8604c, 0xa83830, 0x642024], motiv: 'boll' },
  hjalte: { namn: ['Hero Week', 'Hjälteveckan'], best: [['hjalte', 'hjalte'], ['hjalte', 'komedi'], ['rymd', 'hjalte']], ram: [0xffe070, 0xe84c4c, 0x3d6cb8, 0x233f74], motiv: 'blixt' },
  deckare:{ namn: ['Mystery Week', 'Mysterieveckan'], best: [['deckare', 'deckare'], ['deckare', 'kostym'], ['sjo', 'deckare']], ram: [0xd0dce4, 0x7a98ac, 0x40586c, 0x263644], motiv: 'lupp' },
  rysare: { namn: ['Halloween Week', 'Halloweenveckan'], best: [['rysare', 'rysare'], ['komedi', 'rysare'], ['saga', 'rysare']], ram: [0xffc070, 0xf08030, 0x52307c, 0x2a1840], motiv: 'pumpa' },
  saga:   { namn: ['Fairy Tale Week', 'Sagoveckan'], best: [['saga', 'saga'], ['deckare', 'saga'], ['aventyr', 'saga']], ram: [0xfff0b0, 0xf0c848, 0x4c8a68, 0x2c5444], motiv: 'krona' },
  jul:    { namn: ['Lantern Week', 'Lyktveckan'], best: [['saga', 'kostym'], ['komedi', 'saga'], ['kostym', 'musikal']], ram: [0xffe49a, 0xd84840, 0x2f7a4a, 0x1c4c34], motiv: 'gran' },
};
// årets 52 veckor: högtiderna ligger där de hör hemma, resten blandas
export const TEMAAR = ['nyar', 'vinter', 'deckare', 'skratt', 'vinter', 'hjarta', 'hjarta', 'rymd', 'sang', 'sport', 'western', 'saga', 'djungel', 'skratt', 'hjalte', 'sang', 'deckare', 'djungel', 'hav', 'rymd', 'sport', 'western', 'hav', 'sommar', 'djungel', 'sommar',
  'hav', 'sommar', 'western', 'sommar', 'sport', 'rymd', 'hjalte', 'skratt', 'sang', 'saga', 'deckare', 'hjalte', 'djungel', 'rymd', 'rysare', 'deckare', 'rysare', 'rysare', 'saga', 'skratt', 'sang', 'hjalte', 'jul', 'vinter', 'jul', 'jul'];
