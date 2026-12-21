import { html } from 'lit';
import '../index.js';

export default {
  title: 'Templates/Settings',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const parts = (root) =>
  Object.fromEntries([...root.querySelectorAll('[data-part]')].map((element) => [element.dataset.part, element]));

// The avatar follows the name while you type.
function showName(event) {
  const { avatar } = parts(event.currentTarget.closest('ana-card'));
  avatar.name = event.target.value;
}

// There is no server, so saving only waits a moment.
async function saveProfile(event) {
  event.preventDefault();
  const { name, email, submit, saved } = parts(event.currentTarget);
  if (submit.loading) return;

  saved.hidden = true;
  name.error = name.value.trim() ? '' : 'Enter your name.';
  email.error = /^\S+@\S+\.\S+$/.test(email.value) ? '' : 'Enter your full email address, like robin@example.com.';

  const firstError = [name, email].find((field) => field.error);
  if (firstError) {
    firstError.focus();
    return;
  }

  submit.loading = true;
  await wait(1500);
  submit.loading = false;
  saved.hidden = false;
}

const page = ({ name = 'Robin de Vries', email = 'robin@example.com', nameError = '', emailError = '' } = {}) => html`
  <main
    style="box-sizing: border-box; min-height: 100vh; padding: var(--ana-space-8) var(--ana-space-4); background: var(--ana-color-surface-subtle)"
  >
    <div style="display: grid; gap: var(--ana-space-6); max-width: 560px; margin-inline: auto">
      <header style="display: grid; gap: var(--ana-space-2)">
        <h1
          style="margin: 0; font-size: var(--ana-font-size-2xl); line-height: var(--ana-font-line-height-2xl); font-weight: var(--ana-font-weight-semibold)"
        >
          Settings
        </h1>
        <p style="margin: 0; color: var(--ana-color-text-muted)">Change how others see you and what we send you.</p>
      </header>

      <ana-card>
        <h2 slot="heading">Profile</h2>
        <form novalidate style="display: grid; gap: var(--ana-space-4)" @submit=${saveProfile} @input=${showName}>
          <ana-avatar data-part="avatar" name=${name} aria-hidden="true"></ana-avatar>
          <ana-text-field
            data-part="name"
            label="Name"
            name="name"
            autocomplete="name"
            help="Others see this next to your work."
            .value=${name}
            error=${nameError}
          ></ana-text-field>
          <ana-text-field
            data-part="email"
            label="Email"
            name="email"
            type="email"
            autocomplete="email"
            help="We send your notifications here."
            .value=${email}
            error=${emailError}
          ></ana-text-field>
          <ana-button-group label="Profile">
            <ana-button data-part="submit" type="submit">Save changes</ana-button>
          </ana-button-group>
          <div role="status" style="display: contents"><ana-badge data-part="saved" tone="positive" hidden>Saved</ana-badge></div>
        </form>
      </ana-card>

      <ana-card>
        <h2 slot="heading">Notifications</h2>
        <p>Choose what we send you. A change works right away.</p>
        <div style="display: grid">
          <ana-switch name="comments" label="Comments on your work" checked></ana-switch>
          <ana-switch name="mentions" label="Mentions" checked></ana-switch>
          <ana-switch name="summary" label="Weekly summary"></ana-switch>
          <ana-switch name="news" label="Product news"></ana-switch>
        </div>
      </ana-card>
    </div>
  </main>
`;

/** Try it: change your name and watch the avatar, empty a field, or save. The switches work without a save button. */
export const Default = { render: () => page() };

export const WithErrors = {
  render: () =>
    page({
      name: '',
      email: 'robin@example',
      nameError: 'Enter your name.',
      emailError: 'Enter your full email address, like robin@example.com.',
    }),
};
