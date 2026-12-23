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

export const Horizontal = {};

export const Vertical = { args: { orientation: 'vertical' } };
