import { html, render } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '../../index.js';
import museum from '../../blocks/images/museum.svg';
import boat from '../../blocks/images/boat.svg';
import palette from '../../blocks/images/palette.svg';

export default {
  title: 'Components/Forms/Checkbox group',
  id: 'components-checkbox-group',
  component: 'ana-checkbox-group',
  tags: ['draft'],
  args: { label: 'What do you like to read about?', help: '', error: '', required: false, variant: 'inline' },
  argTypes: { variant: { control: 'inline-radio', options: ['inline', 'card'] } },
  render: ({ label, help, error, required, variant }) => html`
    <ana-checkbox-group variant=${variant} label=${label} help=${help} error=${error} ?required=${required}>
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

const bought = [
  { id: 'print', what: 'the print', label: 'Print: The museum', help: 'A3, on thick paper.', end: '€24.00', image: museum },
  { id: 'cards', what: 'the postcards', label: 'Postcards: A week on a boat', help: 'Set of 8, with envelopes.', end: '€12.50', image: boat },
  { id: 'notebook', what: 'the notebook', label: 'Notebook: Fewer colours', help: 'A5, 120 pages with dots.', end: '€9.50', image: palette },
];
const things = (chosen) =>
  bought.map(
    ({ id, label, help, end, image }) => html`
      <ana-checkbox name="what" value=${id} label=${label} help=${help} end=${end} ?checked=${chosen.includes(id)}><img slot="start" src=${image} alt="" /></ana-checkbox>
    `,
  );

/** For things with a picture or a price. You can press the whole card. */
export const Card = {
  args: { label: 'What do you want to send back?', variant: 'card' },
  render: ({ label, help, error, required, variant }) => html`
    <ana-checkbox-group style="width: min(480px, 100%)" variant=${variant} label=${label} help=${help} error=${error} ?required=${required}>${things(['print'])}</ana-checkbox-group>
  `,
};

const questions = (chosen) =>
  bought
    .filter(({ id }) => chosen.includes(id))
    .map(
      ({ id, what }) => html`
        <ana-select label=${`Why do you send back ${what}?`} name=${`why-${id}`} required>
          <option value="">Choose a reason</option>
          <option value="mind">I changed my mind</option>
          <option value="different">It looks different from the picture</option>
          <option value="broken">It is damaged</option>
          <option value="wrong">It is not what I ordered</option>
        </ana-select>
      `,
    );
const ask = ({ currentTarget }) => {
  const chosen = [...currentTarget.querySelectorAll('ana-checkbox')].filter(({ checked }) => checked).map(({ value }) => value);
  render(questions(chosen), currentTarget.nextElementSibling);
};

/** The questions are below the group and name the thing, so the list never moves. Try it: choose the notebook too. */
export const WithAQuestionForEach = {
  name: 'With a question for each',
  args: { label: 'What do you want to send back?', variant: 'card', required: true },
  render: ({ label, help, error, required, variant }) => html`
    <form style="display: grid; gap: var(--ana-space-6); width: min(480px, 100%)" @submit=${(event) => event.preventDefault()}>
      <ana-checkbox-group variant=${variant} label=${label} help=${help} error=${error} ?required=${required} @change=${ask}>${things(['print', 'cards'])}</ana-checkbox-group>
      <div style="display: grid; gap: var(--ana-space-4)" ${ref((part) => part && !part.hasChildNodes() && render(questions(['print', 'cards']), part))}></div>
      <ana-button-group label="Send back"><ana-button type="submit">Choose how to send it</ana-button></ana-button-group>
    </form>
  `,
};
