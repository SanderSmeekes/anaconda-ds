import { html, nothing, render } from 'lit';
import '../index.js';
import after from '../blocks/images/knit-after.svg';
import before from '../blocks/images/knit-before.svg';
import mended from '../blocks/images/knit-mended.svg';
import { photoOf } from '../blocks/images/people.js';
import { goTo, send } from '../templates/commonroom.js';
import { cardiganRepair, damages, date, fineWool, howLong, inWords, items, looks, materials, mender, mia, money, plan, postage, questions, sizes, weeks } from './repairs-data.js';
import './repairs.css';

// Noor Mends, the site of someone who repairs knitted things. You see what it costs, book a repair, and get a report when it is done.
// Every page is a function that draws the same object, `state`. `state.lang` is the language, and `say(state)` chooses the right words.

const say = ({ lang }) => (en, nl) => (lang === 'nl' ? nl : en);
const pick = ({ lang }) => (words) => words[lang];

const emptyForm = () => ({ item: '', material: '', damage: '', look: '', note: '', photos: [], week: '', send: '', name: '', email: '', phone: '', street: '', postcode: '', city: '' });

/** Everything that the site knows. `form` is what someone fills in now, and `repairs` is what is already booked. */
export const newState = (start) => ({ lang: 'en', page: 'home', user: null, form: emptyForm(), repairs: [], current: '', asked: '', ...start });

/** Someone who is logged in, and has one repair that is done. */
export const miaState = (start) => newState({ user: mia, repairs: [cardiganRepair], ...start });

const filled = { item: 'sweater', material: 'cashmere', damage: 'worn', look: 'hidden', week: '2027-01-25', send: 'post' };
/** Someone who is in the middle of booking. */
export const bookingState = (start) => newState({ form: { ...emptyForm(), ...filled }, ...start });
/** Someone who just booked. */
export const bookedState = () => newState({ repairs: [{ ...emptyForm(), ...filled, ...mia, code: 'NM-1042' }], current: 'NM-1042' });

/* Going around on the site */

// With the back button of the browser, someone can come back to a step after it is sent, or to a repair that is cancelled.
const possible = ({ form, repairs, current }, name) => {
  if (name === 'repair' && !repairs.some(({ code }) => code === current)) return 'home';
  if (['damage', 'when', 'details'].includes(name) && !(form.item && form.material)) return 'knit';
  if (['when', 'details'].includes(name) && !plan(form)) return 'damage';
  return name === 'details' && !(form.week && form.send) ? 'when' : name;
};

/** Draws one page of the site. */
export const draw = (state, name) => {
  state.page = possible(state, name);
  return pages[state.page](state);
};
const go = (element, state, name) => goTo(element, () => draw(state, name), `#${name}`);
const rootOf = (element) => element.closest('.repairs').parentElement;
const redraw = (element, state) => render(draw(state, state.page), rootOf(element));

/** The page that a link like #prices goes to. A link like #book-socks starts a repair with socks. */
export const open = (state, name) => {
  if (name.startsWith('book')) {
    const item = name.slice('book-'.length);
    if (items[item]) state.form.item = item;
    return 'knit';
  }
  if (name.startsWith('NM-')) {
    const found = state.repairs.find(({ code }) => code === name);
    if (!found) return undefined;
    state.current = name;
    return found.done ? 'report' : 'repair';
  }
  return Object.hasOwn(links, name) ? name : undefined;
};

const follow = (state) => (event) => {
  const { currentTarget, button, metaKey, ctrlKey, shiftKey } = event;
  if (event.defaultPrevented || button || metaKey || ctrlKey || shiftKey) return;
  const address = event.composedPath().find(({ localName }) => localName === 'a')?.getAttribute('href');
  if (!address?.startsWith('#')) return;
  event.preventDefault();
  const name = open(state, address.slice(1));
  if (name) go(currentTarget, state, name);
};

/* The frame of every page */

const languages = { en: 'English', nl: 'Nederlands' };

// The button shows the letters of the language, so its name starts with them.
const languageMenu = (state) => {
  const t = say(state);
  const change = (lang) => ({ currentTarget }) => {
    state.lang = lang;
    redraw(currentTarget, state);
  };
  return html`
    <ana-menu slot="actions" label=${`${state.lang.toUpperCase()}, ${t('language', 'taal')}`} heading=${t('Language', 'Taal')} help=${t('Now in English', 'Nu in het Nederlands')}>
      <span slot="button" class="ana-text-sm-semibold" aria-hidden="true">${state.lang.toUpperCase()}</span>
      ${Object.entries(languages).map(([lang, name]) => html`<ana-menu-item lang=${lang} label=${name} @click=${change(lang)}></ana-menu-item>`)}
    </ana-menu>
  `;
};

const accountMenu = (state) => {
  const t = say(state);
  const { name, email } = state.user;
  const photo = photoOf(name);
  const words = name.split(' ');
  const letters = `${words[0][0]}${words.length > 1 ? words.at(-1)[0] : ''}`;
  const account = t('Your account', 'Je account');
  const logOut = ({ currentTarget }) => {
    Object.assign(state, newState({ lang: state.lang }));
    go(currentTarget, state, 'home');
  };
  return html`
    <ana-menu slot="account" label=${photo ? `${account}, ${name}` : `${letters}, ${account}, ${name}`} heading=${name} help=${email}>
      <ana-avatar slot="button" label=${name} src=${photo} size="sm"></ana-avatar>
      <ana-menu-item label=${t('My repairs', 'Mijn reparaties')} icon="file" href="#mine"></ana-menu-item>
      <ana-menu-item label=${t('Log out', 'Uitloggen')} icon="leave" separate @click=${logOut}></ana-menu-item>
    </ana-menu>
  `;
};

/** In a task, the header has no links, so nobody leaves by accident. */
const shell = (state, content, task = false) => {
  const t = say(state);
  const link = (name, label) => html`<ana-nav-item slot="links" label=${label} href=${`#${name}`} ?here=${state.page === name}></ana-nav-item>`;
  return html`
    <div class="commonroom repairs" lang=${state.lang} @click=${follow(state)}>
      <ana-app-header brand=${mender.site} href="#home">
        ${task ? nothing : [link('prices', t('Prices', 'Prijzen')), link('how', t('How it works', 'Zo werkt het')), link('about', t('About Noor', 'Over Noor'))]}
        ${languageMenu(state)}
        ${state.user
          ? accountMenu(state)
          : task
            ? nothing
            : html`<ana-button slot="actions" size="sm" variant="secondary" @click=${({ currentTarget }) => go(currentTarget, state, 'log-in')}>${t('Log in', 'Inloggen')}</ana-button>`}
      </ana-app-header>
      <main>${content}</main>
      <p class="hidden" role="status">${t('The site is in English', 'De site is in het Nederlands')}</p>
    </div>
  `;
};

