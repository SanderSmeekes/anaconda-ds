import { html } from 'lit';
import '../../index.js';

const room = 'display: flex; align-items: center; gap: var(--ana-space-1); padding: 120px var(--ana-space-8)';

export default {
  title: 'Components/Toggletip',
  component: 'ana-toggletip',
  tags: ['draft'],
  args: { label: 'About storage', placement: 'top' },
  argTypes: { placement: { control: 'inline-radio', options: ['top', 'bottom'] } },
  render: ({ label, placement }) => html`
    <div class="ana-text-md-regular" style=${room}>
      18.4 of 50 GB used
      <ana-toggletip label=${label} placement=${placement}>Photos and files count. Messages do not.</ana-toggletip>
    </div>
  `,
};

/** Press the plus. It changes into a cross, and you press it again to close the text. */
export const Default = {};
export const Bottom = { args: { placement: 'bottom' } };

/** Unlike a tooltip, the text can have a link. */
export const WithLink = {
  args: { label: 'About your plan' },
  render: ({ label, placement }) => html`
    <div class="ana-text-md-regular" style=${room}>
      Pro plan, €12 per month
      <ana-toggletip label=${label} placement=${placement}>
        You pay once a year. You can stop at any time. <a href="#plans" @click=${(event) => event.preventDefault()}>Compare plans</a>
      </ana-toggletip>
    </div>
  `,
};
