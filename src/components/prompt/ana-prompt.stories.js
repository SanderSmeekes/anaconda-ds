import { html } from 'lit';
import '../../index.js';

// What a page does with it: it takes the text, makes the field empty, and stops if someone asks for it.
const send = (event) => {
  event.preventDefault();
  const prompt = event.target.querySelector('ana-prompt');
  prompt.value = '';
  prompt.loading = true;
};
const stop = ({ target }) => (target.loading = false);

export default {
  title: 'Components/Forms/Prompt',
  id: 'components-prompt',
  component: 'ana-prompt',
  tags: ['draft'],
  args: { label: 'Ask about your parcels', value: '', loading: false, disabled: false, name: '' },
  render: ({ label, value, loading, disabled, name }) => html`
    <form style="max-width: 480px" @submit=${send}>
      <ana-prompt label=${label} .value=${value} ?loading=${loading} ?disabled=${disabled} name=${name} @cancel=${stop}></ana-prompt>
    </form>
  `,
};

/** Type something and press Enter. The button is then Stop, until you press it or press Escape. */
export const Default = {};

/** It grows with the text, up to eight lines. After that, the text scrolls. */
export const LongText = {
  name: 'Long text',
  args: { value: 'My rain jacket did not come.\n\nThe app says that it was delivered on Tuesday, but I was home all day and nobody rang the bell. Can you look where it is, and ask the shop to send it again?' },
};

/** While it is busy, people can type their next message. They cannot send it yet, so Enter does nothing and the text stays. */
export const Loading = { args: { value: 'And where are my shoes?', loading: true } };

export const Disabled = { args: { disabled: true } };
