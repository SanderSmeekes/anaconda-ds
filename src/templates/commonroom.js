import { html, nothing, render } from 'lit';
import '../index.js';
import { logo } from '../blocks/images/commonroom.js';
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
  { id: 'website', title: 'New website', tone: 'info', status: 'In review', text: '3 pages to review before 12 January', who: ['Noor Visser', 'Mia Chen'], when: 'Changed today, 10:42' },
  { id: 'photos', title: 'Photo library', tone: 'positive', status: 'Published', text: '38 of 412 photos still need a description', who: ['Sam Bakker', 'Mia Chen'], when: 'Changed yesterday' },
  { id: 'newsletter', title: 'Spring newsletter', tone: 'neutral', status: 'Draft', text: 'Goes out on 3 March', who: ['Mia Chen'], when: 'Changed on Thursday' },
];

const people = [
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

/** A real site opens another page. Here, the new page takes the place of the one you are on. */
export const goTo = (element, content) => {
  // The part that Storybook fills is around the page.
  const root = element.closest('.commonroom, .stories').parentElement;
  render(content, root);
  root.querySelector('h1').focus();
  scrollTo(0, 0);
};

const showAll = (event) => {
  event.preventDefault();
  const asked = new FormData(event.currentTarget).get('q').trim();
  if (asked) goTo(event.currentTarget, resultsPage(asked));
};

// The pages use this file, so it can only get them when someone goes there.
const toSettings = async (event) => {
  event.preventDefault();
  const element = event.currentTarget;
  const { accountSettings } = await import('./account-settings.js');
  goTo(element, accountSettings());
};
const toPeople = async (event) => {
  event.preventDefault();
  const element = event.currentTarget;
  const { peoplePage } = await import('./people.js');
  goTo(element, peoplePage());
};
const logOut = async ({ currentTarget: element }) => {
  const { logInPage } = await import('./log-in.js');
  goTo(element, logInPage());
};

/** The menu below the avatar in the header, for someone who is logged in. */
export const accountMenu = (name, email, team = false) => html`
  <ana-menu slot="account" label=${`Your account, ${name}`} heading=${name} help=${email}>
    <ana-avatar slot="button" label=${name} size="sm"></ana-avatar>
    <ana-menu-item label="Account settings" icon="settings" href="#settings" @click=${toSettings}></ana-menu-item>
    ${team ? html`<ana-menu-item label="People and roles" icon="user" href="#people" @click=${toPeople}></ana-menu-item>` : nothing}
    <ana-menu-item label="Log out" icon="leave" separate @click=${logOut}></ana-menu-item>
  </ana-menu>
`;

/** Enter sends the form, so the page with all results opens. The form is empty, because the search is in the header. */
export const header = (asked = '') => html`
  <form id="find" role="none" @submit=${showAll}></form>
  <ana-app-header brand="Commonroom" href="#start">
    ${logo}
    <ana-search slot="search" label="Search" name="q" form="find" .value=${asked} @input=${suggest}></ana-search>
    ${accountMenu('Mia Chen', 'mia.chen@example.com', true)}
  </ana-app-header>
`;

/** The header for someone who is not logged in yet. */
export const simpleHeader = html`<ana-app-header brand="Commonroom" href="#start">${logo}</ana-app-header>`;

export const page = (content, asked) => html`
  <div class="commonroom">
    ${header(asked)}
    <main>${content}</main>
  </div>
`;

const kinds = {
  stories: ({ image }) => html`<img slot="start" class="small-image" src=${image} alt="" />`,
  projects: ({ tone, status }) => html`<ana-badge slot="end" tone=${tone}>${status}</ana-badge>`,
  people: ({ title }) => html`<ana-avatar slot="start" label=${title} aria-hidden="true"></ana-avatar>`,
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
            </section>
          `,
        )}
      </div>
    `,
    asked,
  );
}
