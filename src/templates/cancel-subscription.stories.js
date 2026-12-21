import { html } from 'lit';
import '../index.js';
import './cancel-subscription.css';

export default {
  title: 'Templates/Cancel subscription',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const parts = (root) =>
  Object.fromEntries([...root.querySelectorAll('[data-part]')].map((element) => [element.dataset.part, element]));

// There is no server, so taking the offer only waits a moment.
async function takeOffer(event) {
  const button = event.currentTarget;
  if (button.loading) return;
  button.loading = true;
  await wait(1000);
  const banner = button.closest('ana-banner');
  banner.tone = 'positive';
  banner.querySelector('p').textContent = 'Done. You pay €4 a month for the next 3 months, and you keep Pro.';
  button.remove();
}

// One button sends the email choice, the reason and the cancellation together.
async function cancel(event) {
  event.preventDefault();
  const { submit, done } = parts(event.currentTarget);
  if (submit.loading) return;
  done.hidden = true;
  submit.loading = true;
  await wait(1500);
  submit.loading = false;
  done.hidden = false;
}

// The message was about the last time, so it goes away when something changes.
function hideDone(event) {
  parts(event.currentTarget).done.hidden = true;
}

/** Try it: take the offer, or change the choices and cancel. */
export const Default = {
  render: () => html`
    <div class="cancel-subscription">
      <main>
        <h1 class="ana-text-3xl-semibold">Cancel your subscription</h1>

        <ana-banner tone="info">
          <p>Stay with us and pay 50% less for the next 3 months.</p>
          <ana-button slot="actions" variant="secondary" size="sm" @click=${takeOffer}>Get 50% off</ana-button>
        </ana-banner>

        <form novalidate @submit=${cancel} @input=${hideDone} @change=${hideDone}>
          <ana-card>
            <h2 slot="heading">Your plan</h2>
            <div class="plan">
              <p class="ana-text-lg-semibold">Pro, monthly</p>
              <p class="ana-text-md-regular">€8 a month, paid on the 20th</p>
            </div>
            <p class="ana-text-sm-regular muted">If you cancel, you keep Pro until 20 January 2027. After that, your account moves to Free.</p>
          </ana-card>

          <ana-card>
            <h2 slot="heading">Before you go</h2>
            <div class="fields">
              <ana-checkbox
                name="emails"
                label="Send me emails about news and offers"
                help="Turn this off to stop them. We still send bills and messages about your account."
                checked
              ></ana-checkbox>
              <ana-text-field
                name="reason"
                label="Why are you leaving?"
                help="Optional. We read every answer."
                multiline
              ></ana-text-field>
            </div>
          </ana-card>

          <div class="submit">
            <ana-button data-part="submit" type="submit" variant="critical">Cancel subscription</ana-button>
            <div role="status"><ana-badge data-part="done" tone="positive" hidden>Subscription cancelled</ana-badge></div>
          </div>
        </form>
      </main>
    </div>
  `,
};
