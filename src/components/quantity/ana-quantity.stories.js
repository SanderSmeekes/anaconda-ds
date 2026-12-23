import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Forms/Quantity',
  id: 'components-quantity',
  component: 'ana-quantity',
  tags: ['draft'],
  args: { label: 'How many notebooks', value: 2, min: 1, max: 9, removable: false, size: 'md', name: '', disabled: false },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    value: { control: { type: 'number', min: 0 } },
    min: { control: { type: 'number', min: 0 } },
    max: { control: { type: 'number', min: 1 } },
  },
  render: ({ label, value, min, max, removable, size, name, disabled }) => html`
    <ana-quantity label=${label} .value=${value} min=${min} max=${max} ?removable=${removable} size=${size} name=${name} ?disabled=${disabled}></ana-quantity>
  `,
};

/** Press a button, and the number rolls up or down. */
export const Default = {};

/** At one, the minus is a bin. The page takes it out, and says how to get it back. */
export const Removable = { name: 'Can be taken out', args: { removable: true, value: 1 } };

export const Small = { args: { size: 'sm' } };

export const Disabled = { args: { disabled: true } };
