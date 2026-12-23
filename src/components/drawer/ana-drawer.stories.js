import { html } from 'lit';
import '../../index.js';

const show = ({ currentTarget: button }) => (button.nextElementSibling.open = true);
const close = ({ currentTarget: button }) => (button.closest('ana-drawer').open = false);

export default {
  title: 'Components/Overlays/Drawer',
  id: 'components-drawer',
  component: 'ana-drawer',
  tags: ['draft'],
  args: { heading: 'Filter projects', placement: 'end', open: false },
  argTypes: { placement: { control: 'inline-radio', options: ['start', 'end'] } },
  render: ({ heading, placement, open }) => html`
    <ana-button variant="secondary" @click=${show}>Filter</ana-button>
    <ana-drawer heading=${heading} placement=${placement} ?open=${open}>
      <ana-text-field label="Name"></ana-text-field>
      <ana-radio-group label="Changed" value="week">
        <ana-radio value="day" label="Today"></ana-radio>
        <ana-radio value="week" label="This week"></ana-radio>
        <ana-radio value="all" label="Any time"></ana-radio>
      </ana-radio-group>
      <ana-checkbox label="Only my projects" checked></ana-checkbox>
      <ana-button slot="actions" @click=${close}>Show 8 projects</ana-button>
      <ana-button slot="actions" variant="ghost" @click=${close}>Cancel</ana-button>
    </ana-drawer>
  `,
};

/** Press the button. The page behind it stays where it was. Choose Mobile in the toolbar to see it come from the bottom. */
export const End = {};

export const Start = { args: { placement: 'start' } };

/** Only to read something, so there are no actions. */
export const WithoutActions = {
  name: 'Without buttons',
  args: { heading: 'Photo library' },
  render: ({ heading, placement, open }) => html`
    <ana-button variant="secondary" @click=${show}>Show details</ana-button>
    <ana-drawer heading=${heading} placement=${placement} ?open=${open}>
      <div><ana-badge tone="positive">Published</ana-badge></div>
      <p>38 of 412 photos still need a description.</p>
      <p>Sam changed it yesterday at 16:20.</p>
    </ana-drawer>
  `,
};
