import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Card',
  component: 'pb-card',
};

export const Default = {
  render: () => html`
    <pb-card style="max-width: 400px">
      <h2 slot="heading">Weekly summary</h2>
      <p>Get one email on Monday with everything that changed in your projects.</p>
      <pb-button slot="actions">Turn on</pb-button>
      <pb-button slot="actions" variant="ghost">Not now</pb-button>
    </pb-card>
  `,
};

export const WithoutActions = {
  render: () => html`
    <pb-card style="max-width: 400px">
      <h2 slot="heading">Weekly summary</h2>
      <p>Your next email arrives on Monday.</p>
    </pb-card>
  `,
};
