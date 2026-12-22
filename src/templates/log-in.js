import { html } from 'lit';
import { goTo, pageFor, simpleHeader } from './commonroom.js';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// There is no server, so any email address with any password works.
async function logIn(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const { email, password, submit } = Object.fromEntries(
    [...form.querySelectorAll('[data-part]')].map((element) => [element.dataset.part, element]),
  );
  if (submit.loading) return;

  email.error = /^\S+@\S+\.\S+$/.test(email.value) ? '' : 'Enter your full email address, like robin@example.com.';
  password.error = password.value ? '' : 'Enter your password.';

  const firstError = [email, password].find((field) => field.error);
  if (firstError) {
    firstError.focus();
    return;
  }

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
        <form novalidate style="display: grid; gap: var(--ana-space-4)" @submit=${logIn}>
          <ana-text-field
            data-part="email"
            label="Email"
            name="email"
            type="email"
            autocomplete="username"
            .value=${email}
            error=${emailError}
          ></ana-text-field>
          <ana-text-field
            data-part="password"
            label="Password"
            name="password"
            type="password"
            autocomplete="current-password"
            error=${passwordError}
          ></ana-text-field>
          <ana-button data-part="submit" type="submit">Log in</ana-button>
          <a class="ana-link ana-text-sm-semibold" href="#reset" style="justify-self: center" @click=${(event) => event.preventDefault()}
            >Forgot your password?</a
          >
        </form>
      </ana-card>
    </main>
  </div>
`;
