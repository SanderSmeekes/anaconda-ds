import { html } from 'lit';
import '../index.js';
import './commonroom.css';

export default {
  title: 'Experiments/Commonroom',
  tags: ['!autodocs', 'experiment'],
  parameters: { layout: 'fullscreen' },
};

// A drawing, so there is no photo of a real person in the repo.
const photo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88"><path fill="#f3d9c4" d="M0 0h88v88H0z"/><circle cx="44" cy="36" r="16" fill="#8a4b32"/><path fill="#24504a" d="M12 88c0-20 14-30 32-30s32 10 32 30z"/></svg>',
)}`;

const page = (where, content) => html`
  <div class="commonroom">
    <header class="bar">
      <div>
        <span class="ana-text-xl-semibold">Commonroom</span>
        <span class="slash muted" aria-hidden="true">/</span>
        <span class="where muted ana-text-sm-semibold">${where}</span>
        <div class="account">
          <span class="ana-text-sm-semibold" aria-hidden="true">Mia Chen</span>
          <ana-avatar name="Mia Chen" src=${photo} size="sm"></ana-avatar>
        </div>
      </div>
    </header>
    <main>${content}</main>
  </div>
`;

const parts = (root) =>
  Object.fromEntries([...root.querySelectorAll('[data-part]')].map((element) => [element.dataset.part, element]));

// There is no server, so saving only waits a moment.
async function save(event) {
  event.preventDefault();
  const { first, last, email, submit, saved } = parts(event.currentTarget);
  if (submit.loading) return;

  saved.hidden = true;
  first.error = first.value.trim() ? '' : 'Enter your first name.';
  last.error = last.value.trim() ? '' : 'Enter your last name.';
  email.error = /^\S+@\S+\.\S+$/.test(email.value) ? '' : 'Enter your full email address, like mia@example.com.';
  const firstError = [first, last, email].find((field) => field.error);
  if (firstError) {
    firstError.focus();
    return;
  }

  submit.loading = true;
  await new Promise((resolve) => setTimeout(resolve, 1000));
  submit.loading = false;
  saved.hidden = false;
}

// The message was about the last time, so it goes away when something changes.
function hideSaved(event) {
  parts(event.currentTarget).saved.hidden = true;
}

const profile = { first: 'Mia', last: 'Chen', email: 'mia.chen@example.com' };

function cancel(event) {
  const fields = parts(event.currentTarget.closest('form'));
  for (const [name, value] of Object.entries(profile)) {
    fields[name].value = value;
    fields[name].error = '';
  }
}

const settings = [
  { name: 'Mentions and replies', text: 'When someone mentions you or replies to your post.', on: true },
  { name: 'Workspace activity', text: 'New posts and updates in the spaces you follow.', on: true },
  { name: 'Weekly digest', text: 'Every Monday at 9:00.', on: false },
  { name: 'Product updates', text: 'New features and tips from Commonroom.', on: false },
];

/** Only the profile has a save button, because a switch works right away. */
export const AccountSettings = {
  render: () =>
    page(
      'Settings',
      html`
        <h1 class="ana-text-3xl-semibold">Account settings</h1>
        <div class="panels">
          <ana-card>
            <h2 slot="heading">Profile</h2>
            <div class="photo">
              <ana-avatar name="Mia Chen" src=${photo} aria-hidden="true"></ana-avatar>
              <div>
                <p class="ana-text-sm-semibold">Profile photo</p>
                <p class="ana-text-xs-regular muted">JPG or PNG, up to 5 MB.</p>
              </div>
              <ana-button variant="secondary" size="sm">Change photo</ana-button>
            </div>
            <form novalidate @submit=${save} @input=${hideSaved}>
              <div class="names">
                <ana-text-field data-part="first" label="First name" name="first" .value=${profile.first} autocomplete="given-name"></ana-text-field>
                <ana-text-field data-part="last" label="Last name" name="last" .value=${profile.last} autocomplete="family-name"></ana-text-field>
              </div>
              <ana-text-field
                data-part="email"
                label="Email address"
                name="email"
                type="email"
                .value=${profile.email}
                autocomplete="email"
                help="Used for sign-in and account messages."
              ></ana-text-field>
              <div class="save">
                <ana-button-group label="Profile">
                  <ana-button data-part="submit" type="submit">Save changes</ana-button>
                  <ana-button variant="ghost" @click=${cancel}>Cancel</ana-button>
                </ana-button-group>
                <div role="status"><ana-badge data-part="saved" tone="positive" hidden>Saved</ana-badge></div>
              </div>
            </form>
          </ana-card>
          <ana-card>
            <h2 slot="heading">Email notifications</h2>
            <div>
              ${settings.map(
                ({ name, text, on }) => html`
                  <div class="setting">
                    <div>
                      <p class="ana-text-sm-semibold" aria-hidden="true">${name}</p>
                      <p class="ana-text-sm-regular muted">${text}</p>
                    </div>
                    <ana-switch label=${name} ?checked=${on}></ana-switch>
                  </div>
                `,
              )}
            </div>
            <p class="ana-text-xs-regular muted">Security and billing emails are always sent.</p>
          </ana-card>
        </div>
      `,
    ),
};

const projects = [
  { name: 'New website', tone: 'info', status: 'In review', text: '3 pages to review before 12 January', who: ['Noor Visser', 'Mia Chen'], when: 'Changed today, 10:42' },
  { name: 'Photo library', tone: 'positive', status: 'Published', text: '38 of 412 photos still need a description', who: ['Sam Bakker', 'Mia Chen'], when: 'Changed yesterday' },
  { name: 'Spring newsletter', tone: 'neutral', status: 'Draft', text: 'Goes out on 3 March', who: ['Mia Chen'], when: 'Changed on Thursday' },
];

export const Projects = {
  render: () =>
    page(
      'Projects',
      html`
        <div class="title-row">
          <h1 class="ana-text-3xl-semibold">Projects</h1>
          <ana-button>Create project</ana-button>
        </div>
        <div class="panels projects">
          ${projects.map(
            ({ name, tone, status, text, who, when }) => html`
              <ana-card>
                <h2 slot="heading">${name}</h2>
                <div><ana-badge tone=${tone}>${status}</ana-badge></div>
                <p>${text}</p>
                <div class="people">
                  ${who.map((person) => html`<ana-avatar name=${person} size="sm"></ana-avatar>`)}
                  <span class="ana-text-sm-regular muted">${when}</span>
                </div>
                <ana-button slot="actions" variant="secondary">Open project</ana-button>
              </ana-card>
            `,
          )}
        </div>
      `,
    ),
};
