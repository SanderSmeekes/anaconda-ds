import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Text field',
  component: 'ana-text-field',
  tags: ['draft'],
  args: { label: 'Email', help: 'We only use this to reply to you.', error: '', value: '', type: 'email', disabled: false, multiline: false },
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'tel', 'url', 'password'] },
  },
  render: ({ label, help, error, value, type, disabled, multiline }) => html`
    <ana-text-field
      style="max-width: 360px"
      label=${label}
      help=${help}
      error=${error}
      .value=${value}
      type=${type}
      ?disabled=${disabled}
      ?multiline=${multiline}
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

/** For a long answer. Enter starts a new line, and the person can make the field taller. */
export const Multiline = {
  args: { label: 'Why are you leaving?', help: 'Optional. We read every answer.', type: 'text', multiline: true },
};
