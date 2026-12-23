import { html } from 'lit';
import './ana-switch.js';

export default {
  title: 'Components/Forms/Switch',
  id: 'components-switch',
  component: 'ana-switch',
  tags: ['draft'],
  args: { label: 'Email updates', help: '', checked: false, disabled: false, placement: 'start', name: '' },
  argTypes: { placement: { control: 'inline-radio', options: ['start', 'end'] } },
  render: ({ label, help, checked, disabled, placement, name }) =>
    html`<ana-switch label=${label} help=${help} ?checked=${checked} ?disabled=${disabled} placement=${placement} name=${name}></ana-switch>`,
};

export const Off = {};

export const On = { args: { checked: true } };

export const WithHelp = { name: 'With help', args: { checked: true, help: 'One email on Monday, with everything that changed.' } };

export const AtTheEnd = { name: 'At the end of a row', args: { ...WithHelp.args, placement: 'end' } };

export const Disabled = { args: { disabled: true } };

export const DisabledOn = { name: 'Disabled and on', args: { checked: true, disabled: true } };
