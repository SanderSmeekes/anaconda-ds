import { html, render } from 'lit';
import '../index.js';
import blocks from '../blocks/images/blocks.svg';
import boat from '../blocks/images/boat.svg';
import letters from '../blocks/images/letters.svg';
import mail from '../blocks/images/mail.svg';
import museum from '../blocks/images/museum.svg';
import palette from '../blocks/images/palette.svg';
import { photoOf } from '../blocks/images/people.js';
import { goTo } from './commonroom.js';
import './portfolio.css';

// The site of Sam Bakker, a made-up illustrator who shows their work. All pages share one sidebar. It is 11 January 2027 there.

const projects = [
  {
    id: 'museum', group: 'Drawings', title: 'The museum', year: '2026', image: museum, alt: 'A museum with four pillars, and a pink sun behind it.',
    text: 'One drawing for a ticket, a poster and a door of four metres.',
    client: 'A small museum by the sea', time: 'Three weeks', made: 'Paper and scissors',
    body: html`
      <p>The museum had a photo of the building on everything. It was a good photo, but on a ticket you only saw a grey block. They asked for something that still works when it is as small as a stamp.</p>
      <h2>Only what you remember</h2>
      <p>I went there for an hour, walked home, and drew it without looking back. What was left were four pillars, a roof and the sun. So that is the drawing.</p>
      <h2>From a stamp to a door</h2>
      <p>I cut the shapes from paper, because scissors do not make small details. The same six shapes are on the ticket, the poster and the front door.</p>
    `,
  },
  {
    id: 'boat', group: 'Drawings', title: 'A week on a boat', year: '2026', image: boat, alt: 'A boat with a white sail, and a yellow sun.',
    text: 'A drawing for every day that the wind was good.',
    client: 'Nobody, it was a holiday', time: 'Seven days', made: 'Four pencils',
    body: html`
      <p>I took four pencils and no eraser. Every evening I made one drawing of that day, and I stopped when it was dark.</p>
      <h2>What I learned from it</h2>
      <p>Without an eraser, a wrong line has to become something. The sail on Wednesday was a mistake on Tuesday.</p>
    `,
  },
  {
    id: 'blocks', group: 'Drawings', title: 'Six blocks', year: '2025', image: blocks, alt: 'Blocks in four colours on top of each other.',
    text: 'Everything in this children’s book is made from the same six shapes.',
    client: 'A publisher of children’s books', time: 'Four months', made: 'Lino and ink',
    body: html`
      <p>The book is about building something, falling over, and building it again. So I gave myself the same box of blocks as the child in the story.</p>
      <h2>Six is enough</h2>
      <p>A house, a horse and a bridge all come from the same six pieces of lino. On the last page they are in the box, so you can try it too.</p>
    `,
  },
  {
    id: 'letters', group: 'Letters', title: 'One font', year: '2025', image: letters, alt: 'Large letters in three colours.',
    text: 'Letters for a bakery, that you can read from the other side of the street.',
    client: 'A bakery with a long window', time: 'Six weeks', made: 'A wide brush',
    body: html`
      <p>The bakery changes its window every morning. They needed letters that anyone who works there can paint before eight.</p>
      <h2>One brush, one move</h2>
      <p>Every letter is one line with the same wide brush. If you can write, you can paint it. The first window took an hour, and now it takes ten minutes.</p>
    `,
  },
  {
    id: 'mail', group: 'Letters', title: 'Spring mail', year: '2024', image: mail, alt: 'A yellow envelope.',
    text: 'A card by post for 400 people who had only had email from us.',
    client: 'A neighbourhood garden', time: 'Two weeks', made: 'A stamp and yellow paper',
    body: html`
      <p>The garden sent an email every spring, and nobody came. So this time everyone in the street got an envelope, with a few seeds and a date.</p>
      <h2>Who came</h2>
      <p>On the first Saturday there were 60 people. Some of them brought the envelope, because they thought it was a ticket.</p>
    `,
  },
];

const groups = [...new Set(projects.map(({ group }) => group))];

/* Going around on the site */

const pageFor = (name) => {
  if (name === 'work') return workPage;
  if (name === 'about') return aboutPage;
  return projects.some(({ id }) => id === name) ? () => projectPage(name) : undefined;
};

const follow = async (event) => {
  const { currentTarget, defaultPrevented, button, metaKey, ctrlKey, shiftKey } = event;
  if (defaultPrevented || button || metaKey || ctrlKey || shiftKey) return;
  const address = event.composedPath().find(({ localName }) => localName === 'a')?.getAttribute('href');
  if (!address?.startsWith('#')) return;
  event.preventDefault();
  const draw = pageFor(address.slice(1));
  if (!draw) return;
  // On a phone, the menu closes first. Until then the title of the new page cannot get the focus.
  await currentTarget.querySelector('ana-sidebar').updateComplete;
  goTo(currentTarget, draw, address);
};

/* The frame of every page */

