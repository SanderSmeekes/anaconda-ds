import { html } from 'lit';
import './ana-button.js';

export default {
  title: 'Components/Button',
  component: 'ana-button',
  tags: ['draft'],
  args: { label: 'Button', variant: 'primary', size: 'md', disabled: false, loading: false },
  argTypes: {
    label: { control: 'text', description: 'Text in the default slot.' },
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'critical'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  render: ({ label, variant, size, disabled, loading }) =>
    html`<ana-button variant=${variant} size=${size} ?disabled=${disabled} ?loading=${loading}>${label}</ana-button>`,
};

export const Primary = {};
export const Secondary = { args: { variant: 'secondary' } };
export const Ghost = { args: { variant: 'ghost' } };
export const Critical = { args: { variant: 'critical', label: 'Delete account' } };
export const Small = { args: { size: 'sm' } };
export const Disabled = { args: { disabled: true } };
export const Loading = { args: { loading: true } };

/** Click to see the label change into a spinner and back. */
export const SaveAndWait = {
  render: () => html`
    <ana-button
      @click=${({ currentTarget: button }) => {
        button.loading = true;
        setTimeout(() => (button.loading = false), 1500);
      }}
      >Save changes</ana-button
    >
  `,
};
