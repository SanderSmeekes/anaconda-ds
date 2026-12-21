import { html } from 'lit';
import './pb-button.js';

export default {
  title: 'Components/Button',
  component: 'pb-button',
  args: { label: 'Save changes', variant: 'primary', size: 'md', disabled: false },
  argTypes: {
    label: { control: 'text', description: 'Text in the default slot.' },
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  render: ({ label, variant, size, disabled }) =>
    html`<pb-button variant=${variant} size=${size} ?disabled=${disabled}>${label}</pb-button>`,
};

export const Primary = {};
export const Secondary = { args: { variant: 'secondary' } };
export const Ghost = { args: { variant: 'ghost' } };
export const Small = { args: { size: 'sm' } };
export const Disabled = { args: { disabled: true } };
