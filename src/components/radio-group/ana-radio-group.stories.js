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
    variant: { control: 'inline-radio', options: ['inline', 'card', 'tile'] },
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

/** Every option is a card, with a short text at the end. You can press the whole card. Does every option end with another amount, like after a fee? Look at the pattern [What you really get](?path=/docs/patterns-what-you-really-get--docs). */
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

/** Small cards next to each other, for something short like a time. A time that is full stays, so people see that it exists. */
export const Tile = {
  name: 'As small cards',
  args: { variant: 'tile', label: 'Time', value: '14:30' },
  argTypes: { value: { control: 'inline-radio', options: ['', '14:00', '14:30', '15:00', '16:00'] } },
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
      ${['14:00', '14:30', '15:00', '15:30', '16:00', '16:30'].map((time) => html`<ana-radio value=${time} label=${time} ?disabled=${time === '15:30'}></ana-radio>`)}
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