const title = (words, help) => html`
  <div class="title text">
    <h1 class="ana-text-3xl-semibold" tabindex="-1">${words}</h1>
    ${help ? html`<p class="ana-text-lg-regular muted">${help}</p>` : nothing}
  </div>
`;

const bookButton = (state, variant = 'primary') => html`
  <ana-button variant=${variant} @click=${({ currentTarget }) => go(currentTarget, state, 'knit')}>${say(state)('Book a repair', 'Boek een reparatie')}</ana-button>
`;

/* The pages to read */

const homePage = (state) => {
  const t = say(state);
  const w = pick(state);
  const from = money(sizes.small.price, state.lang);
  return shell(state, html`
    <div class="long">
      <div class="hero">
        <div class="hero-text">
          <div class="title">
            <h1 class="ana-text-3xl-semibold" tabindex="-1">${t('A hole in your favourite sweater? I knit it closed.', 'Een gat in je lievelingstrui? Ik brei het dicht.')}</h1>
            <p class="ana-text-lg-regular muted">
              ${t(
                `I am Noor, and I repair knitted things at my kitchen table in Utrecht. From ${from}, done in one to four weeks, and always washed.`,
                `Ik ben Noor en ik repareer breiwerk aan mijn keukentafel in Utrecht. Vanaf ${from}, klaar in één tot vier weken, en altijd gewassen.`,
              )}
            </p>
          </div>
          <div class="row">
            ${bookButton(state)}
            <a class="ana-link ana-text-md-semibold" href="#prices">${t('See all prices', 'Bekijk alle prijzen')}</a>
          </div>
        </div>
        <ana-media><img src=${mended} alt=${t('Drawing of a blue sweater with two repaired spots, in pink and yellow', 'Tekening van een blauwe trui met twee gerepareerde plekken, in roze en geel')} /></ana-media>
      </div>

      <section class="section" aria-labelledby="what">
        <h2 class="ana-text-2xl-semibold" id="what">${t('What I repair', 'Wat ik repareer')}</h2>
        <div class="panels projects">
          ${Object.entries(items)
            .filter(([, { image }]) => image)
            .map(
              ([id, { image, many, text }]) => html`
                <ana-card>
                  <img slot="media" src=${image} alt="" />
                  <h3 slot="heading"><a class="ana-link ana-link-card" href=${`#book-${id}`}>${w(many)}</a></h3>
                  <p>${w(text)}</p>
                </ana-card>
              `,
            )}
        </div>
      </section>

      <section class="section" aria-labelledby="steps">
        <h2 class="ana-text-2xl-semibold" id="steps">${t('From hole to whole', 'Van gat tot gaaf')}</h2>
        <div class="panels">
          <ana-card>
            <h3 slot="heading">${t('How it works', 'Zo werkt het')}</h3>
            <div class="ana-prose">
              <ol>
                <li>${t('Tell me what is broken. You see the price right away.', 'Vertel me wat er kapot is. Je ziet meteen de prijs.')}</li>
                <li>${t('Choose a week, and send it or bring it.', 'Kies een week, en stuur het op of breng het langs.')}</li>
                <li>${t('I repair it, and wash it by hand.', 'Ik repareer het en was het met de hand.')}</li>
                <li>${t('You get it back, with a report of what I did.', 'Je krijgt het terug, met een verslag van wat ik heb gedaan.')}</li>
              </ol>
            </div>
            <p><a class="ana-link" href="#how">${t('Read how to send it', 'Lees hoe je het opstuurt')}</a></p>
          </ana-card>
          <ana-card>
            <h3 slot="heading">${t('Who is Noor?', 'Wie is Noor?')}</h3>
            <ana-list-item>
              <ana-avatar slot="start" size="lg" label=${mender.name} src=${photoOf(mender.name)} aria-hidden="true"></ana-avatar>
              <p class="ana-text-md-semibold">${mender.name}</p>
              <p class="ana-text-sm-regular muted">${t('Developer by day, mender by night', 'Overdag developer, ’s avonds mender')}</p>
            </ana-list-item>
            <p>
              ${t(
                'My grandmother taught me to knit when I was eight. Now I take four pieces a week, next to my job, because throwing away a good sweater hurts.',
                'Mijn oma leerde me breien toen ik acht was. Nu doe ik vier stuks per week, naast mijn baan, want een goede trui weggooien doet pijn.',
              )}
            </p>
            <p><a class="ana-link" href="#about">${t('Read more about Noor', 'Lees meer over Noor')}</a></p>
          </ana-card>
        </div>
      </section>

      <section class="section text" aria-labelledby="questions">
        <h2 class="ana-text-2xl-semibold" id="questions">${t('Questions that people ask', 'Vragen die mensen stellen')}</h2>
        <ana-card>
          <ana-accordion>
            ${questions.map(
              ({ ask, answer }) => html`
                <ana-accordion-item>
                  <h3 slot="heading">${w(ask)}</h3>
                  <p>${w(answer)}</p>
                </ana-accordion-item>
              `,
            )}
          </ana-accordion>
        </ana-card>
        <p class="ana-text-md-regular">${t('Is your question not here?', 'Staat je vraag er niet bij?')} <a class="ana-link" href="#contact">${t('Ask Noor', 'Vraag het Noor')}</a></p>
      </section>
    </div>
  `);
};

