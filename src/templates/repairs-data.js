import cardigan from '../blocks/images/knit-cardigan.svg';
import blanket from '../blocks/images/knit-blanket.svg';
import gloves from '../blocks/images/knit-gloves.svg';
import hat from '../blocks/images/knit-hat.svg';
import socks from '../blocks/images/knit-socks.svg';
import sweater from '../blocks/images/knit-sweater.svg';

// Noor Mends, where someone repairs knitted things next to another job. Noor, the workshop and the people do not exist.
// It is always Monday 11 January 2027, so every date on the page is right.
// The site is in two languages. Every text has both, next to each other, so nobody forgets one.

export const mender = {
  name: 'Noor Visser',
  site: 'Noor Mends',
  address: 'Weaver Lane 8, Utrecht',
  open: { en: 'Wednesday 18:00 to 21:00, Saturday 10:00 to 14:00', nl: 'Woensdag 18.00 tot 21.00 uur, zaterdag 10.00 tot 14.00 uur' },
  phone: '030 555 0118',
  email: 'noor@example.com',
};

/** What can be repaired. `yours` is how a title talks about it. */
export const items = {
  sweater: {
    image: sweater,
    label: { en: 'Sweater', nl: 'Trui' },
    many: { en: 'Sweaters', nl: 'Truien' },
    yours: { en: 'Your sweater', nl: 'Je trui' },
    text: { en: 'Worn elbows, moth holes and cuffs that come apart.', nl: 'Versleten ellebogen, mottengaatjes en boorden die loslaten.' },
  },
  cardigan: {
    image: cardigan,
    label: { en: 'Cardigan', nl: 'Vest' },
    many: { en: 'Cardigans', nl: 'Vesten' },
    yours: { en: 'Your cardigan', nl: 'Je vest' },
    text: { en: 'The same as a sweater, and torn buttonholes too.', nl: 'Net als bij een trui, en ook uitgescheurde knoopsgaten.' },
  },
  socks: {
    image: socks,
    label: { en: 'Socks', nl: 'Sokken' },
    many: { en: 'Socks', nl: 'Sokken' },
    yours: { en: 'Your socks', nl: 'Je sokken' },
    text: { en: 'Heels and toes. One price for the pair.', nl: 'Hielen en tenen. Eén prijs voor het paar.' },
  },
  hat: {
    image: hat,
    label: { en: 'Hat', nl: 'Muts' },
    many: { en: 'Hats and scarves', nl: 'Mutsen en sjaals' },
    yours: { en: 'Your hat', nl: 'Je muts' },
    text: { en: 'Loose threads, holes, and a pompom that fell off.', nl: 'Losse draden, gaten en een pompon die eraf viel.' },
  },
  scarf: { label: { en: 'Scarf', nl: 'Sjaal' }, yours: { en: 'Your scarf', nl: 'Je sjaal' } },
  gloves: {
    image: gloves,
    label: { en: 'Gloves', nl: 'Handschoenen' },
    many: { en: 'Gloves and mittens', nl: 'Handschoenen en wanten' },
    yours: { en: 'Your gloves', nl: 'Je handschoenen' },
    text: { en: 'Open fingertips and worn thumbs.', nl: 'Open vingertoppen en versleten duimen.' },
  },
  blanket: {
    image: blanket,
    label: { en: 'Blanket', nl: 'Deken' },
    many: { en: 'Blankets', nl: 'Dekens' },
    yours: { en: 'Your blanket', nl: 'Je deken' },
    text: { en: 'Squares that let go, and edges that the dog found.', nl: 'Vierkanten die loslaten en randen die de hond heeft gevonden.' },
  },
};

/** `fine` wool needs a thinner needle and more time, so it costs extra. */
export const materials = {
  wool: { label: { en: 'Wool', nl: 'Wol' } },
  merino: { label: { en: 'Merino', nl: 'Merino' } },
  cashmere: { label: { en: 'Cashmere', nl: 'Kasjmier' }, fine: true },
  mohair: { label: { en: 'Mohair', nl: 'Mohair' }, fine: true },
  cotton: { label: { en: 'Cotton', nl: 'Katoen' } },
  acrylic: { label: { en: 'Acrylic', nl: 'Acryl' } },
  unknown: { label: { en: 'Not sure', nl: 'Weet ik niet' } },
};

