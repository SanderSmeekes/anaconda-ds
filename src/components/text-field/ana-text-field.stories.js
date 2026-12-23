import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Forms/Text field',
  id: 'components-text-field',
  component: 'ana-text-field',
  tags: ['draft'],
  args: { label: 'Email', help: 'We only use this to reply to you.', error: '', value: '', type: 'email', currency: 'EUR', 'min-length': 0, min: '', max: '', autocomplete: 'email', disabled: false, required: false, optional: false, name: '' },
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'tel', 'url', 'password', 'amount', 'date'] },
    minLength: { table: { disable: true } },
    'min-length': { control: { type: 'number', min: 0 } },
    min: { control: 'text', if: { arg: 'type', eq: 'date' } },
    max: { control: 'text', if: { arg: 'type', eq: 'date' } },
    currency: { control: 'select', options: ['EUR', 'USD', 'GBP', 'CHF', 'JPY'], if: { arg: 'type', eq: 'amount' } },
  },
  render: ({ label, help, error, value, type, currency, 'min-length': minLength, min, max, autocomplete, disabled, required, optional, name }) => html`
    <ana-text-field
      style="max-width: 360px"
      label=${label}
      help=${help}
      error=${error}
      .value=${value}
      type=${type}
      currency=${currency}
      min-length=${minLength}
      min=${min}
      max=${max}
      autocomplete=${autocomplete}
      ?disabled=${disabled}
      ?required=${required}
      ?optional=${optional}
      name=${name}
    ></ana-text-field>
  `,
};

export const Default = {};

export const Filled = { args: { value: 'robin@example.com' } };

/** Press the eye to see what you typed. */
export const Password = { args: { label: 'Password', help: '', type: 'password', value: 'correct horse' } };

/** The calendar is the one of the browser, so it is in the language of the person, and it works on every phone. */
export const Date = { args: { label: 'Goes online', help: 'You can change this later.', type: 'date', autocomplete: '', value: '2027-01-12', min: '2026-12-22' } };

/** Type 12,5 and leave the field. A comma and a dot both work, and the value is always written the same way. */
export const Amount = { args: { label: 'Total of the bill', help: 'With the tip.', type: 'amount', autocomplete: '', value: '86.40' } };

/** The sign and the decimals come from the currency. A yen has no decimals. */
export const OtherCurrencies = {
  name: 'Amount in other currencies',
  render: () => html`
    <div style="display: grid; gap: var(--ana-space-4); max-width: 360px">
      <ana-text-field type="amount" label="Dinner in Boston" currency="USD" value="64.00"></ana-text-field>
      <ana-text-field type="amount" label="Train to Zurich" currency="CHF" value="51.50"></ana-text-field>
      <ana-text-field type="amount" label="Lunch in Kyoto" currency="JPY" value="3200"></ana-text-field>
    </div>
  `,
};

/** For a field that people can skip. The other fields say nothing, because people have to fill them in. */
export const Optional = { render: () => html`<div style="max-width: 360px"><ana-text-field label="Phone" type="tel" help="Only if we cannot find your door." optional></ana-text-field></div>` };

/** Press Save without filling it in. The form stops, and the error shows below the field. */
export const Required = {
  render: () => html`
    <form style="display: grid; gap: var(--ana-space-4); max-width: 320px" @submit=${(event) => event.preventDefault()}>
      <ana-text-field label="Project name" required></ana-text-field>
      <div><ana-button type="submit">Save</ana-button></div>
    </form>
  `,
};

/** Type half an address or a short password, and press Sign up. The field says what is wrong, and the error goes away when it is right. */
export const Checks = {
  name: 'Checks an email address',
  render: () => html`
    <form style="display: grid; gap: var(--ana-space-4); max-width: 320px" @submit=${(event) => event.preventDefault()}>
      <ana-text-field label="Email" type="email" autocomplete="email" required></ana-text-field>
      <ana-text-field label="Password" type="password" min-length="8" help="At least 8 characters." autocomplete="new-password" required></ana-text-field>
      <div><ana-button type="submit">Sign up</ana-button></div>
    </form>
  `,
};

export const Error = {
  args: { value: 'robin@example', error: 'Add the last part of the address, like .com.' },
};

export const Disabled = { args: { value: 'robin@example.com', disabled: true } };
