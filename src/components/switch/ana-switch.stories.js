import { html } from 'lit';
import './ana-switch.js';

export default {
  title: 'Components/Switch',
  component: 'ana-switch',
  tags: ['draft'],
  args: { label: 'Email updates', checked: false, disabled: false },
  render: ({ label, checked, disabled }) =>
    html`<ana-switch label=${label} ?checked=${checked} ?disabled=${disabled}></ana-switch>`,
};

export const Off = {};
export const On = { args: { checked: true } };
export const Disabled = { args: { disabled: true } };
export const DisabledOn = { args: { checked: true, disabled: true } };
