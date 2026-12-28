import { html } from 'lit';
import { live, toTitle, wait } from './shared.js';

export default { title: 'Patterns/What you really get', tags: ['!autodocs', 'draft'] };

const options = {
  money: {
    label: 'On your card',
    help: '€24.00, minus €4.50 for sending it back. It takes up to 5 days.',
    amount: '€19.50',
    button: 'Get €19.50 back',
    title: 'You get €19.50 back',
    text: 'It is on your card within 5 days.',
  },
  credit: {
    label: 'As shop credit',
    help: 'The full €24.00, because sending it back is free. Use it before 1 January 2028.',
    amount: '€24.00',
    button: 'Get €24.00 as credit',
    title: 'You have €24.00 to spend',
    text: 'It is in your account now. Use it before 1 January 2028.',
  },
};

/** Look at the button when you choose an option. Send it without an answer to see the error. */
export const Example = {
  render: live({ choice: '', isSending: false, isSent: false }, ({ choice, isSending, isSent }, update) => {
    const chosen = options[choice];
    const send = async (event) => {
      event.preventDefault();
      if (isSending) return;
      const root = update({ isSending: true });
      await wait(900);
      if (root.isConnected) toTitle(update({ isSending: false, isSent: true }));
    };
    if (isSent) {
      return html`
        <div class="title">
          <h3 class="ana-text-2xl-semibold" tabindex="-1">${chosen.title}</h3>
          <p class="ana-text-md-regular muted">${chosen.text}</p>
        </div>
        <ana-button variant="secondary" @click=${() => toTitle(update({ choice: '', isSent: false }))}>Start again</ana-button>
      `;
    }
    return html`
      <div class="title">
        <h3 class="ana-text-2xl-semibold" tabindex="-1">Your print goes back</h3>
        <p class="ana-text-md-regular muted">Print: The museum. You paid €24.00.</p>
      </div>
      <form @submit=${send}>
        <ana-radio-group
          variant="card"
          label="How do you want your money back?"
          name="money-back"
          required
          ?disabled=${isSending}
          .value=${choice}
          @change=${({ currentTarget }) => update({ choice: currentTarget.value })}
        >
          ${Object.entries(options).map(([value, { label, help, amount }]) => html`<ana-radio value=${value} label=${label} help=${help} end=${amount}></ana-radio>`)}
        </ana-radio-group>
        <ana-button-group label="Money back"><ana-button type="submit" ?loading=${isSending}>${chosen?.button ?? 'Get your money back'}</ana-button></ana-button-group>
      </form>
    `;
  }),
};