/** `price` is in cents, and `weeks` is how long it stays with Noor. */
export const sizes = {
  small: {
    name: { en: 'Small repair', nl: 'Kleine reparatie' },
    text: { en: 'One hole up to 2 centimetres, or a loose thread', nl: 'Eén gaatje tot 2 centimeter, of een losse draad' },
    price: 1800,
    weeks: 1,
  },
  big: {
    name: { en: 'Big repair', nl: 'Grote reparatie' },
    text: { en: 'A worn elbow or heel, a big hole, or a new cuff', nl: 'Een versleten elleboog of hiel, een groot gat, of een nieuwe boord' },
    price: 4200,
    weeks: 2,
  },
  full: {
    name: { en: 'Full repair', nl: 'Complete reparatie' },
    text: { en: 'Many holes, or damage in more than one place', nl: 'Veel gaten, of schade op meer dan één plek' },
    price: 9500,
    weeks: 4,
  },
};

export const damages = {
  hole: { size: 'small', label: { en: 'A small hole', nl: 'Een klein gaatje' }, help: { en: 'Up to 2 centimetres, like from a moth.', nl: 'Tot 2 centimeter, bijvoorbeeld van een mot.' } },
  thread: { size: 'small', label: { en: 'A loose thread', nl: 'Een losse draad' }, help: { en: 'It got caught on something.', nl: 'Je bent ergens achter blijven haken.' } },
  worn: { size: 'big', label: { en: 'Worn through, or a big hole', nl: 'Doorgesleten, of een groot gat' }, help: { en: 'Like an elbow, a heel or a thumb.', nl: 'Bijvoorbeeld een elleboog, een hiel of een duim.' } },
  edge: { size: 'big', label: { en: 'An edge that comes apart', nl: 'Een rand die loslaat' }, help: { en: 'A cuff, a collar or a hem.', nl: 'Een boord, een kraag of een zoom.' } },
  many: { size: 'full', label: { en: 'Damage in more places', nl: 'Schade op meer plekken' }, help: { en: 'Like moths that had a good winter.', nl: 'Bijvoorbeeld motten die een goede winter hadden.' } },
  other: { label: { en: 'Something else', nl: 'Iets anders' }, help: { en: 'I look at your photo, and send you a price first.', nl: 'Ik kijk naar je foto en stuur je eerst een prijs.' } },
};

export const looks = {
  hidden: { en: 'You hardly see it', nl: 'Je ziet het bijna niet' },
  seen: { en: 'You may see it, in another colour', nl: 'Je mag het zien, in een andere kleur' },
  noor: { en: 'Noor chooses what fits', nl: 'Noor kiest wat erbij past' },
};

export const fineWool = 800;
export const postage = 990;

/** The Mondays on which Noor starts, and how many places there are. */
export const weeks = [
  { day: '2027-01-18', left: 0 },
  { day: '2027-01-25', left: 1 },
  { day: '2027-02-01', left: 3 },
  { day: '2027-02-08', left: 4 },
  { day: '2027-02-15', left: 4 },
];

