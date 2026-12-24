import { html } from 'lit';
import '../../index.js';
// Grey pictures, so you look at the grid and not at the drawings.
import image from '../../blocks/images/placeholder.svg';
import { most } from './layouts.js';

const layouts = ['start', 'middle', 'end'];

export default {
  title: 'Components/Content/Bento',
  id: 'components-bento',
  component: 'ana-bento',
  tags: ['draft'],
  parameters: { layout: 'padded' },
  args: { layout: 'start' },
  argTypes: { layout: { control: 'inline-radio', options: layouts } },
};

const stay = (event) => event.preventDefault();
const muted = 'color: var(--ana-color-text-muted)';

const tiles = {
  main: html`
    <ana-card>
      <h2 slot="heading"><a class="ana-link ana-link-card" href="#museum" @click=${stay}>A museum ticket in two steps</a></h2>
      <ana-icon slot="end" icon="next"></ana-icon>
      <p>We took three steps out of the form, and more people finished it.</p>
      <img slot="media-end" src=${image} alt="" />
    </ana-card>
  `,
  visitors: html`
    <ana-card>
      <p class="ana-text-3xl-semibold">1,240</p>
      <p style=${muted}>people bought a ticket on the first day.</p>
    </ana-card>
  `,
  drawing: html`
    <ana-card>
      <h2 slot="heading">Drawn with scissors</h2>
      <p>Six shapes of paper, and no pencil.</p>
      <img slot="media-end" src=${image} alt="" />
    </ana-card>
  `,
  open: html`
    <ana-card>
      <h2 slot="heading">Open until 21:00</h2>
      <p style=${muted}>Every Thursday, also in the winter.</p>
    </ana-card>
  `,
  quote: html`
    <ana-card>
      <p class="ana-text-2xl-semibold">“I bought a ticket while I was waiting for the tram.”</p>
      <p class="ana-text-sm-regular" style=${muted}>Mia, a visitor</p>
    </ana-card>
  `,
  list: html`
    <ana-card>
      <h2 slot="heading">On show now</h2>
      <ana-list>
        <ana-list-item><p>Boats without a sea</p><span slot="end">Until 28 February</span></ana-list-item>
        <ana-list-item><p>A hundred chairs</p><span slot="end">Until 14 March</span></ana-list-item>
      </ana-list>
    </ana-card>
  `,
};
// The order goes with the layout, so the most important tile is always the large one.
const order = {
  start: ['main', 'visitors', 'drawing', 'open', 'quote', 'list'],
  middle: ['drawing', 'main', 'visitors', 'open', 'quote', 'list'],
  end: ['visitors', 'open', 'main', 'quote', 'drawing', 'list'],
};

/** The large tile comes first. In these examples the order of the tiles changes with the `layout`, so the most important one is always large. */
export const Default = {
  name: 'Large tile at the start',
  render: ({ layout }) => html`<ana-bento layout=${layout}>${order[layout].map((name) => tiles[name])}</ana-bento>`,
};

/** The large tile is the second one, with a tile on each side. */
export const Middle = { ...Default, name: 'Large tile in the middle', args: { layout: 'middle' } };

/** The large tile is the third one, after two small ones. */
export const End = { ...Default, name: 'Large tile at the end', args: { layout: 'end' } };

const numbers = (layout, count) => html`
  <ana-bento layout=${layout}>${Array.from({ length: count }, (_, index) => html`<ana-card><p class="ana-text-3xl-semibold">${index + 1}</p></ana-card>`)}</ana-bento>
`;

/** Every layout, with three to eight tiles. The numbers are the order on the page. There is never a hole. */
export const HowManyTiles = {
  name: 'Every layout and number of tiles',
  render: () => html`
    <div style="display: grid; gap: var(--ana-space-12); color: var(--ana-color-text-default)">
      ${Array.from({ length: most - 2 }, (_, index) => index + 3).map(
        (count) => html`
          <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--ana-space-6)">
            <h2 class="ana-text-xl-semibold" style="grid-column: 1 / -1">${count} tiles</h2>
            ${layouts.map(
              (layout) => html`
                <div style="display: grid; align-content: start; gap: var(--ana-space-3)">
                  <p class="ana-text-sm-regular" style=${muted}>${layout}</p>
                  <div style="zoom: 0.32"><div style="width: 937px">${numbers(layout, count)}</div></div>
                </div>
              `,
            )}
          </section>
        `,
      )}
    </div>
  `,
};

/** In a smaller space there are two columns. It looks at its own width, so this also happens next to a sidebar. */
export const TwoColumns = {
  name: 'In a smaller space',
  render: ({ layout }) => html`<div style="max-width: 680px">${Default.render({ layout })}</div>`,
};

/** All tiles are below each other, in the same order, and only as high as they need to be. */
export const Phone = {
  name: 'On a phone',
  render: ({ layout }) => html`<div style="max-width: 358px">${Default.render({ layout })}</div>`,
};
