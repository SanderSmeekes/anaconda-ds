import { html } from 'lit';
import '../../index.js';
import museum from '../../blocks/images/museum.svg';

export default {
  title: 'Components/Forms/Checkbox',
  id: 'components-checkbox',
  component: 'ana-checkbox',
  tags: ['draft'],
  args: { label: 'I agree to the terms', help: '', error: '', checked: false, disabled: false, required: false, name: '', value: 'on', variant: 'inline', end: '' },
  argTypes: { variant: { control: 'inline-radio', options: ['inline', 'card'] } },
  render: ({ label, help, error, checked, disabled, required, name, value, variant, end }) => html`
    <ana-checkbox label=${label} help=${help} error=${error} ?checked=${checked} ?disabled=${disabled} ?required=${required} name=${name} value=${value} variant=${variant} end=${end}></ana-checkbox>
  `,
};

export const Off = {};

export const On = { args: { checked: true } };

export const WithHelp = { name: 'With help', args: { label: 'Keep me logged in', help: 'Do not use this on a shared computer.' } };

export const Error = { args: { error: 'Agree to the terms to make an account.' } };

export const Disabled = { args: { disabled: true } };

export const DisabledOn = { name: 'Disabled and on', args: { checked: true, disabled: true } };

/** Mostly in an `ana-checkbox-group`, for things with a picture or a price. */
export const Card = {
  args: { label: 'Print: The museum', help: 'A3, on thick paper.', end: '€24.00', variant: 'card', checked: true, name: 'what', value: 'print' },
  render: ({ label, help, error, checked, disabled, required, name, value, variant, end }) => html`
    <ana-checkbox style="width: min(480px, 100%)" label=${label} help=${help} error=${error} ?checked=${checked} ?disabled=${disabled} ?required=${required} name=${name} value=${value} variant=${variant} end=${end}
      ><img slot="start" src=${museum} alt=""
    /></ana-checkbox>
  `,
};
