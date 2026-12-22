import { html, nothing, render } from 'lit';
import '../../index.js';
import museum from '../../blocks/images/museum.svg';
import palette from '../../blocks/images/palette.svg';
import plant from '../../blocks/images/plant.svg';
import letters from '../../blocks/images/letters.svg';
import { logo } from '../../blocks/images/commonroom.js';

export default {
  title: 'Components/Search',
  component: 'ana-search',
  subcomponents: { 'ana-search-result': 'ana-search-result' },
  tags: ['draft'],
  args: { label: 'Search stories', value: '', name: '', loading: false },
};

const stories = [
  { group: 'Stories', label: 'A museum ticket in two steps', help: '14 December 2026', src: museum, href: '#museum' },
  { group: 'Stories', label: 'What we learned from using fewer colours', help: '2 December 2026', src: palette, href: '#palette' },
  { group: 'Stories', label: 'One font for everything', help: '27 November 2026', src: letters, href: '#letters' },
  { group: 'Stories', label: 'Let your design system grow slowly', help: '20 November 2026', src: plant, href: '#grow' },
  { group: 'People', label: 'Robin de Vries', help: 'Designer', href: '#robin' },
  { group: 'People', label: 'Zoë Sanders', help: 'Writer', href: '#zoe' },
];
const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const result = ({ group, label, help, src, href }) => html`
  <ana-search-result group=${group} label=${label} help=${help} src=${src ?? ''} href=${href}></ana-search-result>
`;

// Every search gets its own list. A real page asks a server.
const find = ({ currentTarget: search }) => {
  const typed = plain(search.value.trim());
  render(typed ? stories.filter(({ label }) => plain(label).includes(typed)).map(result) : nothing, search);
};
const stay = (event) => event.composedPath().some(({ localName }) => localName === 'a') && event.preventDefault();

/** Type "s", and use the arrow keys. */
export const Default = {
  render: ({ label, value, name, loading }) => html`
    <div style="max-width: 400px; min-height: 360px" @click=${stay}>
      <ana-search label=${label} .value=${value} name=${name} ?loading=${loading} @input=${find}></ana-search>
    </div>
  `,
};

/** These results are there before someone types, like what most people look for. */
export const WithSuggestions = {
  render: ({ label }) => html`
    <div style="max-width: 400px; min-height: 360px" @click=${stay}>
      <ana-search label=${label}>
        ${stories.slice(0, 3).map((story) => result({ ...story, group: 'Read a lot this week' }))}
      </ana-search>
    </div>
  `,
};

/** The results are on their way. Step into the bar to see it. */
export const Loading = {
  render: ({ label }) => html`
    <div style="max-width: 400px; min-height: 160px"><ana-search label=${label} value="museum" loading></ana-search></div>
  `,
};

/** In a header it gets wider when you step into it. On a phone it is only an icon. Choose Mobile in the toolbar to see it. */
export const InAHeader = {
  parameters: { layout: 'fullscreen' },
  render: ({ label }) => html`
    <div style="min-height: 400px" @click=${stay}>
      <ana-app-header brand="Commonroom" context="Stories" account="Mia Chen">
        ${logo}
        <ana-search slot="search" label=${label} @input=${find}></ana-search>
      </ana-app-header>
    </div>
  `,
};
