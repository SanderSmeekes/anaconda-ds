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
export const Disabled = { args: { value: 'robin@example.com', disabled: true } };
