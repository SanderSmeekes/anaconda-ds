import { html } from 'lit';
import '../../index.js';

const languages = ['Dansk', 'Deutsch', 'English', 'Español', 'Français', 'Italiano', 'Nederlands', 'Polski', 'Português', 'Suomi', 'Svenska', 'Türkçe'];
const options = (chosen) => languages.map((language) => html`<option value=${language} ?selected=${language === chosen}>${language}</option>`);

export default {
  title: 'Components/Forms/Select',
  id: 'components-select',
  component: 'ana-select',
  tags: ['draft'],
  args: { label: 'Language', help: 'For the menus and emails.', error: '', value: 'English', disabled: false, required: false, optional: false, name: '' },
  argTypes: { value: { control: 'select', options: languages } },
  render: ({ label, help, error, value, disabled, required, optional, name }) => html`
    <ana-select style="max-width: 320px" label=${label} help=${help} error=${error} .value=${value} ?disabled=${disabled} ?required=${required} ?optional=${optional} name=${name}>
      ${options()}
    </ana-select>
  `,
};

export const Default = {};

/** For a field that people can skip. The other fields say nothing, because people have to fill them in. */
export const Optional = { args: { optional: true } };

/** The first option says what to choose, and does not count as a choice. Press Save to see the error. */
export const Required = {
  render: () => html`
    <form style="display: grid; gap: var(--ana-space-4); max-width: 320px" @submit=${(event) => event.preventDefault()}>
      <ana-select label="Time zone" required>
        <option value="">Choose a time zone</option>
        <option value="Europe/London">London</option>
        <option value="Europe/Amsterdam">Amsterdam</option>
        <option value="Europe/Helsinki">Helsinki</option>
        <option value="America/New_York">New York</option>
        <option value="America/Los_Angeles">Los Angeles</option>
        <option value="Asia/Tokyo">Tokyo</option>
        <option value="Australia/Sydney">Sydney</option>
      </ana-select>
      <div><ana-button type="submit">Save</ana-button></div>
    </form>
  `,
};

export const Error = { args: { value: 'Suomi', error: 'We cannot send emails in Suomi yet. Choose another language.' } };

export const Disabled = { args: { disabled: true } };