const pricesPage = (state) => {
  const t = say(state);
  const w = pick(state);
  const { lang } = state;
  const columns = [t('Repair', 'Reparatie'), t('For', 'Voor'), t('How long', 'Hoelang'), t('Price', 'Prijs')];
  const row = (name, text, time, price) => html`
    <tr>
      <th scope="row" class="ana-text-md-semibold">${name}</th>
      <td data-label=${columns[1]}>${text}</td>
      <td data-label=${columns[2]}>${time}</td>
      <td data-label=${columns[3]} class="ana-table-number">${price}</td>
    </tr>
  `;
  return shell(state, html`
    ${title(t('What a repair costs', 'Wat een reparatie kost'), t('One price for one piece. A pair of socks or gloves counts as one.', 'Eén prijs per stuk. Een paar sokken of handschoenen telt als één.'))}
    <ana-table label=${t('Prices of repairs', 'Prijzen van reparaties')}>
      <table>
        <thead>
          <tr>${columns.map((name, index) => html`<th scope="col" class=${index === 3 ? 'ana-table-number' : ''}>${name}</th>`)}</tr>
        </thead>
        <tbody>
          ${Object.values(sizes).map((size) => row(w(size.name), w(size.text), howLong(size.weeks, lang), money(size.price, lang)))}
          ${row(
            t('Something special', 'Iets bijzonders'),
            t('Anything else, like a new sleeve or another size', 'Al het andere, zoals een nieuwe mouw of een andere maat'),
            t('We agree on it', 'In overleg'),
            t('After a photo', 'Na een foto'),
          )}
        </tbody>
      </table>
    </ana-table>
    <div class="row">
      ${bookButton(state)}
      <a class="ana-link ana-text-md-semibold" href="#contact">${t('Ask for something special', 'Vraag iets bijzonders aan')}</a>
    </div>
    <div class="panels">
      <ana-card>
        <h2 slot="heading">${t('Always in the price', 'Altijd bij de prijs')}</h2>
        <ana-list>
          ${[
            [t('Washed by hand', 'Met de hand gewassen'), t('With wool soap, and dried flat.', 'Met wolwasmiddel, en liggend gedroogd.')],
            [t('A report with photos', 'Een verslag met foto’s'), t('What I did, which yarn I used, and how to look after it.', 'Wat ik deed, welk garen ik gebruikte en hoe je het verzorgt.')],
            [t('Six months to come back', 'Zes maanden garantie'), t('If the repair comes loose, I do it again for free.', 'Laat de reparatie los, dan doe ik het gratis opnieuw.')],
          ].map(
            ([name, text]) => html`
              <ana-list-item>
                <ana-icon slot="start" icon="check"></ana-icon>
                <p class="ana-text-md-semibold">${name}</p>
                <p class="ana-text-sm-regular muted">${text}</p>
              </ana-list-item>
            `,
          )}
        </ana-list>
      </ana-card>
      <ana-card>
        <h2 slot="heading">${t('What can come on top', 'Wat er nog bij kan komen')}</h2>
        <ana-facts>
          <ana-fact label=${t('Cashmere or mohair', 'Kasjmier of mohair')}>${money(fineWool, lang)}</ana-fact>
          <ana-fact label=${t('Post, there and back', 'Post, heen en terug')}>${money(postage, lang)}</ana-fact>
          <ana-fact label=${t('Bring it yourself', 'Zelf langsbrengen')}>${t('Free', 'Gratis')}</ana-fact>
        </ana-facts>
        <p>
          ${t(
            'You pay when it is done, before I send it back. If it turns out to be more work, I ask you first.',
            'Je betaalt als het klaar is, voordat ik het terugstuur. Blijkt het meer werk, dan vraag ik het je eerst.',
          )}
        </p>
      </ana-card>
    </div>
  `);
};

/** How to pack it. On the page How it works, and again after you book. */
const packing = (t, code) => html`
  <ol>
    <li>${t('Put it in a plastic bag, so it stays dry. You do not have to wash it.', 'Doe het in een plastic zak, dan blijft het droog. Wassen hoeft niet.')}</li>
    <li>
      ${code
        ? t(`Write ${code} on a piece of paper, and put it in the bag.`, `Schrijf ${code} op een briefje en doe dat in de zak.`)
        : t('Put a note in the bag with the number of your repair.', 'Doe een briefje in de zak met het nummer van je reparatie.')}
    </li>
    <li>${t('Put the bag in a box or a strong envelope.', 'Doe de zak in een doos of een stevige envelop.')}</li>
    <li>${t('Stick on the label from your email, and take it to a parcel point.', 'Plak het label uit je e-mail erop en breng het naar een pakketpunt.')}</li>
  </ol>
`;

const howPage = (state) => {
  const t = say(state);
  return shell(state, html`
    ${title(t('How it works', 'Zo werkt het'), t('You do two small things. I do the rest.', 'Jij doet twee kleine dingen. Ik doe de rest.'))}
    <div class="panels">
      <ana-card>
        <h2 slot="heading">${t('Send it with the post', 'Opsturen met de post')}</h2>
        <p>${t(`That costs ${money(postage, 'en')}, there and back. You get the label in your email.`, `Dat kost ${money(postage, 'nl')}, heen en terug. Je krijgt het label in je e-mail.`)}</p>
        <div class="ana-prose">${packing(t)}</div>
      </ana-card>
      <ana-card>
        <h2 slot="heading">${t('Or bring it to me', 'Of breng het langs')}</h2>
        <p>${t('That is free, and there is coffee. You can pick it up at the same place.', 'Dat is gratis, en er is koffie. Je haalt het op dezelfde plek weer op.')}</p>
        ${workshop(state)}
      </ana-card>
      <ana-card>
        <h2 slot="heading">${t('What happens at my table', 'Wat er aan mijn tafel gebeurt')}</h2>
        <div class="ana-prose">
          <ol>
            <li>${t('I look at every stitch, also the ones that you did not tell me about.', 'Ik bekijk elke steek, ook die waar je niets over zei.')}</li>
            <li>${t('I look for yarn that is as thick and as soft as yours.', 'Ik zoek garen dat net zo dik en zacht is als dat van jou.')}</li>
            <li>${t('I pick up the loose stitches, and knit or weave the hole closed.', 'Ik raap de losse steken op en brei of weef het gat dicht.')}</li>
            <li>${t('I wash it by hand, and it dries flat for two days.', 'Ik was het met de hand, en het droogt twee dagen liggend.')}</li>
          </ol>
        </div>
      </ana-card>
      <ana-card>
        <h2 slot="heading">${t('You get a report', 'Je krijgt een verslag')}</h2>
        <p>
          ${t(
            'With a photo from before and after, what I did, which yarn I used, and how to wash it so it stays whole.',
            'Met een foto van voor en na, wat ik heb gedaan, welk garen ik gebruikte, en hoe je het wast zodat het heel blijft.',
          )}
        </p>
        <p><a class="ana-link" href="#report">${t('Look at an example of a report', 'Bekijk een voorbeeld van een verslag')}</a></p>
      </ana-card>
    </div>
    <div class="row">${bookButton(state)}</div>
  `);
};

const workshop = (state) => {
  const t = say(state);
  return html`
    <ana-facts>
      <ana-fact label=${t('Address', 'Adres')}>${mender.address}</ana-fact>
      <ana-fact label=${t('Open', 'Open')}>${pick(state)(mender.open)}</ana-fact>
      <ana-fact label=${t('Phone', 'Telefoon')}>${mender.phone}</ana-fact>
      <ana-fact label=${t('Email', 'E-mail')}>${mender.email}</ana-fact>
    </ana-facts>
  `;
};

