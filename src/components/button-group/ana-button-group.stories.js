import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Actions/Button group',
  id: 'components-button-group',
  component: 'ana-button-group',
  tags: ['draft'],
  args: { label: 'Changes', orientation: 'horizontal' },
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
  },
  render: ({ label, orientation }) => html`
    <ana-button-group label=${label} orientation=${orientation} style="max-width: 360px">
      <ana-button>Save changes</ana-button>
      <ana-button variant="secondary">Save as draft</ana-button>
      <ana-button variant="ghost">Cancel</ana-button>
    </ana-button-group>
  `,
};

/** Choose a phone in the toolbar: every button fills the line, and is higher. */
export const Horizontal = {};

export const Vertical = { args: { orientation: 'vertical' } };

/** On a phone, the number keeps its place and the button takes the rest of the line. */
export const WithQuantity = {
  name: 'With a number',
  args: { label: 'Add to cart' },
  render: ({ label, orientation }) => html`
    <ana-button-group label=${label} orientation=${orientation} style="max-width: 360px">
      <ana-quantity label="How many: Notebook"></ana-quantity>
      <ana-button>Add to cart</ana-button>
    </ana-button-group>
  `,
};
