import { html, nothing, render } from 'lit';
import '../index.js';
import { logo } from '../blocks/images/commonroom.js';
import { photoOf } from '../blocks/images/people.js';
import museum from '../blocks/images/museum.svg';
import palette from '../blocks/images/palette.svg';
import plant from '../blocks/images/plant.svg';
import letters from '../blocks/images/letters.svg';
import boat from '../blocks/images/boat.svg';
import blocks from '../blocks/images/blocks.svg';
import mail from '../blocks/images/mail.svg';
import './commonroom.css';

// What all pages of Commonroom share: the header with the search, and the things you can find with it.

export const stories = [
  { id: 'museum', topic: 'Design', image: museum, title: 'A museum ticket in two steps', text: 'We took three steps out of the form, and more people finished it.', when: '14 December 2026, 4 minutes' },
  { id: 'boat', topic: 'People', image: boat, title: 'A week of work on a boat', text: 'Six people, one table and no meetings. What we made, and what we missed.', when: '9 December 2026, 5 minutes' },
  { id: 'palette', topic: 'Design', image: palette, title: 'What we learned from using fewer colours', text: 'Choosing got faster, and pages started to look like one family.', when: '2 December 2026, 6 minutes' },
  { id: 'letters', topic: 'Design', image: letters, title: 'One font for everything', text: 'Two sizes do more than two fonts. Here is how we chose.', when: '27 November 2026, 4 minutes' },
  { id: 'grow', topic: 'Technology', image: plant, title: 'Let your design system grow slowly', text: 'Start with what you use every week. The rest can wait.', when: '20 November 2026, 3 minutes' },
  { id: 'blocks', topic: 'Technology', image: blocks, title: 'Build it from parts you already have', text: 'Before you make something new, look in the box.', when: '12 November 2026, 7 minutes' },
  { id: 'mail', topic: 'People', image: mail, title: 'Who answers your email?', text: 'Three people read every message. We sat with them for a day.', when: '4 November 2026, 5 minutes' },
];

export const projects = [
  { id: 'website', image: museum, title: 'New website', tone: 'info', status: 'In progress', text: 'Goes online on 12 January', who: ['Noor Visser', 'Mia Chen'], when: 'Changed today, 10:42' },
  { id: 'photos', image: plant, title: 'Photo library', tone: 'positive', status: 'Online', text: 'Online since 1 December', who: ['Sam Bakker', 'Mia Chen'], when: 'Changed yesterday' },
  { id: 'newsletter', image: mail, title: 'Spring newsletter', tone: 'neutral', status: 'Draft', text: 'Goes online on 3 March', who: ['Mia Chen'], when: 'Changed on Thursday' },
];

export const people = [
  { id: 'mia', title: 'Mia Chen', text: 'Writer' },
  { id: 'noor', title: 'Noor Visser', text: 'Developer' },
  { id: 'robin', title: 'Robin de Vries', text: 'Designer' },
  { id: 'sam', title: 'Sam Bakker', text: 'Illustrator' },
];

// There is no server, so it looks in the lists above.
const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const find = (asked) => {
  const typed = plain(asked.trim());
  const match = (list) => (typed ? list.filter(({ title, text }) => plain(`${title} ${text}`).includes(typed)) : []);
  return { stories: match(stories), projects: match(projects), people: match(people) };
};

