import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Forms/Checkbox',
  id: 'components-checkbox',
  component: 'ana-checkbox',
  tags: ['draft'],
  args: { label: 'I agree to the terms', help: '', error: '', checked: false, disabled: false, required: false, name: '', value: 'on' },
  render: ({ label, help, error, checked, disabled, required, name, value }) => html`
    <ana-checkbox label=${label} help=${help} error=${error} ?checked=${checked} ?disabled=${disabled} ?required=${required} name=${name} value=${value}></ana-checkbox>
  `,
};

export const Off = {};

export const On = { args: { checked: true } };

export const WithHelp = { name: 'With help', args: { label: 'Keep me logged in', help: 'Do not use this on a shared computer.' } };

export const Error = { args: { error: 'Agree to the terms to make an account.' } };

export const Disabled = { args: { disabled: true } };

export const DisabledOn = { name: 'Disabled and on', args: { checked: true, disabled: true } };