const aboutPage = (state) => {
  const t = say(state);
  return shell(state, html`
    <div class="row">
      <ana-avatar size="lg" label=${mender.name} src=${photoOf(mender.name)} aria-hidden="true"></ana-avatar>
      ${title(t('Hi, I am Noor', 'Hoi, ik ben Noor'), t('I make software by day, and sweaters whole at night.', 'Overdag maak ik software, ’s avonds maak ik truien heel.'))}
    </div>
    <div class="project">
      <ana-card>
        <h2 slot="heading">${t('How this started', 'Hoe dit begon')}</h2>
        <div class="ana-prose">
          <p>
            ${t(
              'My grandmother taught me to knit when I was eight. She never bought a new sweater if the old one had only one hole. She said that a sweater is only finished when nobody wants to wear it anymore.',
              'Mijn oma leerde me breien toen ik acht was. Zij kocht nooit een nieuwe trui als de oude maar één gat had. Een trui is pas op, zei ze, als niemand hem meer wil dragen.',
            )}
          </p>
          <p>
            ${t(
              'A few years ago I repaired the elbow of a friend. Then came her brother, his colleague, and the neighbour of that colleague. Since then, there is always a sweater on my kitchen table.',
              'Een paar jaar geleden repareerde ik de elleboog van een vriendin. Daarna kwam haar broer, zijn collega, en de buurman van die collega. Sindsdien ligt er altijd een trui op mijn keukentafel.',
            )}
          </p>
          <p>
            ${t(
              'I still have my job, and I want to keep it. So I take four pieces a week, and not more. That is why you choose a week when you book. In return, I have the time to do it well.',
              'Ik heb nog steeds mijn baan, en die wil ik houden. Dus ik neem vier stuks per week aan, en niet meer. Daarom kies je een week als je boekt. Daardoor heb ik de tijd om het goed te doen.',
            )}
          </p>
        </div>
      </ana-card>
      <div class="part">
        <ana-card>
          <h2 slot="heading">${t('The kitchen table', 'De keukentafel')}</h2>
          ${workshop(state)}
        </ana-card>
        <ana-card>
          <h2 slot="heading">${t('Ask me something', 'Vraag me iets')}</h2>
          <p>${t('I answer in the evening, most of the time within two days.', 'Ik antwoord ’s avonds, meestal binnen twee dagen.')}</p>
          <p><a class="ana-link" href="#contact">${t('Send a message', 'Stuur een bericht')}</a></p>
        </ana-card>
      </div>
    </div>
  `);
};

/* Booking a repair */

const remember = (state) => ({ target }) => {
  if (['name', 'email', 'phone', 'note', 'street', 'postcode', 'city'].includes(target.name)) state.form[target.name] = target.value;
};
const choose = (state) => ({ currentTarget }) => {
  state.form[currentTarget.name] = currentTarget.value;
  redraw(currentTarget, state);
};

/** What it is and what it is made of, like "Sweater, merino". Without the second part if nobody knows. */
const thing = (state, { item, material }) => {
  const w = pick(state);
  return material === 'unknown' ? w(items[item].label) : `${w(items[item].label)}, ${w(materials[material].label).toLowerCase()}`;
};

/** What someone chose until now, in one line below the title. */
const chosen = (state) => {
  const t = say(state);
  const w = pick(state);
  const { form, lang } = state;
  const cost = plan({ ...form, send: '' });
  const what = thing(state, form);
  const extra = materials[form.material].fine ? t(`, with ${money(fineWool, lang)} extra for fine wool`, `, met ${money(fineWool, lang)} extra voor fijne wol`) : '';
  return state.page === 'damage' || !cost ? `${what}${extra}.` : `${what}. ${w(cost.size.name)}, ${money(cost.total, lang)}${cost.fine ? t(' with fine wool', ' met fijne wol') : ''}.`;
};

const stepNames = ['knit', 'damage', 'when', 'details'];
const step = (state, words, content) => {
  const t = say(state);
  const number = stepNames.indexOf(state.page) + 1;
  return shell(
    state,
    html`
      <ana-stepper label=${t('Your repair', 'Je reparatie')} current=${number} can-go-back @back=${({ currentTarget, detail }) => go(currentTarget, state, stepNames[detail - 1])}>
        <ana-step label=${t('Your knit', 'Je breiwerk')}></ana-step>
        <ana-step label=${t('The damage', 'De schade')}></ana-step>
        <ana-step label=${t('Week', 'Week')}></ana-step>
        <ana-step label=${t('Your details', 'Je gegevens')}></ana-step>
      </ana-stepper>
      <div class="title">
        <h1 class="ana-text-3xl-semibold" tabindex="-1">${words}</h1>
        ${number > 1 ? html`<p class="ana-text-md-regular muted">${chosen(state)}</p>` : nothing}
      </div>
      <div class="task">${content}</div>
    `,
    true,
  );
};
const buttons = (state, next, back, page) => html`
  <ana-button-group label=${say(state)('Go on or back', 'Verder of terug')}>
    <ana-button type="submit">${next}</ana-button>
    <ana-button variant="ghost" @click=${({ currentTarget }) => go(currentTarget, state, page)}>${back}</ana-button>
  </ana-button-group>
`;
const goOn = (state, page) => (event) => {
  event.preventDefault();
  go(event.currentTarget, state, page);
};

const photoField = (state) => {
  const t = say(state);
  return html`
    <ana-file-upload
      label=${t('Photos', 'Foto’s')}
      help=${t('One from close by, and one of all of it. JPG or PNG, up to 10 MB each.', 'Eén van dichtbij, en één van het geheel. JPG of PNG, tot 10 MB per foto.')}
      accept="image/jpeg, image/png"
      max-size="10"
      name="photos"
      multiple
      optional
      .files=${state.form.photos}
      @change=${({ currentTarget }) => (state.form.photos = currentTarget.files)}
    ></ana-file-upload>
  `;
};

const knitPage = (state) => {
  const t = say(state);
  const w = pick(state);
  const { item, material } = state.form;
  const helps = {
    unknown: t('No problem. Look at the label in the side seam, or leave it to me. If it is cashmere or mohair, I ask you first.', 'Geen probleem. Kijk op het label in de zijnaad, of laat het aan mij over. Is het kasjmier of mohair, dan vraag ik het je eerst.'),
    fine: t(`This is fine wool, so it takes more time. That costs ${money(fineWool, 'en')} extra.`, `Dit is fijne wol, dus het kost meer tijd. Daarvoor komt er ${money(fineWool, 'nl')} bij.`),
  };
  const options = (list) => Object.entries(list).map(([id, { label }]) => html`<ana-radio value=${id} label=${w(label)}></ana-radio>`);
  return step(
    state,
    t('What do you want to repair?', 'Wat wil je laten repareren?'),
    html`
      <form @submit=${goOn(state, 'damage')}>
        <ana-card>
          <ana-radio-group variant="tile" label=${t('What is it?', 'Wat is het?')} name="item" .value=${item} required @change=${choose(state)}>${options(items)}</ana-radio-group>
          <ana-radio-group
            variant="tile"
            label=${t('What is it made of?', 'Waar is het van gemaakt?')}
            name="material"
            help=${helps[material] ?? (materials[material]?.fine ? helps.fine : t('It is on the label. If it is a mix, choose the first one.', 'Dat staat op het label. Is het een mix, kies dan de eerste.'))}
            .value=${material}
            required
            @change=${choose(state)}
          >${options(materials)}</ana-radio-group>
        </ana-card>
        ${buttons(state, t('Choose the damage', 'Kies de schade'), t('Back to the start', 'Terug naar het begin'), 'home')}
      </form>
    `,
  );
};

