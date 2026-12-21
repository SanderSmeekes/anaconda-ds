import { html } from 'lit';
import './pb-switch.js';

export default {
  title: 'Components/Switch',
  component: 'pb-switch',
  args: { label: 'Email updates', checked: false, disabled: false },
  render: ({ label, checked, disabled }) =>
    html`<pb-switch label=${label} ?checked=${checked} ?disabled=${disabled}></pb-switch>`,
};

export const Off = {};
export const On = { args: { checked: true } };
export const Disabled = { args: { disabled: true } };
export const DisabledOn = { args: { checked: true, disabled: true } };
