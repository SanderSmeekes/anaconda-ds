import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Radio group',
  component: 'ana-radio-group',
  tags: ['draft'],
  args: { label: 'Who can see your profile?', help: '', error: '', value: 'team', disabled: false, required: false, name: '' },
  argTypes: { value: { control: 'inline-radio', options: ['', 'everyone', 'team', 'nobody'] } },
  render: ({ label, help, error, value, disabled, required, name }) => html`
    <ana-radio-group label=${label} help=${help} error=${error} value=${value} ?disabled=${disabled} ?required=${required} name=${name}>
      <ana-radio value="everyone" label="Everyone"></ana-radio>
      <ana-radio value="team" label="Only my team"></ana-radio>
      <ana-radio value="nobody" label="Nobody"></ana-radio>
    </ana-radio-group>
  `,
};

export const Default = {};
export const NothingChosen = { args: { value: '' } };
export const WithHelp = { args: { help: 'You can change this later.' } };
export const Error = { args: { value: '', error: 'Choose who can see your profile.' } };
export const Disabled = { args: { disabled: true } };

/** Each option can have its own help, and you can block one option. */
export const HelpPerOption = {
  render: () => html`
    <ana-radio-group label="How often do you want an email?" value="day">
      <ana-radio value="now" label="Right away" help="One email for every change."></ana-radio>
      <ana-radio value="day" label="Once a day" help="At 9:00, if something changed."></ana-radio>
      <ana-radio value="week" label="Once a week" help="Only on the Business plan." disabled></ana-radio>
    </ana-radio-group>
  `,
};