// The mode is on the whole page, so the area behind it changes too.
const { dataset } = document.documentElement;
const changeMode = (here) => ({ currentTarget }) => {
  dataset.mode = dataset.mode === 'dark' ? 'light' : 'dark';
  render(pageFor(here)(), currentTarget.closest('.portfolio').parentElement);
};
// The icon is what you get when you press it, the same as the eye in a password field.
const modeButton = (here) => {
  const next = dataset.mode === 'dark' ? 'light' : 'dark';
  return html`
    <ana-tooltip slot="end" text=${`Use ${next} mode`}>
      <ana-button variant="ghost" icon=${next} icon-only @click=${changeMode(here)}>${`Use ${next} mode`}</ana-button>
    </ana-tooltip>
  `;
};

/** `here` is the link in the sidebar that is on. `kind` is `cards` for a page with cards. */
const page = (here, content, kind = '') => {
  const item = (label, name, end = '') => html`<ana-sidebar-item label=${label} href=${`#${name}`} end=${end} ?here=${here === name}></ana-sidebar-item>`;
  return html`
    <div class="commonroom with-sidebar portfolio ${kind}" @click=${follow}>
      <ana-sidebar brand="Sam Bakker" href="#work" help="Illustrator">
        ${item('All work', 'work')} ${item('About', 'about')}
        ${groups.map(
          (group) => html`
            <ana-sidebar-group label=${group}>
              ${projects.filter((project) => project.group === group).map(({ id, title, year }) => item(title, id, year))}
            </ana-sidebar-group>
          `,
        )}
        ${modeButton(here)}
      </ana-sidebar>
      <main>${content}</main>
    </div>
  `;
};

/* The pages */

/** Everything that Sam made, the newest first. */
export const workPage = () =>
  page(
    'work',
    html`
      <div class="title">
        <h1 class="ana-text-3xl-semibold" tabindex="-1">Drawings and letters that work small</h1>
        <p class="ana-text-lg-regular muted">For tickets, windows, books and envelopes.</p>
      </div>
      <div class="panels">
        ${projects.map(
          ({ id, title, year, image, text }) => html`
            <ana-card>
              <img slot="media" src=${image} alt="" />
              <h2 slot="heading"><a class="ana-link ana-link-card" href=${`#${id}`}>${title}</a></h2>
              <p>${text}</p>
              <p class="ana-text-sm-regular muted">${year}</p>
            </ana-card>
          `,
        )}
      </div>
    `,
    'cards',
  );

/** One project: the drawing first, and then the story behind it. */
export const projectPage = (name = 'museum') => {
  const index = projects.findIndex(({ id }) => id === name);
  const { title, year, image, alt, text, client, time, made, body } = projects[index];
  const next = projects[(index + 1) % projects.length];
  return page(
    name,
    html`
      <div class="title">
        <h1 class="ana-text-3xl-semibold" tabindex="-1">${title}</h1>
        <p class="ana-text-lg-regular muted">${text}</p>
      </div>
      <ana-media><img src=${image} alt=${alt} /></ana-media>
      <div class="reading">
        <ana-facts>
          <ana-fact label="For">${client}</ana-fact>
          <ana-fact label="Year">${year}</ana-fact>
          <ana-fact label="Time">${time}</ana-fact>
          <ana-fact label="Made with">${made}</ana-fact>
        </ana-facts>
        <div class="ana-prose">${body}</div>
        <hr class="ana-divider" />
        <p class="ana-text-md-regular">Next: <a class="ana-link" href=${`#${next.id}`}>${next.title}</a></p>
      </div>
    `,
  );
};

/** Who Sam is, and how to write to them. */
export const aboutPage = () =>
  page(
    'about',
    html`
      <div class="title">
        <h1 class="ana-text-3xl-semibold" tabindex="-1">Hello, I am Sam</h1>
        <p class="ana-text-lg-regular muted">I draw things that still work when they are as small as a stamp.</p>
      </div>
      <ana-media><img src=${palette} alt="" /></ana-media>
      <div class="reading">
        <div class="person">
          <ana-avatar label="Sam Bakker" src=${photoOf('Sam Bakker')} size="lg" aria-hidden="true"></ana-avatar>
          <div>
            <p class="ana-text-md-semibold">Sam Bakker</p>
            <p class="ana-text-sm-regular muted">Illustrator in Utrecht</p>
          </div>
        </div>
        <div class="ana-prose">
          <p>I started with stamps, because my grandfather had 3,000 of them. A stamp has room for one idea. That is still how I work: I take things out until it breaks, and then I put the last one back.</p>
          <h2>Working together</h2>
          <p>I take one project at a time, and most of them take a few weeks. You see a first drawing after three days. From March there is room for something new.</p>
          <p>Tell me what it is for and how small it has to be. <a class="ana-link" href="mailto:sam.bakker@example.com">Write to sam.bakker@example.com</a></p>
        </div>
      </div>
    `,
  );
