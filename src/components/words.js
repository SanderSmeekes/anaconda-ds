// The words that a component says by itself, like "Optional" or "Close". Everything else comes from the page.
// A component takes the language from the nearest `lang`, the same as the browser does, so there is no property for it.

const en = {
  locale: 'en-GB',
  add: 'One more',
  added: (names) => `Added: ${names}`,
  all: 'All',
  amount: (example) => `Write only the amount, like ${example}.`,
  atLeast: (count) => `Use at least ${count} characters.`,
  breadcrumb: 'Breadcrumb',
  carousel: 'carousel',
  check: 'Check this box to go on.',
  chooseAnother: 'Choose another file',
  chooseFile: 'Choose a file',
  chooseFiles: 'Choose files',
  chooseOne: 'Choose one option.',
  chooseSome: 'Choose at least one.',
  clear: 'Clear',
  close: 'Close',
  done: 'Done',
  dropFile: 'Drop a file here, or',
  dropFiles: 'Drop files here, or',
  earlier: (day) => `Choose ${day} or earlier.`,
  email: 'Enter a full email address, like robin@example.com.',
  files: 'Files',
  fillIn: 'Fill in this field.',
  fromSite: (site) => `This comes from ${site}. If you show it, they can see that you were here.`,
  hidePassword: 'Hide password',
  image: 'an image',
  later: (day) => `Choose ${day} or later.`,
  less: 'One less',
  loading: (name) => `Loading ${name}`,
  main: 'Main',
  menu: 'Menu',
  needFile: 'Choose a file.',
  next: 'Next',
  nothingFound: (typed) => `Nothing found for “${typed}”`,
  oneFile: (name) => `You can add one file. We took “${name}”.`,
  optional: 'Optional',
  picture: (now, all) => `Picture ${now} of ${all}`,
  place: (now, all) => `${now} of ${all}`,
  previous: 'Previous',
  results: (count) => (count === 1 ? '1 result' : `${count} results`),
  searching: 'Searching',
  send: 'Send',
  show: 'Show it',
  showPassword: 'Show password',
  sortBy: 'Sort by',
  sound: 'a sound',
  step: (now, all) => `Step ${now} of ${all}`,
  stop: 'Stop',
  takeOut: (name) => `Take out ${name}`,
  takeItOut: 'Take it out',
  takenOut: (name) => `Taken out: ${name}`,
  tooBig: (name, size, max) => `“${name}” is ${size}. Choose a file up to ${max} MB.`,
  tryAnother: 'Try another word, or fewer letters.',
  video: 'a video',
  wrongKind: (name, kinds) => `We cannot use “${name}”. Choose ${kinds}.`,
};

const nl = {
  locale: 'nl-NL',
  add: 'Eén meer',
  added: (names) => `Toegevoegd: ${names}`,
  all: 'Alles',
  amount: (example) => `Vul alleen het bedrag in, zoals ${example}.`,
  atLeast: (count) => `Gebruik minstens ${count} tekens.`,
  breadcrumb: 'Kruimelpad',
  carousel: 'carrousel',
  check: 'Vink dit aan om verder te gaan.',
  chooseAnother: 'Kies een ander bestand',
  chooseFile: 'Kies een bestand',
  chooseFiles: 'Kies bestanden',
  chooseOne: 'Kies een optie.',
  chooseSome: 'Kies er minstens één.',
  clear: 'Wissen',
  close: 'Sluiten',
  done: 'Klaar',
  dropFile: 'Sleep een bestand hierheen, of',
  dropFiles: 'Sleep bestanden hierheen, of',
  earlier: (day) => `Kies ${day} of eerder.`,
  email: 'Vul een volledig e-mailadres in, zoals robin@example.com.',
  files: 'Bestanden',
  fillIn: 'Vul dit veld in.',
  fromSite: (site) => `Dit komt van ${site}. Als je het laat zien, kunnen zij zien dat je hier was.`,
  hidePassword: 'Verberg wachtwoord',
  image: 'een afbeelding',
  later: (day) => `Kies ${day} of later.`,
  less: 'Eén minder',
  loading: (name) => `${name} wordt geladen`,
  main: 'Hoofdmenu',
  menu: 'Menu',
  needFile: 'Kies een bestand.',
  next: 'Volgende',
  nothingFound: (typed) => `Niets gevonden voor “${typed}”`,
  oneFile: (name) => `Je kunt één bestand toevoegen. We hebben “${name}” genomen.`,
  optional: 'Optioneel',
  picture: (now, all) => `Afbeelding ${now} van ${all}`,
  place: (now, all) => `${now} van ${all}`,
  previous: 'Vorige',
  results: (count) => (count === 1 ? '1 resultaat' : `${count} resultaten`),
  searching: 'Aan het zoeken',
  send: 'Verstuur',
  show: 'Laat zien',
  showPassword: 'Toon wachtwoord',
  sortBy: 'Sorteer op',
  sound: 'een geluid',
  step: (now, all) => `Stap ${now} van ${all}`,
  stop: 'Stop',
  takeOut: (name) => `Haal ${name} weg`,
  takeItOut: 'Haal weg',
  takenOut: (name) => `Weggehaald: ${name}`,
  tooBig: (name, size, max) => `“${name}” is ${size}. Kies een bestand tot ${max} MB.`,
  tryAnother: 'Probeer een ander woord, of minder letters.',
  video: 'een video',
  wrongKind: (name, kinds) => `We kunnen “${name}” niet gebruiken. Kies ${kinds}.`,
};

/** All languages that the components know. */
export const languages = { en, nl };

const hosts = new Set();
const update = () => hosts.forEach((host) => host.requestUpdate());
let watcher;

/** Adds a language, like `addLanguage('de', { locale: 'de-DE', optional: 'Optional', … })`. A word that is not in it stays in English. */
export const addLanguage = (name, words) => {
  languages[name] = { ...en, ...words };
  update();
};

// A component can be inside another one, and then the `lang` is on the page around both.
const langOf = (element) => {
  for (let at = element; at; at = at.getRootNode().host) {
    const found = at.closest('[lang]');
    if (found) return found.lang;
  }
  return '';
};

/** Gives a component the words in the language of the page, and draws it again if that language changes. */
export class Language {
  constructor(host) {
    this.host = host;
    host.addController(this);
  }

  /** Without a `lang`, or with a language that we do not have, it is English. "nl-BE" is Dutch too. */
  get words() {
    const lang = langOf(this.host).toLowerCase();
    return languages[lang] ?? languages[lang.split('-')[0]] ?? en;
  }

  hostConnected() {
    hosts.add(this.host);
    // It can be in another place now, with another language.
    this.host.requestUpdate();
    if (watcher) return;
    watcher = new MutationObserver(update);
    watcher.observe(document, { attributes: true, attributeFilter: ['lang'], subtree: true });
  }

  hostDisconnected() {
    hosts.delete(this.host);
  }
}
