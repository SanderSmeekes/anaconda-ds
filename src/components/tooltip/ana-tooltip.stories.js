import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Overlays/Tooltip',
  id: 'components-tooltip',
  component: 'ana-tooltip',
  tags: ['draft'],
  args: { text: 'Everyone with the link can see it', placement: 'top' },
  argTypes: {
    placement: { control: 'inline-radio', options: ['top', 'bottom'] },
  },
  render: ({ text, placement }) => html`
    <div style="padding: var(--ana-space-8)">
      <ana-tooltip text=${text} placement=${placement}><ana-button variant="secondary">Share</ana-button></ana-tooltip>
    </div>
  `,
};

export const Top = {};

export const Bottom = { args: { placement: 'bottom' } };

/** Wait on the first button, then move to the others. Only the first hint makes you wait. */
export const Group = {
  name: 'More than one',
  render: () => html`
    <div style="display: flex; gap: var(--ana-space-1); padding: var(--ana-space-8)">
      <ana-tooltip text="Make a copy in this project"><ana-button variant="ghost">Copy</ana-button></ana-tooltip>
      <ana-tooltip text="Everyone with the link can see it"><ana-button variant="ghost">Share</ana-button></ana-tooltip>
      <ana-tooltip text="You can restore it for 30 days"><ana-button variant="ghost">Archive</ana-button></ana-tooltip>
    </div>
  `,
};
