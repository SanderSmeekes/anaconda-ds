import { html } from 'lit';
import '../index.js';

export default {
  title: 'Templates/Log in',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// There is no server, so any email address with any password works.
async function logIn(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const { email, password, submit, done } = Object.fromEntries(
    [...form.querySelectorAll('[data-part]')].map((element) => [element.dataset.part, element]),
  );
  if (submit.loading) return;

  done.hidden = true;
  email.error = /^\S+@\S+\.\S+$/.test(email.value) ? '' : 'Enter your full email address, like robin@example.com.';
  password.error = password.value ? '' : 'Enter your password.';

  const firstError = [email, password].find((field) => field.error);
  if (firstError) {
    firstError.focus();
    return;
  }

  submit.loading = true;
  await wait(1500);
  submit.loading = false;
  done.hidden = false;
}

// The message was about the last time, so it goes away when something changes.
function hideDone(event) {
  event.currentTarget.querySelector('[data-part="done"]').hidden = true;
}

const page = ({ email = '', emailError = '', passwordError = '' } = {}) => html`
  <main
    style="display: grid; place-items: center; box-sizing: border-box; min-height: 100vh; padding: var(--ana-space-4); background: var(--ana-color-surface-subtle)"
  >
    <ana-card style="width: 100%; max-width: 400px">
      <h1 slot="heading">Log in to Anaconda</h1>
      <form novalidate style="display: grid; gap: var(--ana-space-4)" @submit=${logIn} @input=${hideDone}>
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
        <div role="status" style="display: contents"><ana-badge data-part="done" tone="positive" hidden>You are logged in</ana-badge></div>
      </form>
    </ana-card>
  </main>
`;

/** Try it: leave a field empty, or fill in both and log in. */
export const Default = { render: () => page() };

export const WithErrors = {
  render: () =>
    page({
      email: 'robin@example',
      emailError: 'Enter your full email address, like robin@example.com.',
      passwordError: 'Enter your password.',
    }),
};
