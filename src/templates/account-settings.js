import { html, nothing } from 'lit';
import { cancelPage } from './cancel-subscription.js';
import { currentPhoto, goTo, page, setPhoto } from './commonroom.js';

const parts = (root) =>
  Object.fromEntries([...root.querySelectorAll('[data-part]')].map((element) => [element.dataset.part, element]));

// There is no server, so saving only waits a moment.
async function save(event) {
  event.preventDefault();
  const { first, last, email, submit, photo, avatar } = parts(event.currentTarget);
  if (submit.loading) return;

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
  Object.assign(submit, { loading: false, done: true });
  if (photo.files.length) setPhoto(submit, avatar.src);
}

const profile = { first: 'Mia', last: 'Chen', email: 'mia.chen@example.com' };

// You see the new photo right away here. In the header it changes when you save.
function showPhoto({ currentTarget }) {
  parts(currentTarget.closest('form')).avatar.src = URL.createObjectURL(currentTarget.files[0]);
}

function cancel(event) {
  const fields = parts(event.currentTarget.closest('form'));
  for (const [name, value] of Object.entries(profile)) {
    fields[name].value = value;
    fields[name].error = '';
  }
  Object.assign(fields.photo, { files: [], error: '' });
  fields.avatar.src = currentPhoto();
}

const settings = [
  { name: 'Mentions and replies', text: 'When someone mentions you or replies to your post.', on: true },
  { name: 'Workspace activity', text: 'New posts and updates in the spaces you follow.', on: true },
  { name: 'Weekly digest', text: 'Every Monday at 9:00.', on: false },
  { name: 'Product updates', text: 'New features and tips from Commonroom.', on: false },
];

// What the card says for each plan that someone can have.
const plans = {
  pro: { name: 'Pro, monthly', text: '€8 a month, paid on the 20th' },
  half: { name: 'Pro, monthly', text: '€4 a month for the next 3 months, then €8 a month', badge: '50% off', tone: 'positive' },
  cancelled: { name: 'Pro, until 20 January 2027', text: 'After that, your account moves to Free.', badge: 'Cancelled', tone: 'neutral' },
};

const planCard = (plan) => {
  const { name, text, badge, tone } = plans[plan];
  return html`
    <ana-card>
      <h2 slot="heading">Your plan</h2>
      ${badge ? html`<ana-badge slot="end" tone=${tone}>${badge}</ana-badge>` : nothing}
      <div class="plan">
        <p class="ana-text-md-semibold">${name}</p>
        <p class="ana-text-sm-regular muted">${text}</p>
      </div>
      ${plan === 'cancelled'
        ? html`<ana-button slot="actions" variant="secondary" @click=${({ currentTarget }) => goTo(currentTarget, accountSettings())}>Keep Pro</ana-button>`
        : html`
            <ana-button slot="actions" variant="secondary">Change plan</ana-button>
            <ana-button slot="actions" variant="ghost" @click=${({ currentTarget }) => goTo(currentTarget, cancelPage(accountSettings))}
              >Cancel subscription</ana-button
            >
          `}
    </ana-card>
  `;
};

/** `plan` is what someone has now: `pro`, `half` or `cancelled`. */
// The plan of the last time you saw this page.
let now = 'pro';
export const currentPlan = () => now;

export const accountSettings = (plan = 'pro') => {
  now = plan;
  return page(
    html`
      <h1 class="ana-text-3xl-semibold" tabindex="-1">Account settings</h1>
      <div class="panels">
        <div class="column">
          <ana-card>
            <h2 slot="heading">Profile</h2>
            <form novalidate @submit=${save}>
              <ana-list-item>
                <ana-avatar slot="start" data-part="avatar" size="lg" label="Mia Chen" src=${currentPhoto()} aria-hidden="true"></ana-avatar>
                <ana-file-upload data-part="photo" variant="button" label="Change photo" help="JPG or PNG, up to 5 MB." accept="image/jpeg, image/png" max-size="5" name="photo" @change=${showPhoto}></ana-file-upload>
              </ana-list-item>
              <hr class="ana-divider" />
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
              <ana-button-group label="Profile">
                <ana-button data-part="submit" type="submit" done-label="Saved">Save changes</ana-button>
                <ana-button variant="ghost" @click=${cancel}>Cancel</ana-button>
              </ana-button-group>
            </form>
          </ana-card>
          ${planCard(plan)}
        </div>
        <ana-card>
          <h2 slot="heading">Email notifications</h2>
          <ana-list>
            ${settings.map(
              ({ name, text, on }) =>
                html`<ana-switch placement="end" label=${name} help=${text} ?checked=${on}></ana-switch>`,
            )}
          </ana-list>
          <p class="ana-text-xs-regular muted">Security and billing emails are always sent.</p>
        </ana-card>
      </div>
    `,
  );
};
