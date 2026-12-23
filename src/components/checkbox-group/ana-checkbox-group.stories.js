import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Forms/Checkbox group',
  id: 'components-checkbox-group',
  component: 'ana-checkbox-group',
  tags: ['draft'],
  args: { label: 'What do you like to read about?', help: '', error: '', required: false },
  render: ({ label, help, error, required }) => html`
    <ana-checkbox-group label=${label} help=${help} error=${error} ?required=${required}>
      <ana-checkbox name="topic" value="design" label="Design" checked></ana-checkbox>
      <ana-checkbox name="topic" value="people" label="People"></ana-checkbox>
      <ana-checkbox name="topic" value="technology" label="Technology"></ana-checkbox>
    </ana-checkbox-group>
  `,
};

export const Default = {};

export const WithHelp = { name: 'With help', args: { help: 'You can change this later.' } };

/** Try it: turn everything off and press Save. */
export const Required = {
  args: { required: true },
  render: ({ label, help, error, required }) => html`
    <form style="display: grid; gap: var(--ana-space-4)" @submit=${(event) => event.preventDefault()}>
      <ana-checkbox-group label=${label} help=${help} error=${error} ?required=${required}>
        <ana-checkbox name="topic" value="design" label="Design"></ana-checkbox>
        <ana-checkbox name="topic" value="people" label="People"></ana-checkbox>
        <ana-checkbox name="topic" value="technology" label="Technology"></ana-checkbox>
      </ana-checkbox-group>
      <ana-button-group label="Topics"><ana-button type="submit">Save</ana-button></ana-button-group>
    </form>
  `,
};

export const Error = {
  args: { error: 'Choose at least one.' },
  render: ({ label, help, error, required }) => html`
    <ana-checkbox-group label=${label} help=${help} error=${error} ?required=${required}>
      <ana-checkbox name="topic" value="design" label="Design"></ana-checkbox>
      <ana-checkbox name="topic" value="people" label="People"></ana-checkbox>
    </ana-checkbox-group>
  `,
};
