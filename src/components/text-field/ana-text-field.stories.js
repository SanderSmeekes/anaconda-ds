import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Text field',
  component: 'ana-text-field',
  tags: ['draft'],
  args: { label: 'Email', help: 'We only use this to reply to you.', error: '', value: '', type: 'email', disabled: false },
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'tel', 'url', 'password'] },
  },
  render: ({ label, help, error, value, type, disabled }) => html`
    <ana-text-field
      style="max-width: 360px"
      label=${label}
      help=${help}
      error=${error}
      .value=${value}
      type=${type}
      ?disabled=${disabled}
    ></ana-text-field>
  `,
};

export const Default = {};
export const Filled = { args: { value: 'robin@example.com' } };
export const Error = {
  args: { value: 'robin@example', error: 'Add the last part of the address, like .com.' },
};

/** Press the eye to see what you typed. */
export const Password = { args: { label: 'Password', help: '', type: 'password', value: 'correct horse' } };
/** Press Save without filling it in. The form stops, and the error shows below the field. */
export const Required = {
  render: () => html`
    <form style="display: grid; gap: var(--ana-space-4); max-width: 320px" @submit=${(event) => event.preventDefault()}>
      <ana-text-field label="Project name" required></ana-text-field>
      <div><ana-button type="submit">Save</ana-button></div>
    </form>
  `,
};

export const Disabled = { args: { value: 'robin@example.com', disabled: true } };