const damagePage = (state) => {
  const t = say(state);
  const w = pick(state);
  const { lang } = state;
  const { damage, look, note } = state.form;
  const special = damage === 'other';
  return step(
    state,
    t('What is wrong with it?', 'Wat is er kapot?'),
    html`
      <form @submit=${goOn(state, special ? 'contact' : 'when')} @input=${remember(state)}>
        <ana-radio-group variant="card" label=${t('Damage', 'Schade')} name="damage" .value=${damage} required @change=${choose(state)}>
          ${Object.entries(damages).map(([id, { size, label, help }]) => {
            const { price, weeks: count } = sizes[size] ?? {};
            return html`<ana-radio
              value=${id}
              label=${w(label)}
              help=${size ? `${w(help)} ${t('Takes', 'Duurt')} ${howLong(count, lang)}.` : w(help)}
              end=${size ? money(price, lang) : t('Price later', 'Prijs volgt')}
            ></ana-radio>`;
          })}
        </ana-radio-group>
        ${special
          ? nothing
          : html`
              <ana-radio-group label=${t('How should the repair look?', 'Hoe moet de reparatie eruitzien?')} help=${t('The price is the same.', 'De prijs is hetzelfde.')} name="look" .value=${look} required @change=${choose(state)}>
                ${Object.entries(looks).map(([id, label]) => html`<ana-radio value=${id} label=${w(label)}></ana-radio>`)}
              </ana-radio-group>
              <ana-text-area label=${t('Where is it?', 'Waar zit het?')} name="note" help=${t('Like the left elbow, or below the second button.', 'Bijvoorbeeld de linkerelleboog, of onder de tweede knoop.')} .value=${note} optional></ana-text-area>
              ${photoField(state)}
            `}
        ${buttons(state, special ? t('Ask for a price', 'Vraag een prijs aan') : t('Choose a week', 'Kies een week'), t('Back to your knit', 'Terug naar je breiwerk'), 'knit')}
      </form>
    `,
  );
};

const whenPage = (state) => {
  const t = say(state);
  const { lang, form } = state;
  const { back } = plan(form);
  const words = () => {
    if (!form.week || !form.send) return t('Choose both, and you see when you have it back.', 'Kies allebei, en je ziet wanneer je het terug hebt.');
    return form.send === 'post'
      ? t(`You have it back by ${inWords(back, lang)}.`, `Je hebt het uiterlijk ${inWords(back, lang)} terug.`)
      : t(`You can pick it up from ${inWords(back, lang)}.`, `Je kunt het ophalen vanaf ${inWords(back, lang)}.`);
  };
  return step(
    state,
    t('Which week suits you?', 'Welke week komt je uit?'),
    html`
      <form @submit=${goOn(state, 'details')}>
        <ana-radio-group
          variant="tile"
          label=${t('The week that I start', 'De week waarin ik begin')}
          help=${t('I start on Monday, so make sure that I have it by then.', 'Ik begin op maandag, dus zorg dat ik het dan heb.')}
          name="week"
          .value=${form.week}
          required
          @change=${choose(state)}
        >
          ${weeks.map(
            ({ day, left }) => html`<ana-radio value=${day} label=${date(day, lang)} help=${left ? t(`${left} free`, `${left} vrij`) : t('Full', 'Vol')} ?disabled=${!left}></ana-radio>`,
          )}
        </ana-radio-group>
        <ana-radio-group variant="card" label=${t('How does it get to me?', 'Hoe komt het bij mij?')} name="send" .value=${form.send} required @change=${choose(state)}>
          <ana-radio value="post" label=${t('With the post', 'Met de post')} help=${t('There and back. You get a label in your email.', 'Heen en terug. Je krijgt een label in je e-mail.')} end=${money(postage, lang)}></ana-radio>
          <ana-radio value="bring" label=${t('You bring it', 'Je brengt het')} help=${`${mender.address}. ${pick(state)(mender.open)}.`} end=${t('Free', 'Gratis')}></ana-radio>
        </ana-radio-group>
        <p class="ana-text-md-semibold" role="status">${words()}</p>
        ${buttons(state, t('Fill in your details', 'Vul je gegevens in'), t('Back to the damage', 'Terug naar de schade'), 'damage')}
      </form>
    `,
  );
};

/** What it costs, line by line. */
const costs = (state, repair) => {
  const t = say(state);
  const { lang } = state;
  const { size, fine, sending, total } = plan(repair);
  return html`
    <ana-facts>
      <ana-fact label=${pick(state)(size.name)}>${money(size.price, lang)}</ana-fact>
      ${fine ? html`<ana-fact label=${t('Fine wool', 'Fijne wol')}>${money(fine, lang)}</ana-fact>` : nothing}
      <ana-fact label=${t('Sending', 'Versturen')}>${sending ? money(sending, lang) : t('Free', 'Gratis')}</ana-fact>
      <ana-fact label=${t('Total', 'Totaal')} total>${money(total, lang)}</ana-fact>
    </ana-facts>
  `;
};

