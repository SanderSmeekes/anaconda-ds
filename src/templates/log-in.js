import { html } from 'lit';
import { goTo, pageFor, simpleHeader } from './commonroom.js';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// There is no server, so any email address with any password works.
async function logIn(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = form.querySelector('[type="submit"]');
  if (submit.loading) return;
  submit.loading = true;
  await wait(1500);
  const draw = await pageFor('stories');
  if (submit.isConnected) goTo(form, draw, '#stories');
}

export const logInPage = ({ email = '', emailError = '', passwordError = '' } = {}) => html`
  <div class="commonroom log-in ana-backdrop">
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
          <ana-button type="submit">Log in</ana-button>
          <a class="ana-link ana-text-sm-semibold" href="#reset" style="justify-self: center" @click=${(event) => event.preventDefault()}
            >Forgot your password?</a
          >
        </form>
      </ana-card>
    </main>
  </div>
`;
