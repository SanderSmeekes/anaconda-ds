import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Skeleton',
  component: 'ana-skeleton',
  tags: ['draft'],
  args: { label: 'Your activity is loading', rows: 3 },
  render: ({ label, rows }) => html`<ana-skeleton label=${label} rows=${rows} style="max-width: 480px"></ana-skeleton>`,
};

export const Default = {};

/** The title of the card is already there, because the page knows it. */
export const InACard = {
  render: () => html`
    <ana-card style="max-width: 480px">
      <h2 slot="heading">Latest activity</h2>
      <ana-skeleton label="Your activity is loading" rows="4"></ana-skeleton>
    </ana-card>
  `,
};
