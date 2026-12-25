// Dalbladets recensioner efter premiären. Raden beror på genren, kulissen och betyget; samma film får samma rad.
// {0} = filmens titel, {1} = huvudrollen.
import * as M from './studio.js';
import { GENRER, GENREORDNING, SKADIS } from './data.js';
import { L } from './i18n.js';
// udda kuliss: en rad per kuliss, om allt som inte hör hemma där
const UDDA = {
  komedi: ['Nobody explained the diner. The pancakes stole every scene.', 'Ingen förklarade kaféet. Pannkakorna stal varje scen.'],
  aventyr: ['Why a jungle? We still have leaves in our popcorn.', 'Varför en djungel? Det är fortfarande löv i popcornen.'],
  rymd: ['It takes place on the moon for no reason at all. Bravo.', 'Den utspelar sig på månen helt utan anledning. Bravo.'],
  kostym: ['Suddenly everyone is in a ballroom. Nobody is dressed for it.', 'Plötsligt är alla i en balsal. Ingen är klädd för det.'],
  rysare: ['The haunted house was the friendliest one in the film.', 'Spökhuset var den trevligaste i hela filmen.'],
  sport: ['Forty thousand seats in the arena, and one confused {1}.', 'Fyrtiotusen platser på arenan och en förvirrad {1}.'],
  deckare: ['It rained from start to finish. My umbrella gives it a ten.', 'Det regnade från början till slut. Mitt paraply ger den en tia.'],
  sjo: ['Half the audience got seasick. The other half was a parrot.', 'Halva publiken blev sjösjuk. Andra halvan var en papegoja.'],
  western: ['The tumbleweed had more lines than {1}.', 'Den rullande busken hade fler repliker än {1}.'],
  musikal: ['Somebody forgot to tell the cast that there was a stage.', 'Någon glömde berätta för skådespelarna att de stod på en scen.'],
  saga: ['A castle, a dragon and no explanation. Our editor cried.', 'Ett slott, en drake och ingen förklaring. Redaktören grät.'],
  hjalte: ['Everything happens on a rooftop. Hold on to your hat.', 'Allt händer på ett hustak. Håll i hatten.'],
  undervatten: ['Everyone was under water. I held my breath to be polite.', 'Alla var under vattnet. Jag höll andan för att vara artig.'],
  mat: ['Set in a kitchen, for reasons unknown. I left hungry.', 'Den utspelar sig i ett kök, oklart varför. Jag gick hem hungrig.'],
  cirkus: ['There was a circus tent in the way of the whole plot.', 'Ett cirkustält stod i vägen för hela handlingen.'],
  dino: ['A volcano in the background, and nobody mentioned it.', 'En vulkan i bakgrunden, och ingen sa något om den.'],
  agent: ['The base was so secret that {1} got lost in it.', 'Basen var så hemlig att {1} gick vilse i den.'],
  robot: ['The robots in the background acted best. Beep.', 'Robotarna i bakgrunden spelade bäst. Pip.'],
};
// rätt kuliss och bra betyg: en rad per genre
const BRA = {
  komedi: ['I laughed so hard that my hat fell into the soup.', 'Jag skrattade så att hatten föll i soppan.'],
  aventyr: ['I got lost on the way home and enjoyed every step.', 'Jag gick vilse på vägen hem och njöt av varje steg.'],
  rymd: ['Out of this world, and back in time for supper.', 'Helt utomjordisk, och hemma lagom till kvällsmaten.'],
  kostym: ['So elegant that I bowed to the ticket machine.', 'Så elegant att jag bugade för biljettautomaten.'],
  rysare: ['I watched it through my scarf. Twice.', 'Jag såg den genom halsduken. Två gånger.'],
  sport: ['I was out of breath, and I was sitting down.', 'Jag blev andfådd, och då satt jag ner.'],
  deckare: ['I suspected everyone, even the man selling popcorn.', 'Jag misstänkte alla, även han som sålde popcorn.'],
  sjo: ['Salty, windy and wonderful. Bring dry socks.', 'Salt, blåsigt och underbart. Ta med torra strumpor.'],
  western: ['I walked out slowly, with my thumbs in my belt.', 'Jag gick ut långsamt, med tummarna i bältet.'],
  musikal: ['I sang all the way home. My neighbours have moved.', 'Jag sjöng hela vägen hem. Grannarna har flyttat.'],
  saga: ['And they all lived happily ever after, me too.', 'Och så levde de lyckliga i alla sina dagar, jag också.'],
  hjalte: ['I tied a towel around my neck and ran home.', 'Jag knöt en handduk runt halsen och sprang hem.'],
  undervatten: ['Deep, blue and lovely. My shoes are still wet.', 'Djup, blå och ljuvlig. Mina skor är fortfarande blöta.'],
  mat: ['I ate my ticket and asked for seconds.', 'Jag åt upp biljetten och bad om en till.'],
  cirkus: ['I tried to juggle on the way home. Sorry about the eggs.', 'Jag försökte jonglera på vägen hem. Förlåt för äggen.'],
  dino: ['A film with real bite. I roared along.', 'En film med riktigt bett. Jag vrålade med.'],
  agent: ['I cannot say how good it was. It is a secret.', 'Jag får inte säga hur bra den var. Det är hemligt.'],
  robot: ['I came as a critic and left as a robot. Beep beep.', 'Jag kom som recensent och gick hem som robot. Pip pip.'],
};
const LAG = [['The best part was the ice cream afterwards.', 'Bäst var glassen efteråt.'], ['{1} tried. So did my chair.', '{1} försökte. Det gjorde stolen också.'], ['I have seen paint dry with more plot.', 'Jag har sett färg torka med bättre handling.'], ['Klappa the dog slept through it. Wise dog.', 'Hunden Klappa sov sig igenom den. Klok hund.']];
const MELLAN = [['Nice, a bit wobbly, and somebody waved at the camera.', 'Trevlig, lite vinglig, och någon vinkade till kameran.'], ['{1} was good. The microphone was also in it.', '{1} var bra. Mikrofonen var också med.'], ['I would see it again, if it rains.', 'Jag ser gärna om den, om det regnar.'], ['Almost great. The ending came just before the coffee.', 'Nästan lysande. Slutet kom strax före kaffet.']];
const TOPP = [['A masterpiece! They had to carry me out, clapping.', 'Ett mästerverk! De fick bära ut mig, applåderande.'], ['Five stars. I asked for a sixth, but the printer said no.', 'Fem stjärnor. Jag bad om en sjätte, men tryckeriet sa nej.'], ['{1} was so good that the statue on the square cried.', '{1} var så bra att statyn på torget grät.']];
export function recension(f, b) {
  const s = SKADIS[f.stjarna].namn, n = GENREORDNING.indexOf(f.genre) * 5 + f.manus + GENREORDNING.indexOf(f.kuliss) * 3, q = M.passar(f.genre, f.kuliss, f.stjarna);
  const t = q.k === 0 ? UDDA[f.kuliss] : b >= 5 ? TOPP[n % 3] : b >= 4 ? BRA[f.genre] : b >= 2.5 ? MELLAN[n % 4] : LAG[n % 4]; return '«' + L(t, L(GENRER[f.genre].manus[f.manus]), s) + '»';
}
