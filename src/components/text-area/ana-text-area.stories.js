import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Forms/Text area',
  id: 'components-text-area',
  component: 'ana-text-area',
  tags: ['draft'],
  args: { label: 'Why are you leaving?', help: 'Optional. We read every answer.', error: '', value: '', disabled: false, required: false, optional: false, name: '' },
  render: ({ label, help, error, value, disabled, required, optional, name }) => html`
    <ana-text-area
      style="max-width: 480px"
      label=${label}
      help=${help}
      error=${error}
      .value=${value}
      ?disabled=${disabled}
      ?required=${required}
      ?optional=${optional}
      name=${name}
    ></ana-text-area>
  `,
};

/** Type a few lines. After three lines, the field grows. */
export const Default = {};

export const Filled = {
  args: { label: 'About this project', help: 'Your team sees this.', value: 'The new website for the museum.\n\nWe start with the page for tickets, because most people come for that.' },
};

/** For a field that people can skip. The other fields say nothing, because people have to fill them in. */
export const Optional = { render: () => html`<div style="max-width: 360px"><ana-text-area label="Why are you leaving?" optional></ana-text-area></div>` };

export const Error = {
  args: { label: 'About this project', error: 'Write at least one sentence, so your team knows what this is.' },
};

export const Disabled = { args: { value: 'I do not use it enough.', disabled: true } };