const locale = { en: 'en-GB', nl: 'nl-NL' };
const later = (day, days) => {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};
export const date = (day, lang) => new Date(`${day}T12:00:00Z`).toLocaleDateString(locale[lang], { day: 'numeric', month: 'long', timeZone: 'UTC' });
export const inWords = (day, lang) =>
  new Date(`${day}T12:00:00Z`).toLocaleDateString(locale[lang], { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).replace(',', '');
export const money = (cents, lang) => (lang === 'nl' ? `€\u00a0${(cents / 100).toFixed(2).replace('.', ',')}` : `€${(cents / 100).toFixed(2)}`);
export const howLong = (count, lang) => (lang === 'nl' ? `${count} ${count === 1 ? 'week' : 'weken'}` : `${count} ${count === 1 ? 'week' : 'weeks'}`);

/** What it costs, and when it is back. With the post it takes one day after the weekend. If you pick it up, it is the Saturday before. */
export const plan = ({ damage, material, send, week }) => {
  const size = sizes[damages[damage]?.size];
  if (!size) return null;
  const fine = materials[material]?.fine ? fineWool : 0;
  const sending = send === 'post' ? postage : 0;
  return { size, fine, sending, total: size.price + fine + sending, back: week && later(week, size.weeks * 7 + (send === 'bring' ? -2 : 1)) };
};

/** What Noor already repaired for Mia, with a report. */
export const cardiganRepair = {
  code: 'NM-1027',
  item: 'cardigan',
  material: 'merino',
  damage: 'worn',
  look: 'seen',
  send: 'post',
  week: '2026-12-07',
  done: true,
};

export const mia = { name: 'Mia Chen', email: 'mia.chen@example.com', phone: '', street: 'Lime Street 12', postcode: '1234 AB', city: 'Amsterdam' };

export const questions = [
  {
    ask: { en: 'What if I do not know what it is made of?', nl: 'Wat als ik niet weet waar het van gemaakt is?' },
    answer: {
      en: 'Choose “Not sure”. Most of the time there is a label in the side seam. If there is none, I can feel it as soon as I have it. If it is cashmere or mohair, I tell you before I start, because that costs extra.',
      nl: 'Kies “Weet ik niet”. Meestal zit er een label in de zijnaad. Is dat er niet, dan voel ik het zodra ik het in handen heb. Is het kasjmier of mohair, dan hoor je dat voordat ik begin, want dat kost extra.',
    },
  },
  {
    ask: { en: 'Do I have to wash it first?', nl: 'Moet ik het eerst wassen?' },
    answer: {
      en: 'No. I wash everything by hand after the repair, so it comes back clean. Do shake out the sand and empty the pockets.',
      nl: 'Nee. Ik was alles met de hand na de reparatie, dus je krijgt het schoon terug. Klop wel het zand eruit en maak de zakken leeg.',
    },
  },
  {
    ask: { en: 'Will I see the repair?', nl: 'Zie ik de reparatie straks nog?' },
    answer: {
      en: 'You choose. I look for yarn in the same colour, and then you only find it if you know where to look. On something old or faded, a small difference stays. Or make it something to be proud of, in another colour.',
      nl: 'Dat kies je zelf. Ik zoek garen in dezelfde kleur, en dan vind je het alleen als je weet waar je moet kijken. Bij iets ouds of verschotens blijft er een klein verschil. Of maak er iets moois van, in een andere kleur.',
    },
  },
  {
    ask: { en: 'What if it is more work than I thought?', nl: 'Wat als het meer werk is dan ik dacht?' },
    answer: {
      en: 'Then I send you a photo and a new price, and I wait for your answer. If you say no, you only pay for the sending.',
      nl: 'Dan stuur ik je een foto en een nieuwe prijs, en ik wacht op je antwoord. Zeg je nee, dan betaal je alleen het versturen.',
    },
  },
  {
    ask: { en: 'What if the repair comes loose again?', nl: 'Wat als de reparatie weer loslaat?' },
    answer: {
      en: 'Send it back within six months, and I do it again for free. A new hole next to it is a new repair.',
      nl: 'Stuur het binnen zes maanden terug, dan doe ik het gratis opnieuw. Een nieuw gat ernaast is een nieuwe reparatie.',
    },
  },
  {
    ask: { en: 'Is there something you do not repair?', nl: 'Is er iets wat je niet repareert?' },
    answer: {
      en: 'Woven things, like jeans and shirts, and zips. Knitted is my thing. If you can see small V shapes in it, it is knitted.',
      nl: 'Geweven spullen, zoals spijkerbroeken en overhemden, en ritsen. Breiwerk is mijn ding. Zie je kleine V’tjes, dan is het gebreid.',
    },
  },
];
