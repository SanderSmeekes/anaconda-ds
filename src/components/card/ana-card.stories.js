import { html } from 'lit';
import '../../index.js';
import museum from '../../blocks/images/museum.svg';

export default {
  title: 'Components/Card',
  component: 'ana-card',
  tags: ['draft'],
};

export const Default = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <h2 slot="heading">Weekly summary</h2>
      <p>Get one email on Monday with everything that changed in your projects.</p>
      <ana-button slot="actions">Turn on</ana-button>
      <ana-button slot="actions" variant="ghost">Not now</ana-button>
    </ana-card>
  `,
};

export const WithoutActions = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <h2 slot="heading">Weekly summary</h2>
      <p>Your next email arrives on Monday.</p>
    </ana-card>
  `,
};

/** The image goes from edge to edge. */
export const WithImage = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <img slot="media" src=${museum} alt="" />
      <h2 slot="heading">The new museum website</h2>
      <p>Buying a ticket now takes two steps.</p>
      <ana-button slot="actions" variant="secondary">Open project</ana-button>
    </ana-card>
  `,
};