const detailsPage = (state) => {
  const t = say(state);
  const { lang, form, user } = state;
  // Who is logged in does not fill in everything again.
  if (user) for (const key of ['name', 'email', 'phone', 'street', 'postcode', 'city']) form[key] ||= user[key] ?? '';
  const { back } = plan(form);
  const post = form.send === 'post';
  const book = async (event) => {
    event.preventDefault();
    const target = event.currentTarget;
    if (!(await send(target.querySelector('[type="submit"]')))) return;
    const code = `NM-${1042 + state.repairs.filter(({ done }) => !done).length}`;
    // The address does not count if someone brings it.
    state.repairs = [{ ...form, ...(!post && { street: '', postcode: '', city: '' }), code }, ...state.repairs];
    Object.assign(state, { current: code, form: emptyForm() });
    go(target, state, 'repair');
  };
  const field = (name, label, more = {}) => html`
    <ana-text-field name=${name} label=${label} type=${more.type ?? 'text'} autocomplete=${more.auto ?? name} help=${more.help ?? ''} .value=${form[name]} ?required=${!more.optional} ?optional=${more.optional}></ana-text-field>
  `;
  return step(
    state,
    post ? t('Where does it go back to?', 'Waar mag het naar terug?') : t('Who brings it?', 'Wie komt het brengen?'),
    html`
      <form @submit=${book} @input=${remember(state)}>
        <ana-card>
          ${field('name', t('Name', 'Naam'))}
          <div class="names">
            ${field('email', t('Email', 'E-mail'), { type: 'email', help: t('For the confirmation and your report.', 'Voor de bevestiging en je verslag.') })}
            ${field('phone', t('Phone', 'Telefoon'), { type: 'tel', auto: 'tel', optional: true, help: t('Only if I have a question.', 'Alleen als ik een vraag heb.') })}
          </div>
          ${post
            ? html`
                ${field('street', t('Street and number', 'Straat en huisnummer'), { auto: 'street-address' })}
                <div class="names short-long">
                  ${field('postcode', t('Postcode', 'Postcode'), { auto: 'postal-code' })} ${field('city', t('City', 'Plaats'), { auto: 'address-level2' })}
                </div>
              `
            : nothing}
        </ana-card>
        <ana-card>
          <h2 slot="heading">${t('What you pay', 'Wat je betaalt')}</h2>
          ${costs(state, form)}
          <p>
            ${post
              ? t(`I start on ${inWords(form.week, lang)}, and you have it back by ${inWords(back, lang)}.`, `Ik begin op ${inWords(form.week, lang)}, en je hebt het uiterlijk ${inWords(back, lang)} terug.`)
              : t(`I start on ${inWords(form.week, lang)}, and you can pick it up from ${inWords(back, lang)}.`, `Ik begin op ${inWords(form.week, lang)}, en je kunt het ophalen vanaf ${inWords(back, lang)}.`)}
            ${t('You pay nothing now, only when it is done. Until I start, you can cancel for free.', 'Je betaalt nu niets, pas als het klaar is. Tot ik begin, kun je gratis annuleren.')}
          </p>
        </ana-card>
        ${buttons(state, t('Book this repair', 'Boek deze reparatie'), t('Back to the week', 'Terug naar de week'), 'when')}
      </form>
    `,
  );
};

/* It is booked */

const repairPage = (state) => {
  const t = say(state);
  const w = pick(state);
  const { lang } = state;
  const repair = state.repairs.find(({ code }) => code === state.current);
  const { back } = plan(repair);
  const post = repair.send === 'post';
  const modal = (element) => rootOf(element).querySelector('ana-modal');
  const cancel = async ({ currentTarget }) => {
    const dialog = modal(currentTarget);
    // Escape still closes it in the meantime, and then the repair stays.
    if (!(await send(currentTarget)) || !dialog.open) return;
    dialog.open = false;
    await dialog.updateComplete;
    state.repairs = state.repairs.filter(({ code }) => code !== repair.code);
    state.cancelled = repair;
    go(dialog, state, 'cancelled');
  };
  return shell(state, html`
    ${title(
      t(`${w(items[repair.item].yours)}: booked for ${date(repair.week, lang)}`, `${w(items[repair.item].yours)}: geboekt voor ${date(repair.week, lang)}`),
      t(`The confirmation is on its way to ${repair.email}. Your number is ${repair.code}.`, `De bevestiging is onderweg naar ${repair.email}. Je nummer is ${repair.code}.`),
    )}
    <div class="project">
      <div class="part">
        <ana-card>
          <h2 slot="heading">${post ? t('Now send it to me', 'Stuur het nu naar mij op') : t('Now bring it to me', 'Breng het nu langs')}</h2>
          <p>${t(`Make sure that I have it on ${inWords(repair.week, lang)}.`, `Zorg dat ik het op ${inWords(repair.week, lang)} heb.`)}</p>
          ${post ? html`<div class="ana-prose">${packing(t, repair.code)}</div>` : workshop(state)}
        </ana-card>
        <ana-card>
          <h2 slot="heading">${t('How far it is', 'Hoe ver het is')}</h2>
          <ana-stepper orientation="vertical" label=${t('Your repair', 'Je reparatie')} current="2">
            <ana-step label=${t('Booked', 'Geboekt')} help=${inWords('2027-01-11', lang)}></ana-step>
            <ana-step label=${post ? t('On its way', 'Onderweg') : t('Brought', 'Gebracht')} help=${t('I send you an email when I have it.', 'Je krijgt een e-mail als ik het heb.')}></ana-step>
            <ana-step label=${t('Repaired', 'Gerepareerd')} help=${t(`I start on ${inWords(repair.week, lang)}.`, `Ik begin op ${inWords(repair.week, lang)}.`)}></ana-step>
            <ana-step label=${t('Washed', 'Gewassen')} help=${t('By hand. Then you get your report, and you pay.', 'Met de hand. Daarna krijg je je verslag, en betaal je.')}></ana-step>
            <ana-step label=${t('Back home', 'Weer thuis')} help=${post ? t(`By ${inWords(back, lang)}.`, `Uiterlijk ${inWords(back, lang)}.`) : t(`Pick it up from ${inWords(back, lang)}.`, `Ophalen vanaf ${inWords(back, lang)}.`)}></ana-step>
          </ana-stepper>
        </ana-card>
      </div>
      <div class="part">
        <ana-card>
          <h2 slot="heading">${t('What you booked', 'Wat je hebt geboekt')}</h2>
          <ana-facts>
            <ana-fact label=${t('Knit', 'Breiwerk')}>${thing(state, repair)}</ana-fact>
            <ana-fact label=${t('Damage', 'Schade')}>${w(damages[repair.damage].label)}</ana-fact>
            <ana-fact label=${t('Look', 'Uiterlijk')}>${w(looks[repair.look])}</ana-fact>
          </ana-facts>
          <hr class="ana-divider" />
          ${costs(state, repair)}
          <ana-button slot="actions" variant="secondary" @click=${({ currentTarget }) => (modal(currentTarget).open = true)}>${t('Cancel repair', 'Annuleer reparatie')}</ana-button>
        </ana-card>
        ${state.user
          ? nothing
          : html`
              <ana-card>
                <h2 slot="heading">${t('Keep your repairs together', 'Bewaar je reparaties')}</h2>
                <p>${t('With an account you find this page and your reports again. It only takes a password.', 'Met een account vind je deze pagina en je verslagen terug. Je hebt alleen een wachtwoord nodig.')}</p>
                <p><a class="ana-link" href="#sign-up">${t('Make an account', 'Maak een account')}</a></p>
              </ana-card>
            `}
      </div>
    </div>
    <ana-modal heading=${t('Cancel this repair?', 'Deze reparatie annuleren?')}>
      <p>${t(`Someone else can take your place in the week of ${date(repair.week, lang)} after that. You pay nothing.`, `Iemand anders kan dan je plek in de week van ${date(repair.week, lang)} krijgen. Je betaalt niets.`)}</p>
      <ana-button slot="actions" variant="critical" @click=${cancel}>${t('Cancel repair', 'Annuleer reparatie')}</ana-button>
      <ana-button slot="actions" variant="ghost" @click=${({ currentTarget }) => (modal(currentTarget).open = false)}>${t('Keep it', 'Laat staan')}</ana-button>
    </ana-modal>
  `);
};

