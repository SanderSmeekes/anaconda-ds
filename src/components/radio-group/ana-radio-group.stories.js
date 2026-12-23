import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Forms/Radio group',
  id: 'components-radio-group',
  component: 'ana-radio-group',
  tags: ['draft'],
  args: { label: 'Who can see your profile?', help: '', error: '', value: 'team', disabled: false, required: false, name: '', variant: 'inline' },
  argTypes: {
    value: { control: 'inline-radio', options: ['', 'everyone', 'team', 'nobody'] },
    variant: { control: 'inline-radio', options: ['inline', 'card'] },
  },
  render: ({ label, help, error, value, disabled, required, name, variant }) => html`
    <ana-radio-group label=${label} help=${help} error=${error} value=${value} ?disabled=${disabled} ?required=${required} name=${name} variant=${variant}>
      <ana-radio value="everyone" label="Everyone"></ana-radio>
      <ana-radio value="team" label="Only my team"></ana-radio>
      <ana-radio value="nobody" label="Nobody"></ana-radio>
    </ana-radio-group>
  `,
};

export const Default = {};

/** Every option is a card, with a short text at the end. You can press the whole card. */
export const Card = {
  name: 'As cards',
  args: { variant: 'card', label: 'How do you want to get it?', value: 'standard' },
  argTypes: { value: { control: 'inline-radio', options: ['', 'standard', 'evening', 'shop'] } },
  render: ({ label, help, error, value, disabled, required, name, variant }) => html`
    <ana-radio-group
      label=${label}
      help=${help}
      error=${error}
      value=${value}
      ?disabled=${disabled}
      ?required=${required}
      name=${name}
      variant=${variant}
      style="width: 480px; max-width: 100%"
    >
      <ana-radio value="standard" label="Standard" help="Thursday 24 December, during the day." end="€3.95"></ana-radio>
      <ana-radio value="evening" label="Evening" help="Wednesday 23 December, between 18:00 and 22:00." end="€6.95"></ana-radio>
      <ana-radio value="shop" label="Pick it up" help="At a shop near you, from Thursday 24 December." end="Free"></ana-radio>
    </ana-radio-group>
  `,
};

export const NothingChosen = { name: 'Nothing chosen yet', args: { value: '' } };

export const WithHelp = { name: 'With help', args: { help: 'You can change this later.' } };

/** Each option can have its own help, and you can block one option. */
export const HelpPerOption = {
  name: 'With help per option',
  render: () => html`
    <ana-radio-group label="How often do you want an email?" value="day">
      <ana-radio value="now" label="Right away" help="One email for every change."></ana-radio>
      <ana-radio value="day" label="Once a day" help="At 9:00, if something changed."></ana-radio>
      <ana-radio value="week" label="Once a week" help="Only on the Business plan." disabled></ana-radio>
    </ana-radio-group>
  `,
};

export const Error = { args: { value: '', error: 'Choose who can see your profile.' } };

export const Disabled = { args: { disabled: true } };
