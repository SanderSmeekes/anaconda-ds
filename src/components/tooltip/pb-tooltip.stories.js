import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Tooltip',
  component: 'pb-tooltip',
  args: { text: 'Everyone with the link can see it', placement: 'top' },
  argTypes: {
    placement: { control: 'inline-radio', options: ['top', 'bottom'] },
  },
  render: ({ text, placement }) => html`
    <div style="padding: var(--pb-space-8)">
      <pb-tooltip text=${text} placement=${placement}><pb-button variant="secondary">Share</pb-button></pb-tooltip>
    </div>
  `,
};

export const Top = {};
export const Bottom = { args: { placement: 'bottom' } };

/** Wait on the first button, then move to the others. Only the first hint makes you wait. */
export const Group = {
  render: () => html`
    <div style="display: flex; gap: var(--pb-space-1); padding: var(--pb-space-8)">
      <pb-tooltip text="Make a copy in this project"><pb-button variant="ghost">Copy</pb-button></pb-tooltip>
      <pb-tooltip text="Everyone with the link can see it"><pb-button variant="ghost">Share</pb-button></pb-tooltip>
      <pb-tooltip text="You can restore it for 30 days"><pb-button variant="ghost">Archive</pb-button></pb-tooltip>
    </div>
  `,
};