const cancelledPage = (state) => {
  const t = say(state);
  const { email } = state.cancelled;
  return shell(state, html`
    ${title(t('Your repair is cancelled', 'Je reparatie is geannuleerd'), t(`You pay nothing. I send this to ${email} too.`, `Je betaalt niets. Ik stuur dit ook naar ${email}.`))}
    <div class="row">${bookButton(state)}</div>
  `);
};

/* The report of a repair that is done. Without an account it is the example. */

const reportPage = (state) => {
  const t = say(state);
  const { lang } = state;
  const mine = state.repairs.some(({ done }) => done);
  const moment = (day, heading, text) => html`<ana-timeline-item time=${date(day, lang)} heading=${heading}>${text}</ana-timeline-item>`;
  return shell(state, html`
    ${mine
      ? nothing
      : html`<ana-banner tone="info"><p>${t('This is an example. You get one like this with every repair.', 'Dit is een voorbeeld. Zo’n verslag krijg je bij elke reparatie.')}</p></ana-banner>`}
    ${title(t('Report: green cardigan, left elbow', 'Verslag: groen vest, linkerelleboog'), t(`Repair ${cardiganRepair.code}, done on ${date('2026-12-18', lang)}.`, `Reparatie ${cardiganRepair.code}, klaar op ${date('2026-12-18', lang)}.`))}
    <div class="panels">
      <ana-media caption=${t('Before. The elbow was worn through, 5 centimetres wide.', 'Voor. De elleboog was doorgesleten, 5 centimeter breed.')}>
        <img src=${before} alt=${t('Drawing of green knitting with a big hole and loose threads', 'Tekening van groen breiwerk met een groot gat en losse draden')} />
      </ana-media>
      <ana-media caption=${t('After. Woven closed in yellow, because Mia wanted to see it.', 'Na. Dichtgeweven in het geel, want Mia wilde het zien.')}>
        <img src=${after} alt=${t('Drawing of the same knitting, with a woven yellow square where the hole was', 'Tekening van hetzelfde breiwerk, met een geweven geel vierkant op de plek van het gat')} />
      </ana-media>
    </div>
    <div class="panels">
      <ana-card>
        <h2 slot="heading">${t('What I did', 'Wat ik heb gedaan')}</h2>
        <ana-timeline>
          ${moment('2026-12-07', t('Looked at all of it', 'Alles bekeken'), t('I found a small hole below the arm too. I closed it, for free.', 'Ik vond ook een gaatje onder de arm. Dat heb ik gratis dichtgemaakt.'))}
          ${moment('2026-12-14', t('Repaired the elbow', 'De elleboog gerepareerd'), t('First 34 loose stitches picked up, then woven over them.', 'Eerst 34 losse steken opgeraapt, en er daarna overheen geweven.'))}
          ${moment('2026-12-16', t('Washed by hand', 'Met de hand gewassen'), t('At 20 degrees, and dried flat for two days.', 'Op 20 graden, en twee dagen liggend gedroogd.'))}
          ${moment('2026-12-18', t('Sent back', 'Teruggestuurd'), t('With the rest of the yarn, for the other elbow.', 'Met de rest van het garen, voor de andere elleboog.'))}
        </ana-timeline>
      </ana-card>
      <div class="part">
        <ana-card>
          <h2 slot="heading">${t('What I used', 'Wat ik heb gebruikt')}</h2>
          <ana-facts>
            <ana-fact label=${t('Yarn', 'Garen')}>${t('Merino, yellow, 12 metres', 'Merino, geel, 12 meter')}</ana-fact>
            <ana-fact label=${t('Needle', 'Naald')}>${t('Darning needle, number 16', 'Stopnaald, nummer 16')}</ana-fact>
            <ana-fact label=${t('Time', 'Tijd')}>${t('3 hours', '3 uur')}</ana-fact>
          </ana-facts>
        </ana-card>
        <ana-card>
          <h2 slot="heading">${t('How to keep it whole', 'Zo blijft het heel')}</h2>
          <div class="ana-prose">
            <ul>
              <li>${t('Wash it cold, with wool soap, and not more than you need to.', 'Was het koud, met wolwasmiddel, en niet vaker dan nodig.')}</li>
              <li>${t('Dry it flat. On a hanger, the sleeves get longer.', 'Laat het liggend drogen. Aan een hanger worden de mouwen langer.')}</li>
              <li>${t('The right elbow is getting thin. Come back before it is a hole, and it is a small repair.', 'De rechterelleboog wordt dun. Kom terug voordat het een gat is, dan is het een kleine reparatie.')}</li>
            </ul>
          </div>
        </ana-card>
      </div>
    </div>
    <div class="row">${bookButton(state)}</div>
  `);
};

/* Asking something, also for a repair without a fixed price */

const contactPage = (state) => {
  const t = say(state);
  const w = pick(state);
  const { form } = state;
  const special = form.damage === 'other' && form.item;
  const ask = async (event) => {
    event.preventDefault();
    const target = event.currentTarget;
    if (!(await send(target.querySelector('[type="submit"]')))) return;
    Object.assign(state, { asked: form.email, form: emptyForm() });
    go(target, state, 'asked');
  };
  return shell(
    state,
    html`
      <div class="task">
        ${title(
          special ? t('Tell me about it', 'Vertel me erover') : t('Ask Noor', 'Vraag het Noor'),
          t('I answer in the evening, most of the time within two days. A price costs nothing.', 'Ik antwoord ’s avonds, meestal binnen twee dagen. Een prijs aanvragen kost niets.'),
        )}
        ${special ? html`<p class="ana-text-md-regular">${t('It is about', 'Het gaat over')}: ${thing(state, form).toLowerCase()}.</p>` : nothing}
        <form @submit=${ask} @input=${remember(state)}>
          <ana-card>
            <div class="names">
              <ana-text-field label=${t('Name', 'Naam')} name="name" autocomplete="name" .value=${form.name || (state.user?.name ?? '')} required></ana-text-field>
              <ana-text-field label=${t('Email', 'E-mail')} name="email" type="email" autocomplete="email" .value=${form.email || (state.user?.email ?? '')} required></ana-text-field>
            </div>
            <ana-text-area
              label=${special ? t('What should happen to it?', 'Wat moet eraan gebeuren?') : t('Your question', 'Je vraag')}
              name="note"
              help=${t('Like a new sleeve, a size bigger, or something of your grandmother.', 'Bijvoorbeeld een nieuwe mouw, een maat groter, of iets van je oma.')}
              .value=${form.note}
              required
            ></ana-text-area>
            ${photoField(state)}
          </ana-card>
          <ana-button-group label=${t('Send or go back', 'Versturen of terug')}>
            <ana-button type="submit">${special ? t('Ask for a price', 'Vraag een prijs aan') : t('Send message', 'Stuur bericht')}</ana-button>
            ${special ? html`<ana-button variant="ghost" @click=${({ currentTarget }) => go(currentTarget, state, 'damage')}>${t('Back to the damage', 'Terug naar de schade')}</ana-button>` : nothing}
          </ana-button-group>
        </form>
      </div>
    `,
    special,
  );
};

