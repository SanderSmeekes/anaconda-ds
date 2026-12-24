import { html } from 'lit';
import { live, toTitle, wait } from './shared.js';

export default { title: 'Patterns/A task in steps', tags: ['!autodocs', 'draft'] };

const days = { thursday: 'Thursday 21 January', friday: 'Friday 22 January', saturday: 'Saturday 23 January' };
const names = ['Day', 'Your name', 'Check'];

/** Go on without an answer, and go back after an answer. */
export const Example = {
  render: live({ step: 1, day: '', name: '', isSent: false }, (state, update) => {
    const { step, day, name, isSent } = state;
    const go = (to) => toTitle(update({ step: to }));
    const next = async (event) => {
      event.preventDefault();
      if (step < 3) return go(step + 1);
      const button = event.currentTarget.querySelector('[type="submit"]');
      if (button.loading) return;
      button.loading = true;
      await wait(900);
      if (button.isConnected) toTitle(update({ isSent: true }));
    };
    if (isSent) {
      return html`
        <div class="title">
          <h3 class="ana-text-2xl-semibold" tabindex="-1">You are booked for ${days[day]}</h3>
          <p class="ana-text-md-regular muted">See you then, ${name}.</p>
        </div>
        <ana-button variant="secondary" @click=${() => toTitle(update({ step: 1, day: '', name: '', isSent: false }))}>Start again</ana-button>
      `;
    }
    return html`
      <ana-stepper label="Your visit" current=${step} can-go-back @back=${({ detail }) => go(detail)}>${names.map((label) => html`<ana-step label=${label}></ana-step>`)}</ana-stepper>
      <div class="title">
        <h3 class="ana-text-2xl-semibold" tabindex="-1">${['When do you want to come?', 'Who can we expect?', 'Is this right?'][step - 1]}</h3>
        ${step === 2 ? html`<p class="ana-text-md-regular muted">You come on ${days[day]}.</p>` : ''}
      </div>
      <form @submit=${next}>
        ${step === 1
          ? html`
              <ana-radio-group label="Day" name="day" required .value=${day} @change=${({ currentTarget }) => update({ day: currentTarget.value })}>
                ${Object.entries(days).map(([value, label]) => html`<ana-radio value=${value} label=${label}></ana-radio>`)}
              </ana-radio-group>
            `
          : step === 2
            ? html`<ana-text-field label="Name" name="name" required .value=${name} @input=${({ currentTarget }) => update({ name: currentTarget.value })}></ana-text-field>`
            : html`<ana-facts><ana-fact label="Day">${days[day]}</ana-fact><ana-fact label="Name">${name}</ana-fact></ana-facts>`}
        <ana-button-group label="Go on or back">
          <ana-button type="submit">${['Fill in your name', 'Check it', 'Book your visit'][step - 1]}</ana-button>
          ${step > 1 ? html`<ana-button variant="ghost" @click=${() => go(step - 1)}>Back to ${step === 2 ? 'the day' : 'your name'}</ana-button>` : ''}
        </ana-button-group>
      </form>
    `;
  }),
};
