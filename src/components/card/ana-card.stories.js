import { html } from 'lit';
import '../../index.js';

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