const askedPage = (state) => {
  const t = say(state);
  return shell(state, html`
    ${title(t('Noor has your message', 'Noor heeft je bericht'), t(`You get an answer at ${state.asked}, most of the time within two days.`, `Je krijgt antwoord op ${state.asked}, meestal binnen twee dagen.`))}
    <p class="ana-text-md-regular"><a class="ana-link" href="#home">${t('Go to the start page', 'Ga naar de startpagina')}</a></p>
  `);
};

/* Your account */

const small = (state, content, other) => html`
  <div class="commonroom repairs log-in ana-backdrop" lang=${state.lang} @click=${follow(state)}>
    <ana-app-header brand=${mender.site} href="#home">${languageMenu(state)}</ana-app-header>
    <main>${content}<p class="ana-text-sm-regular other">${other}</p></main>
  </div>
`;

const logInPage = (state) => {
  const t = say(state);
  // There is no server, so everybody who logs in is Mia. What someone just booked stays there.
  const logIn = async (event) => {
    event.preventDefault();
    const target = event.currentTarget;
    if (!(await send(target.querySelector('[type="submit"]')))) return;
    Object.assign(state, { user: mia, repairs: [...state.repairs.filter(({ done }) => !done), cardiganRepair] });
    go(target, state, 'mine');
  };
  return small(
    state,
    html`
      <ana-card>
        <h1 slot="heading" tabindex="-1">${t('Log in', 'Inloggen')}</h1>
        <form class="step" @submit=${logIn}>
          <ana-text-field label=${t('Email', 'E-mail')} name="login" type="email" autocomplete="username" required></ana-text-field>
          <ana-text-field label=${t('Password', 'Wachtwoord')} name="password" type="password" autocomplete="current-password" required></ana-text-field>
          <ana-button-group label=${t('Log in', 'Inloggen')}><ana-button type="submit">${t('Log in', 'Inloggen')}</ana-button></ana-button-group>
        </form>
      </ana-card>
    `,
    html`${t('No account yet?', 'Nog geen account?')} <a class="ana-link" href="#sign-up">${t('Make an account', 'Maak een account')}</a>`,
  );
};

const signUpPage = (state) => {
  const t = say(state);
  // Someone who just booked only needs a password.
  const known = state.repairs.find(({ email }) => email) ?? {};
  const join = async (event) => {
    event.preventDefault();
    const target = event.currentTarget;
    const data = new FormData(target);
    if (!(await send(target.querySelector('[type="submit"]')))) return;
    const { phone, street, postcode, city } = known;
    state.user = { phone, street, postcode, city, name: data.get('fullname').trim(), email: data.get('login') };
    go(target, state, 'mine');
  };
  return small(
    state,
    html`
      <ana-card>
        <h1 slot="heading" tabindex="-1">${t('Make an account', 'Maak een account')}</h1>
        <form class="step" @submit=${join}>
          <ana-text-field label=${t('Name', 'Naam')} name="fullname" autocomplete="name" .value=${known.name ?? ''} required></ana-text-field>
          <ana-text-field label=${t('Email', 'E-mail')} name="login" type="email" autocomplete="username" .value=${known.email ?? ''} required></ana-text-field>
          <ana-text-field label=${t('Password', 'Wachtwoord')} name="password" type="password" autocomplete="new-password" min-length="8" help=${t('At least 8 characters.', 'Minstens 8 tekens.')} required></ana-text-field>
          <ana-button-group label=${t('Make an account', 'Maak een account')}><ana-button type="submit">${t('Make an account', 'Maak een account')}</ana-button></ana-button-group>
        </form>
      </ana-card>
    `,
    html`${t('Do you have an account?', 'Heb je al een account?')} <a class="ana-link" href="#log-in">${t('Log in', 'Inloggen')}</a>`,
  );
};

const minePage = (state) => {
  const t = say(state);
  const w = pick(state);
  const { lang, repairs, user } = state;
  if (!user) return logInPage(state);
  const row = (repair) => {
    const { code, item, damage, week, done } = repair;
    return html`
      <ana-list-item>
        <img slot="start" class="small-image" src=${items[item].image ?? items.hat.image} alt="" />
        <p class="ana-text-md-semibold"><a class="ana-link" href=${`#${code}`}>${w(items[item].label)}: ${w(damages[damage].label).toLowerCase()}</a></p>
        <p class="ana-text-sm-regular muted">
          ${done ? t(`Done on ${date('2026-12-18', lang)}, with a report`, `Klaar op ${date('2026-12-18', lang)}, met een verslag`) : t(`I start on ${inWords(week, lang)}`, `Ik begin op ${inWords(week, lang)}`)}
        </p>
        <ana-badge slot="end" tone=${done ? 'positive' : 'info'}>${done ? t('Done', 'Klaar') : t('Booked', 'Geboekt')}</ana-badge>
      </ana-list-item>
    `;
  };
  return shell(state, html`
    <div class="title-row">
      ${title(
        t(`Hi ${user.name.split(' ')[0]}, these are your repairs`, `Hoi ${user.name.split(' ')[0]}, dit zijn je reparaties`),
        repairs.length ? '' : t('There is nothing here yet. Your first repair shows up as soon as you book it.', 'Er staat nog niets. Je eerste reparatie staat hier zodra je boekt.'),
      )}
      ${bookButton(state)}
    </div>
    ${repairs.length ? html`<ana-card><ana-list>${repairs.map(row)}</ana-list></ana-card>` : nothing}
  `);
};

/** The pages that have an address. The others need something that someone did first. */
const links = { home: homePage, prices: pricesPage, how: howPage, about: aboutPage, contact: contactPage, report: reportPage, 'log-in': logInPage, 'sign-up': signUpPage, mine: minePage };
const pages = { ...links, knit: knitPage, damage: damagePage, when: whenPage, details: detailsPage, repair: repairPage, cancelled: cancelledPage, asked: askedPage };
