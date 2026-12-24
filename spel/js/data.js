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
export const GENREORDNING = ['komedi', 'aventyr', 'rymd', 'kostym', 'rysare', 'sport', 'deckare', 'sjo', 'western', 'musikal', 'saga', 'hjalte'];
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
  dotty:   { namn: 'Dotty Plum', ratt: 'komedi', nara: 'musikal', drom: 'saga', kop: true },
};
export const SKADISORDNING = Object.keys(SKADIS).filter((k) => !SKADIS[k].kop);
export const PRYLAR = {
  rals: ['Camera rails', 'Kameraräls'], vind: ['Wind machine', 'Vindmaskin'], rok: ['Smoke machine', 'Rökmaskin'], stunt: ['Stunt track', 'Stuntbana'], regn: ['Rain machine', 'Regnmaskin'], tank: ['Water tank', 'Vattentank'],
  kran: ['Camera crane', 'Kamerakran'], gata: ['Backlot street', 'Utomhusgata'], orkester: ['Orchestra pit', 'Orkesterdike'], drake: ['Dragon puppet', 'Drakdocka'], gronduk: ['Green screen', 'Grön duk'], fontan: ['Star fountain', 'Stjärnfontän'],
};
export const SPARNAMN = {
  kamera: ['Camera', 'Kamera'], lampor: ['Lamps', 'Lampor'], ljud: ['Sound boom', 'Ljudbom'], loge: ['Dressing room', 'Loge'], kostym: ['Costume rack', 'Kostymställ'],
  smink: ['Make-up table', 'Sminkbord'], klipp: ['Editing desk', 'Klippbord'], biograf: ['Barn cinema', 'Ladbiografen'], fika: ['Snack cart', 'Fikavagn'], tavla: ['Billboard', 'Reklamtavla'],
};
export const LANGDNAMN = { kort: ['Short', 'Kortfilm'], mellan: ['Featurette', 'Novellfilm'], lang: ['Feature', 'Långfilm'], episk: ['Epic', 'Episk film'], stor: ['Blockbuster', 'Storfilm'] };
export const NIVANAMN = [['Borrowed barn', 'Lånade ladan'], ['Barn studio', 'Ladstudion'], ['Village studio', 'Bystudion'], ['Picture house', 'Filmhuset'], ['Valley pictures', 'Dalens film'],
  ['Big stage', 'Stora scenen'], ['Star studio', 'Stjärnstudion'], ['Silver lot', 'Silverstudion'], ['Golden lot', 'Guldstudion'], ['Film city', 'Filmstaden']];
export const STILNAMN = { neon: ['Neon', 'Neon'], guld: ['Gold', 'Guld'], vinter: ['Winter', 'Vinter'], retro: ['Silent era', 'Stumfilm'], sommar: ['Summer', 'Sommar'], natt: ['Midnight', 'Midnatt'], drom: ['Dream', 'Dröm'], galax: ['Galaxy', 'Galax'], monster: ['Monster', 'Monster'] };
// rubrikerna på App Store-bilderna (K27, tools/storebilder.cjs)
export const BUTIKSRUBRIKER = [['Call the takes yourself!', 'Ropa tagning själv!'], ['Premiere your own movies', 'Ha premiär på dina egna filmer'], ['Mix genres, scripts and stars', 'Blanda genrer, manus och stjärnor'], ['Collect all 60 posters', 'Samla alla 60 affischer'], ['Grow a barn into a film city', 'Gör ladan till en filmstad']];