// While you type, it shows a few of each kind.
const suggest = ({ currentTarget: search }) => {
  const found = find(search.value);
  const result = (group, help) => (item) => html`
    <ana-search-result group=${group} label=${item.title} help=${help(item)} href=${`#${item.id}`}></ana-search-result>
  `;
  render(
    [
      found.stories.slice(0, 3).map(result('Stories', ({ topic }) => topic)),
      found.projects.slice(0, 2).map(result('Projects', ({ status }) => status)),
      found.people.slice(0, 2).map(result('People', ({ text }) => text)),
    ],
    search,
  );
};

/* Going from page to page. There is no server, so the new page takes the place of the one you are on. */

// Only the prototype uses this. In a story, the back button belongs to Storybook.
let visited = null;

// The title gets the focus, so a screen reader reads where you are.
const focusTitle = (root) => {
  // A title inside a new card is only there after the card is drawn.
  const title = root.querySelector('h1');
  Promise.resolve(title.closest('ana-card')?.updateComplete).then(() => title.isConnected && title.focus({ preventScroll: true }));
};

/** Lets the back button of the browser work, from the page that is in `root` now. */
export const keepHistory = (root, draw) => {
  visited = [{ draw }];
  history.scrollRestoration = 'manual';
  history.replaceState({ page: 0 }, '');
  onpopstate = ({ state }) => {
    // Without a state, someone followed a link inside the page.
    const place = visited?.[state?.page];
    if (!place || !root.isConnected) return;
    render(place.draw(), root);
    focusTitle(root);
    scrollTo(0, place.scroll ?? 0);
  };
};

/** `draw` makes the page, or is the page. With a function, you see the newest version if you come back. */
export const goTo = (element, draw, address) => {
  // The part that Storybook fills is around the page.
  const root = element.closest('.commonroom, .stories').parentElement;
  const make = typeof draw === 'function' ? draw : () => draw;
  if (visited) {
    const now = history.state?.page ?? 0;
    visited[now].scroll = scrollY;
    visited = [...visited.slice(0, now + 1), { draw: make }];
    history.pushState({ page: now + 1 }, '', address);
  }
  render(make(), root);
  scrollTo(0, 0);
  focusTitle(root);
};

/**
 * Shows that a button is busy, for something that counts, like a payment. Until it is done, nothing else on the page works,
 * so nobody stops it without knowing. It says if you can go on: not if it was already busy, or if the page is gone.
 */
export const send = async (button, ms = 900) => {
  if (button.loading) return false;
  const root = button.closest('.commonroom, .stories');
  const stop = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  button.loading = true;
  root.setAttribute('aria-busy', 'true');
  root.addEventListener('click', stop, true);
  await new Promise((resolve) => setTimeout(resolve, ms));
  root.removeEventListener('click', stop, true);
  root.removeAttribute('aria-busy');
  button.loading = false;
  return button.isConnected;
};

// The pages use this file, so it can only get them when someone goes there.
const places = {
  'log-in': async () => {
    const { logInPage } = await import('./log-in.js');
    return () => logInPage();
  },
  'sign-up': async () => {
    const { signUpPage } = await import('./first-time.js');
    return () => signUpPage();
  },
  reset: async () => {
    const { resetPage } = await import('./log-in.js');
    return () => resetPage();
  },
  start: async () => {
    const { startPage } = await import('./first-time.js');
    return () => startPage();
  },
  notifications: async () => {
    const { notificationsPage } = await import('./notifications.js');
    return () => notificationsPage();
  },
  stories: async () => {
    const { storiesPage } = await import('./stories.js');
    return () => storiesPage();
  },
  projects: async () => {
    const { projectsPage } = await import('./projects.js');
    return () => projectsPage();
  },
  shop: async () => {
    const [{ shopPage }, { currentOrder }] = await Promise.all([import('./shop.js'), import('./checkout.js')]);
    return () => shopPage(currentOrder());
  },
  cart: async () => {
    const { cartPage, currentOrder } = await import('./checkout.js');
    return () => cartPage(currentOrder());
  },
  people: async () => {
    const { currentTeam, peoplePage } = await import('./people.js');
    return () => peoplePage(currentTeam());
  },
  settings: async () => {
    const { accountSettings, currentPlan } = await import('./account-settings.js');
    return () => accountSettings(currentPlan());
  },
};

/* Who is logged in. There is no server, so it is Mia, or someone who just made an account. */

const mia = {
  first: 'Mia',
  last: 'Chen',
  email: 'mia.chen@example.com',
  photo: photoOf('Mia Chen'),
  topics: [],
  // `to` is the page that opens. What is new comes first.
  notifications: [
    { id: 1, to: 'website', kind: 'Projects', who: 'Noor Visser', time: 'Today, 10:42', text: 'Noor wrote a comment in New website', isNew: true },
    { id: 2, to: 'people', kind: 'People', who: 'Sam Bakker', time: 'Yesterday', text: 'Sam wants to change the photo library', isNew: true },
    { id: 3, to: 'photos', kind: 'Projects', who: 'Sam Bakker', time: '18 December', text: 'Sam wrote a text for 12 photos' },
    { id: 4, to: 'museum', kind: 'Stories', who: 'Noor Visser', time: '14 December', text: 'Noor likes your story about the museum' },
    { id: 5, to: 'boat', kind: 'Stories', who: 'Robin de Vries', time: '9 December', text: 'Robin wrote a story about the boat' },
    { id: 6, to: 'website', kind: 'Projects', who: 'Robin de Vries', time: '8 December', text: 'Robin added you to New website' },
  ],
};

export let me = mia;
export const myName = () => `${me.first} ${me.last}`.trim();
/** Your own photo can change in the settings, so that one comes from there. */
export const photoFor = (name) => (name === myName() ? me.photo : photoOf(name));
let joined = null;
/** Makes an account, and logs that person in. */
export const join = (email) => {
  joined = {
    first: '',
    last: '',
    email,
    photo: '',
    topics: [],
    isNew: true,
    notifications: [{ id: 1, to: 'start', kind: 'People', who: 'Noor Visser', time: 'Just now', text: 'Noor says hello, and welcome', isNew: true }],
  };
  me = joined;
};
/** Every other email address is Mia. */
export const logInAs = (email) => (me = email === joined?.email ? joined : mia);

/* Notifications */

const unread = () => me.notifications.filter(({ isNew }) => isNew).length;

const showNotifications = (page) => {
  page.querySelector('[data-part="bell"]').count = unread();
  const drawer = page.querySelector('ana-drawer');
  render(
    html`
      <ana-timeline>
        ${me.notifications.slice(0, 3).map(
          ({ to, time, text, isNew }) => html`
            <ana-timeline-item time=${time} heading=${text} href=${`#${to}`}>${isNew ? html`<ana-badge tone="info">New</ana-badge>` : nothing}</ana-timeline-item>
          `,
        )}
      </ana-timeline>
      <p class="ana-text-sm-semibold all"><a class="ana-link" href="#notifications">See all notifications</a></p>
    `,
    drawer.firstElementChild,
  );
  return drawer;
};
const openNotifications = ({ currentTarget }) => (showNotifications(currentTarget.closest('.commonroom, .stories')).open = true);
/** Nothing is new anymore. The number in the header goes away too. */
export const readAll = (element) => {
  for (const one of me.notifications) one.isNew = false;
  return showNotifications(element.closest('.commonroom, .stories'));
};

/** The page that belongs to the name in a link. Nothing if there is no such page. */
export const pageFor = async (name) => {
  if (Object.hasOwn(places, name)) return places[name]();
  if (stories.some(({ id }) => id === name)) {
    const { articlePage } = await import('./stories.js');
    return () => articlePage(name);
  }
  if (name.startsWith('product-')) {
    const [{ productPage }, { currentOrder, products }] = await Promise.all([import('./product.js'), import('./checkout.js')]);
    const id = name.slice('product-'.length);
    return products[id] && (() => productPage(currentOrder(), id));
  }
  if (projects.some(({ id }) => id === name)) {
    const { currentProject, projectPage } = await import('./project.js');
    return () => projectPage(currentProject(name));
  }
  return people.some(({ id }) => id === name) ? places.people() : undefined;
};

/** Put this on the click of a whole page. Every link in it then goes to the right page, also a link inside a component. */
export const follow = async (event) => {
  const { currentTarget, defaultPrevented, button, metaKey, ctrlKey, shiftKey } = event;
  if (defaultPrevented || button || metaKey || ctrlKey || shiftKey) return;
  const address = event.composedPath().find(({ localName }) => localName === 'a')?.getAttribute('href');
  if (!address?.startsWith('#')) return;
  // A link to a page that we do not have stays where it is.
  event.preventDefault();
  const draw = await pageFor(address.slice(1));
  if (!draw || !currentTarget.isConnected) return;
  // A notification that you open is read now. In the drawer, the drawer goes away before the new page comes.
  const drawer = event.target.closest('ana-drawer');
  if (event.target.closest('[data-part="notifications"]')) {
    for (const one of me.notifications) if (`#${one.to}` === address) one.isNew = false;
  }
  if (drawer) {
    drawer.open = false;
    await drawer.updateComplete;
  }
  goTo(currentTarget, draw, address);
};

const showAll = (event) => {
  event.preventDefault();
  const asked = new FormData(event.currentTarget).get('q').trim();
  if (asked) goTo(event.currentTarget, () => resultsPage(asked));
};

const logOut = async ({ currentTarget }) => goTo(currentTarget, await pageFor('log-in'), '#log-in');

// The cart is in another file, that tells how many products are in it.
let inCart = () => 0;
export const setCart = (count) => (inCart = count);

/** The new photo is in the header right away, on a page that has one. */
export const setPhoto = (element, address) => {
  me.photo = address;
  const avatar = element.closest('.commonroom').querySelector('ana-menu ana-avatar');
  if (avatar) avatar.src = address;
};

/** Without a photo you see the letters, so the name of the button starts with them. Someone who talks to the computer says what they see. */
export const accountLabel = (name) => {
  const words = name.split(' ').filter(Boolean);
  const letters = [words[0], words.length > 1 ? words.at(-1) : ''].map((word) => word?.[0] ?? '').join('');
  return me.photo || !letters ? `Your account, ${name}` : `${letters}, your account, ${name}`;
};

/** The menu below the avatar in the header, for someone who is logged in. */
export const accountMenu = (name, email, team = false) => html`
  <ana-menu slot="account" label=${accountLabel(name)} heading=${name} help=${email}>
    <ana-avatar slot="button" label=${name} src=${me.photo} size="sm"></ana-avatar>
    <ana-menu-item label="Account settings" icon="settings" href="#settings"></ana-menu-item>
    ${team ? html`<ana-menu-item label="People and roles" icon="user" href="#people"></ana-menu-item>` : nothing}
    <ana-menu-item label="Log out" icon="leave" separate @click=${logOut}></ana-menu-item>
  </ana-menu>
`;

/** Enter sends the form, so the page with all results opens. The form is empty, because the search is in the header. */
export const header = (asked = '', part = '') => html`
  <form id="find" role="none" @submit=${showAll}></form>
  <ana-app-header brand="Commonroom" href="#stories">
    ${logo}
    <ana-nav-item slot="links" label="Stories" href="#stories" ?here=${part === 'stories'}></ana-nav-item>
    <ana-nav-item slot="links" label="Projects" href="#projects" ?here=${part === 'projects'}></ana-nav-item>
    <ana-nav-item slot="links" label="Shop" href="#shop" ?here=${part === 'shop'}></ana-nav-item>
    <ana-search slot="search" label="Search" name="q" form="find" .value=${asked} @input=${suggest}></ana-search>
    <ana-tooltip slot="actions" text="Notifications"><ana-nav-icon data-part="bell" label="Notifications" icon="notifications" count=${unread()} @click=${openNotifications}></ana-nav-icon></ana-tooltip>
    <ana-tooltip slot="actions" text="Cart"><ana-nav-icon data-part="cart" label="Cart" icon="cart" href="#cart" count=${inCart()}></ana-nav-icon></ana-tooltip>
    ${accountMenu(myName(), me.email, true)}
  </ana-app-header>
  <ana-drawer data-part="notifications" heading="Notifications">
    <div></div>
    <ana-button slot="actions" variant="secondary" @click=${({ currentTarget }) => (readAll(currentTarget).open = false)}>Mark all as read</ana-button>
  </ana-drawer>
`;

/** The header for someone who is not logged in yet. */
export const simpleHeader = html`<ana-app-header brand="Commonroom">${logo}</ana-app-header>`;

/** The page of a task. The header only has the logo and the account, so nobody leaves by accident. */
export const taskPage = (content, account = accountMenu(myName(), me.email)) => html`
  <div class="commonroom" @click=${follow}>
    <ana-app-header brand="Commonroom" href="#stories">${logo}${account}</ana-app-header>
    <main>${content}</main>
  </div>
`;

/** A normal page, with the whole header. */
export const page = (content, asked, part) => html`
  <div class="commonroom" @click=${follow}>
    ${header(asked, part)}
    <main>${content}</main>
  </div>
`;

const kinds = {
  stories: ({ image }) => html`<img slot="start" class="small-image" src=${image} alt="" />`,
  projects: ({ tone, status }) => html`<ana-badge slot="end" tone=${tone}>${status}</ana-badge>`,
  people: ({ title }) => html`<ana-avatar slot="start" label=${title} src=${photoFor(title)} aria-hidden="true"></ana-avatar>`,
};

/** All results for one question, in the same groups as below the search bar. */
export function resultsPage(asked, chosen = []) {
  const all = Object.entries(find(asked)).filter(([, list]) => list.length);
  const found = all.filter(([kind]) => !chosen.length || chosen.includes(kind));
  const title = (kind) => kind[0].toUpperCase() + kind.slice(1);
  const choose = ({ currentTarget }) => render(resultsPage(asked, currentTarget.value), currentTarget.closest('.commonroom').parentElement);
  const total = found.reduce((sum, [, list]) => sum + list.length, 0);
  return page(
    html`
      <div class="results">
        <div class="results-title">
          <h1 class="ana-text-3xl-semibold" tabindex="-1">${total ? 'Results' : 'Nothing found'} for “${asked}”</h1>
          <p class="ana-text-md-regular muted" role="status">
            ${total ? `${total} ${total === 1 ? 'result' : 'results'}` : 'Try another word, or fewer letters.'}
          </p>
        </div>
        ${all.length > 1
          ? html`
              <ana-filter label="Kind of result" .value=${chosen} @change=${choose}>
                ${all.map(([kind, list]) => html`<ana-filter-option label=${title(kind)} value=${kind} count=${list.length}></ana-filter-option>`)}
              </ana-filter>
            `
          : nothing}
        ${found.map(
          ([kind, list]) => html`
            <section aria-labelledby=${`found-${kind}`}>
              <h2 class="ana-text-xl-semibold" id=${`found-${kind}`}>${title(kind)}</h2>
              <ana-card>
                <ana-list>
                  ${list.map(
                    (item) => html`
                      <ana-list-item>
                        ${kinds[kind](item)}
                        <p class="ana-text-md-semibold"><a class="ana-link" href=${`#${item.id}`}>${item.title}</a></p>
                        <p class="ana-text-sm-regular muted">${item.text}</p>
                      </ana-list-item>
                    `,
                  )}
                </ana-list>
              </ana-card>
            </section>
          `,
        )}
      </div>
    `,
    asked,
  );
}
