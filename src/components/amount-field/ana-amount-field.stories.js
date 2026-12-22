import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Forms/Amount field',
  id: 'components-amount-field',
  component: 'ana-amount-field',
  tags: ['draft'],
  args: { label: 'Total of the bill', help: 'With the tip.', error: '', value: '', currency: 'EUR', disabled: false, required: false, name: '' },
  render: ({ label, help, error, value, currency, disabled, required, name }) => html`
    <ana-amount-field
      style="max-width: 360px"
      label=${label}
      help=${help}
      error=${error}
      .value=${value}
      currency=${currency}
      ?disabled=${disabled}
      ?required=${required}
      name=${name}
    ></ana-amount-field>
  `,
};

/** Type 12,5 and leave the field. A comma and a dot both work. */
export const Default = {};
export const Filled = { args: { value: '86.40' } };
export const Error = { args: { label: 'Sam pays', help: '', value: '90.00', error: 'This is more than the bill. Write 86.40 or less.' } };
/** The sign and the decimals come from the currency. A yen has no decimals. */
export const Currency = {
  render: () => html`
    <div style="display: grid; gap: var(--ana-space-4); max-width: 360px">
      <ana-amount-field label="Dinner in Boston" currency="USD" value="64.00"></ana-amount-field>
      <ana-amount-field label="Train to Zurich" currency="CHF" value="51.50"></ana-amount-field>
      <ana-amount-field label="Lunch in Kyoto" currency="JPY" value="3200"></ana-amount-field>
    </div>
  `,
};
/** Press Save without filling it in, or type a word. The form stops, and the error shows below the field. */
export const Required = {
  render: () => html`
    <form style="display: grid; gap: var(--ana-space-4); max-width: 320px" @submit=${(event) => event.preventDefault()}>
      <ana-amount-field label="Total of the bill" required></ana-amount-field>
      <div><ana-button type="submit">Save</ana-button></div>
    </form>
  `,
};
export const Disabled = { args: { value: '86.40', disabled: true } };
