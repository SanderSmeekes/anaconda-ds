import { html } from 'lit';
import '../index.js';
import './cancel-subscription.css';

export default {
  title: 'Templates/Cancel subscription',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Someone stays or leaves, never both. So the page shows only the part that is true now.
async function finish(button, name) {
  const main = button.closest('main');
  const part = (id) => main.querySelector(`[data-part="${id}"]`);
  const buttons = [...part('choose').querySelectorAll('ana-button')];
  if (buttons.some(({ loading }) => loading)) return;
  for (const other of buttons) other.disabled = other !== button;
  button.loading = true;
  // There is no server, so this only waits a moment.
  await wait(1200);
  part('choose').hidden = true;
  part(name).hidden = false;
  // The button is gone, so the focus goes to the new title. A screen reader then reads it.
  part(name).querySelector('h1').focus();
}

const stay = ({ currentTarget }) => finish(currentTarget, 'stayed');

// One button sends the email choice, the reason and the cancellation together.
// Ending a subscription asks first. The modal sends the form, and Escape keeps everything as it was.
function cancel(event) {
  event.preventDefault();
  event.currentTarget.closest('main').querySelector('ana-modal').open = true;
}

function confirm({ currentTarget }) {
  const main = currentTarget.closest('main');
  const form = main.querySelector('form');
  currentTarget.closest('ana-modal').open = false;
  main.querySelector('[data-part="no-emails"]').hidden = form.querySelector('[name="emails"]').checked;
  finish(form.querySelector('[type="submit"]'), 'cancelled');
}

const keep = ({ currentTarget }) => (currentTarget.closest('ana-modal').open = false);

/** Try it: take the offer, or change the choices and cancel. Reload the story to start again. */
export const Default = {
  render: () => html`
    <div class="cancel-subscription">
      <main>
        <div data-part="choose">
          <h1 class="ana-text-3xl-semibold">Cancel your subscription</h1>

          <ana-banner tone="info">
            <p>Stay with us and pay 50% less for the next 3 months.</p>
            <ana-button slot="actions" variant="text" size="sm" @click=${stay}>Get 50% off</ana-button>
          </ana-banner>

          <form novalidate @submit=${cancel}>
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
                <ana-text-area name="reason" label="Why are you leaving?" help="Optional. We read every answer."></ana-text-area>
              </div>
            </ana-card>

            <div class="submit">
              <ana-button type="submit" variant="critical">Cancel subscription</ana-button>
            </div>
          </form>
        </div>

        <ana-modal heading="Cancel your subscription?">
          <p>You keep Pro until 20 January 2027. After that, your account moves to Free.</p>
          <ana-button slot="actions" variant="critical" @click=${confirm}>Cancel subscription</ana-button>
          <ana-button slot="actions" variant="ghost" @click=${keep}>Keep Pro</ana-button>
        </ana-modal>

        <div data-part="stayed" hidden>
          <h1 class="ana-text-3xl-semibold" tabindex="-1">You keep Pro, for half the price</h1>
          <ana-card>
            <h2 slot="heading">Your plan</h2>
            <div class="plan">
              <p class="ana-text-lg-semibold">Pro, monthly</p>
              <p class="ana-text-md-regular">€4 a month for the next 3 months, then €8 a month</p>
            </div>
          </ana-card>
        </div>

        <div data-part="cancelled" hidden>
          <h1 class="ana-text-3xl-semibold" tabindex="-1">Your subscription is cancelled</h1>
          <ana-card>
            <h2 slot="heading">What happens now</h2>
            <p class="ana-text-md-regular">You keep Pro until 20 January 2027. After that, your account moves to Free.</p>
            <p class="ana-text-md-regular" data-part="no-emails" hidden>We do not send you emails about news and offers anymore.</p>
          </ana-card>
        </div>
      </main>
    </div>
  `,
};
