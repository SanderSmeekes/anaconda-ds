import { html } from 'lit';
import { goTo, page } from './commonroom.js';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Cancelling is a part of the settings, one page deeper. You always go back to the settings, and the plan there shows what changed.
 * It gets the settings page from the settings page itself, so the two files do not need each other.
 */
export const cancelPage = (settings) => {
  const back = (element, plan) => goTo(element, settings(plan));

  // There is no server, so this only waits a moment.
  const finish = async (button, plan) => {
    const buttons = [...button.closest('.task').querySelectorAll('ana-button')];
    if (buttons.some(({ loading }) => loading)) return;
    for (const other of buttons) other.disabled = other !== button;
    button.loading = true;
    await wait(1200);
    // Someone can go to another page in the meantime.
    if (button.isConnected) back(button, plan);
  };

  // Ending a subscription asks first. The modal sends the form, and Escape keeps everything as it was.
  const ask = (event) => {
    event.preventDefault();
    event.currentTarget.closest('.task').querySelector('ana-modal').open = true;
  };
  const close = ({ currentTarget }) => (currentTarget.closest('ana-modal').open = false);
  const confirm = ({ currentTarget }) => {
    const task = currentTarget.closest('.task');
    currentTarget.closest('ana-modal').open = false;
    finish(task.querySelector('[type="submit"]'), 'cancelled');
  };
  const leave = (event) => {
    event.preventDefault();
    back(event.currentTarget, 'pro');
  };

  return page(
    html`
      <div class="task">
        <div class="title">
          <ana-breadcrumb>
            <ana-breadcrumb-item label="Account settings" href="#settings" @click=${leave}></ana-breadcrumb-item>
            <ana-breadcrumb-item label="Cancel your subscription"></ana-breadcrumb-item>
          </ana-breadcrumb>
          <h1 class="ana-text-3xl-semibold" tabindex="-1">Cancel your subscription</h1>
          <p class="ana-text-md-regular muted">You keep Pro until 20 January 2027. After that, your account moves to Free.</p>
        </div>

        <ana-banner tone="info">
          <p>Stay with us and pay 50% less for the next 3 months.</p>
          <ana-button slot="actions" variant="text" size="sm" @click=${({ currentTarget }) => finish(currentTarget, 'half')}>Get 50% off</ana-button>
        </ana-banner>

        <form novalidate @submit=${ask}>
          <ana-card>
            <h2 slot="heading">Before you go</h2>
            <ana-text-area name="reason" label="Why are you leaving?" help="We read every answer." optional></ana-text-area>
            <ana-checkbox
              name="emails"
              label="Send me emails about news and offers"
              help="Turn this off to stop them. We still send bills and messages about your account."
              checked
            ></ana-checkbox>
            <ana-button-group slot="actions" label="Cancel or keep">
              <ana-button type="submit" variant="critical">Cancel subscription</ana-button>
              <ana-button variant="ghost" @click=${({ currentTarget }) => back(currentTarget, 'pro')}>Keep Pro</ana-button>
            </ana-button-group>
          </ana-card>
        </form>

        <ana-modal heading="Cancel your subscription?">
          <p>You keep Pro until 20 January 2027. After that, your account moves to Free.</p>
          <ana-button slot="actions" variant="critical" @click=${confirm}>Cancel subscription</ana-button>
          <ana-button slot="actions" variant="ghost" @click=${close}>Keep Pro</ana-button>
        </ana-modal>
      </div>
    `,
  );
};
