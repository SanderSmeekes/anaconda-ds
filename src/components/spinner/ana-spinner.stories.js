import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Loading/Spinner',
  id: 'components-spinner',
  component: 'ana-spinner',
  tags: ['draft'],
  args: { label: 'Opening your file', showLabel: false, size: 'md' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    showLabel: { control: 'boolean' },
  },
  render: ({ label, showLabel, size }) => html`<ana-spinner label=${label} ?show-label=${showLabel} size=${size}></ana-spinner>`,
};

export const Default = {};

/** For a wait of more than a few seconds, so people know what they wait for. */
export const WithText = { args: { showLabel: true } };

/** In the middle of a card that is still empty. The words are below the ring. */
export const InACard = {
  args: { label: 'We are checking your payment', showLabel: true, size: 'lg' },
  render: ({ label, showLabel, size }) => html`
    <ana-card style="max-width: 400px">
      <ana-spinner label=${label} ?show-label=${showLabel} size=${size} style="justify-self: center; padding-block: var(--ana-space-12)"></ana-spinner>
    </ana-card>
  `,
};
