import { html } from 'lit';
import '../../index.js';
// A grey picture, so you look at the card and not at the drawing.
import image from '../../blocks/images/placeholder.svg';

export default {
  title: 'Components/Content/Card',
  id: 'components-card',
  component: 'ana-card',
  tags: ['draft'],
  args: { variant: 'raised' },
  argTypes: { variant: { control: 'inline-radio', options: ['raised', 'plain'] } },
};

const stay = (event) => event.preventDefault();

export const Default = {
  render: ({ variant }) => html`
    <ana-card variant=${variant} style="max-width: 400px">
      <h2 slot="heading">Weekly summary</h2>
      <p>Get one email on Monday with everything that changed in your projects.</p>
      <ana-button slot="actions">Turn on</ana-button>
      <ana-button slot="actions" variant="ghost">Not now</ana-button>
    </ana-card>
  `,
};

/** Without a frame, for a row of things to look through. */
export const Plain = {
  args: { variant: 'plain' },
  render: ({ variant }) => html`
    <ana-card variant=${variant} style="max-width: 400px">
      <img slot="media" src=${image} alt="" />
      <h2 slot="heading"><a class="ana-link ana-link-card" href="#museum" @click=${stay}>A museum ticket in two steps</a></h2>
      <p>We took three steps out of the form, and more people finished it.</p>
    </ana-card>
  `,
};

export const WithoutActions = {
  name: 'Without buttons',
  render: ({ variant }) => html`
    <ana-card variant=${variant} style="max-width: 400px">
      <h2 slot="heading">Weekly summary</h2>
      <p>Your next email arrives on Monday.</p>
    </ana-card>
  `,
};

/** The image goes from edge to edge. */
export const WithImage = {
  name: 'With an image',
  render: ({ variant }) => html`
    <ana-card variant=${variant} style="max-width: 400px">
      <img slot="media" src=${image} alt="" />
      <h2 slot="heading">The new museum website</h2>
      <p>Buying a ticket now takes two steps.</p>
      <ana-button slot="actions" variant="secondary">Open project</ana-button>
    </ana-card>
  `,
};

/** A drawing at the bottom gets all the space that is left, so it also works in a card that is higher than its text, like in an `ana-bento`. */
export const WithDrawing = {
  name: 'With a drawing at the bottom',
  render: ({ variant }) => html`
    <ana-card variant=${variant} style="max-width: 400px; min-height: 480px">
      <h2 slot="heading">Drawn with scissors</h2>
      <p>Six shapes of paper, and no pencil.</p>
      <img slot="media-end" src=${image} alt="" />
    </ana-card>
  `,
};

/** One badge next to the title. */
export const WithBadge = {
  name: 'With a badge',
  render: ({ variant }) => html`
    <ana-card variant=${variant} style="max-width: 400px">
      <h2 slot="heading">Museum website</h2>
      <ana-badge slot="end" tone="positive">Live</ana-badge>
      <p>Buying a ticket now takes two steps.</p>
    </ana-card>
  `,
};

/** Or one small button. If the title is long, the button stays on the first line. */
export const WithButton = {
  name: 'With a button at the top',
  render: ({ variant }) => html`
    <ana-card variant=${variant} style="max-width: 400px">
      <h2 slot="heading">People who can change this project and invite others</h2>
      <ana-button slot="end" size="sm" variant="secondary">Edit</ana-button>
      <p>Robin de Vries and Sam Bakker.</p>
    </ana-card>
  `,
};

/** Press anywhere on the card. It is one link, in the title. */
export const WithLink = {
  name: 'The whole card is a link',
  render: ({ variant }) => html`
    <ana-card variant=${variant} style="max-width: 400px">
      <img slot="media" src=${image} alt="" />
      <h2 slot="heading"><a class="ana-link ana-link-card" href="#museum" @click=${stay}>A museum ticket in two steps</a></h2>
      <p>We took three steps out of the form, and more people finished it.</p>
    </ana-card>
  `,
};

/** A narrow card keeps its space inside. Only on a phone it gets less. Choose Mobile in the toolbar to see it. */
export const Narrow = {
  name: 'On a phone',
  render: ({ variant }) => html`
    <ana-card variant=${variant} style="max-width: 320px">
      <img slot="media" src=${image} alt="" />
      <h2 slot="heading">Museum website</h2>
      <ana-badge slot="end" tone="positive">Live</ana-badge>
      <p>Buying a ticket now takes two steps.</p>
      <ana-button slot="actions" variant="secondary">Open project</ana-button>
    </ana-card>
  `,
};
