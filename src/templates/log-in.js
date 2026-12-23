import { html } from 'lit';
import { follow, goTo, logInAs, pageFor, simpleHeader } from './commonroom.js';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// There is no server, so any email address with any password works.
async function logIn(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = form.querySelector('[type="submit"]');
  if (submit.loading) return;
  submit.loading = true;
  await wait(1500);
  logInAs(form.querySelector('[name="email"]').value);
  const draw = await pageFor('stories');
  if (submit.isConnected) goTo(form, draw, '#stories');
}

const send = (event) => {
  event.preventDefault();
  const sent = event.currentTarget.querySelector('[name="email"]').value;
  goTo(event.currentTarget, () => resetPage(sent));
};

export const logInPage = ({ email = '', emailError = '', passwordError = '' } = {}) => html`
  <div class="commonroom log-in ana-backdrop" @click=${follow}>
    ${simpleHeader}
    <main>
      <ana-card style="width: 100%; max-width: var(--ana-size-page-small)">
        <h1 slot="heading" tabindex="-1">Log in to Commonroom</h1>
        <form style="display: grid; gap: var(--ana-space-4)" @submit=${logIn}>
          <ana-text-field
            label="Email"
            name="email"
            type="email"
            autocomplete="username"
            .value=${email}
            error=${emailError}
            required
          ></ana-text-field>
          <ana-text-field
            label="Password"
            name="password"
            type="password"
            autocomplete="current-password"
            error=${passwordError}
            required
          ></ana-text-field>
          <ana-button-group label="Log in"><ana-button type="submit">Log in</ana-button></ana-button-group>
          <a class="ana-link ana-text-sm-semibold" href="#reset" style="justify-self: start">Forgot your password?</a>
        </form>
      </ana-card>
      <p class="ana-text-sm-regular other">New here? <a class="ana-link" href="#sign-up">Make an account</a></p>
    </main>
  </div>
`;

/** `sent` is the address where the email went. It never says if there is an account, because then anyone can find out who has one. */
export const resetPage = (sent = '') => html`
  <div class="commonroom log-in ana-backdrop" @click=${follow}>
    ${simpleHeader}
    <main>
      <ana-card>
        ${sent
          ? html`
              <h1 slot="heading" tabindex="-1">Look in your email</h1>
              <p>If ${sent} has an account, there is an email with a link now. The link works for one hour.</p>
              <ana-button slot="actions" variant="secondary" @click=${({ currentTarget }) => goTo(currentTarget, () => resetPage())}>Use another address</ana-button>
            `
          : html`
              <h1 slot="heading" tabindex="-1">Forgot your password?</h1>
              <form style="display: grid; gap: var(--ana-space-4)" @submit=${send}>
                <p class="ana-text-md-regular">We send you a link to make a new one.</p>
                <ana-text-field label="Email" name="email" type="email" autocomplete="username" required></ana-text-field>
                <ana-button-group label="New password"><ana-button type="submit">Send the link</ana-button></ana-button-group>
              </form>
            `}
      </ana-card>
      <p class="ana-text-sm-regular other"><a class="ana-link" href="#log-in">Back to log in</a></p>
    </main>
  </div>
`;
