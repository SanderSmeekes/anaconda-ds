import { html } from 'lit';
import '../../index.js';

const room = 'display: flex; align-items: center; gap: var(--ana-space-1); padding: 120px var(--ana-space-8)';

export default {
  title: 'Components/Overlays/Toggletip',
  id: 'components-toggletip',
  component: 'ana-toggletip',
  tags: ['draft'],
  args: { label: 'About storage', icon: 'add', placement: 'top' },
  argTypes: {
    icon: { control: 'inline-radio', options: ['add', 'info'] },
    placement: { control: 'inline-radio', options: ['top', 'bottom'] },
  },
  render: ({ label, icon, placement }) => html`
    <div class="ana-text-md-regular" style=${room}>
      18.4 of 50 GB used
      <ana-toggletip label=${label} icon=${icon} placement=${placement}>Photos and files count. Messages do not.</ana-toggletip>
    </div>
  `,
};

/** Press the plus. It changes into a cross, and you press it again to close the text. */
export const Default = {};

/** The "i" does not change shape, because it does not look like a cross. */
export const Info = { args: { icon: 'info' } };

export const Bottom = { args: { placement: 'bottom' } };

/** Unlike a tooltip, the text can have a link. */
export const WithLink = {
  name: 'With a link',
  args: { label: 'About your plan' },
  render: ({ label, icon, placement }) => html`
    <div class="ana-text-md-regular" style=${room}>
      Pro plan, €12 per month
      <ana-toggletip label=${label} icon=${icon} placement=${placement}>
        You pay once a year. You can stop at any time. <a class="ana-link" href="#plans" @click=${(event) => event.preventDefault()}>Compare plans</a>
      </ana-toggletip>
    </div>
  `,
};
