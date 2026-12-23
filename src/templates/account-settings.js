import { html, nothing, render } from 'lit';
import { cancelPage } from './cancel-subscription.js';
import { accountLabel, goTo, me, myName, page, setPhoto } from './commonroom.js';

const parts = (root) =>
  Object.fromEntries([...root.querySelectorAll('[data-part]')].map((element) => [element.dataset.part, element]));

// There is no server, so saving only waits a moment.
async function save(event) {
  event.preventDefault();
  const { submit, photo, avatar, first, last, email, zone } = parts(event.currentTarget);
  if (submit.loading) return;

  submit.loading = true;
  await new Promise((resolve) => setTimeout(resolve, 1000));
  Object.assign(submit, { loading: false, done: true });
  if (photo.files.length) setPhoto(submit, avatar.src);
  Object.assign(me, { first: first.value, last: last.value, email: email.value, zone: zone.value });
  // The name is on the avatar, here and in the header, and in the menu.
  avatar.label = myName();
  const menu = submit.closest('.commonroom').querySelector('ana-menu');
  Object.assign(menu, { label: accountLabel(myName()), heading: myName(), help: me.email });
  menu.querySelector('ana-avatar').label = myName();
}

// You see the new photo right away here. In the header it changes when you save.
function showPhoto({ currentTarget }) {
  parts(currentTarget.closest('form')).avatar.src = URL.createObjectURL(currentTarget.files[0]);
}

function cancel(event) {
  const fields = parts(event.currentTarget.closest('form'));
  for (const name of ['first', 'last', 'email']) {
    fields[name].value = me[name];
    fields[name].error = '';
  }
  fields.zone.value = me.zone ?? 'amsterdam';
  Object.assign(fields.photo, { files: [], error: '' });
  fields.avatar.src = me.photo;
}

const zones = {
  lisbon: 'Lisbon, London',
  amsterdam: 'Amsterdam, Berlin, Madrid',
  athens: 'Athens, Helsinki',
  istanbul: 'Istanbul, Nairobi',
  dubai: 'Dubai',
  delhi: 'Delhi',
  singapore: 'Singapore, Perth',
  tokyo: 'Tokyo, Seoul',
  sydney: 'Sydney',
  'new-york': 'New York, Toronto',
  chicago: 'Chicago, Mexico City',
  'los-angeles': 'Los Angeles, Vancouver',
};

const settings = [
  { name: 'Mentions and replies', text: 'When someone mentions you or replies to your post.', on: true },
  { name: 'Workspace activity', text: 'New posts and updates in the spaces you follow.', on: true },
  { name: 'Weekly digest', text: 'Every Monday at 9:00.', on: false },
  { name: 'Product updates', text: 'New features and tips from Commonroom.', on: false },
];

// What the card says for each plan that someone can have.
const plans = {
  pro: { name: 'Pro, monthly', text: '€8 a month, paid on the 20th' },
  year: { name: 'Pro, yearly', text: '€80 a year, paid on 20 January', badge: 'Changed', tone: 'positive' },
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
            <ana-button slot="actions" variant="secondary" @click=${({ currentTarget }) => (currentTarget.closest('.commonroom').querySelector('[data-part="plan"]').open = true)}>Change plan</ana-button>
            <ana-button slot="actions" variant="ghost" @click=${({ currentTarget }) => goTo(currentTarget, cancelPage(accountSettings))}
              >Cancel subscription</ana-button
            >
          `}
    </ana-card>
  `;
};

// The page shows the new plan right away, and the button that opened it is still there for the focus.
const changePlan = (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const chosen = new FormData(form).get('plan');
  const root = form.closest('.commonroom').parentElement;
  form.closest('ana-modal').open = false;
  // With the discount you still pay by the month, so that is not a change.
  if ((chosen === 'year') !== (now === 'year')) render(accountSettings(chosen), root);
};

const planModal = (plan) => html`
  <ana-modal data-part="plan" heading="Change your plan">
    <form @submit=${changePlan}>
      <ana-radio-group variant="card" label="How do you want to pay?" name="plan" .value=${plan === 'year' ? 'year' : 'pro'}>
        <ana-radio value="pro" label="Every month" help=${plan === 'half' ? '€4 for 3 months, then €8.' : 'You can stop every month.'} end="€8"></ana-radio>
        <ana-radio value="year" label="Every year" help="Two months free." end="€80"></ana-radio>
      </ana-radio-group>
      <ana-button-group label="Plan">
        <ana-button type="submit">Save plan</ana-button>
        <ana-button variant="ghost" @click=${({ currentTarget }) => (currentTarget.closest('ana-modal').open = false)}>Cancel</ana-button>
      </ana-button-group>
    </form>
  </ana-modal>
`;

/** `plan` is what someone has now: `pro`, `year`, `half` or `cancelled`. */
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
            <form @submit=${save}>
              <ana-list-item>
                <ana-avatar slot="start" data-part="avatar" size="lg" label=${myName()} src=${me.photo} aria-hidden="true"></ana-avatar>
                <ana-file-upload data-part="photo" variant="button" label="Change photo" help="JPG or PNG, up to 5 MB." accept="image/jpeg, image/png" max-size="5" name="photo" @change=${showPhoto}></ana-file-upload>
              </ana-list-item>
              <hr class="ana-divider" />
              <div class="names">
                <ana-text-field data-part="first" label="First name" name="first" .value=${me.first} autocomplete="given-name" required></ana-text-field>
                <ana-text-field data-part="last" label="Last name" name="last" .value=${me.last} autocomplete="family-name" required></ana-text-field>
              </div>
              <ana-text-field
                data-part="email"
                label="Email address"
                name="email"
                type="email"
                .value=${me.email}
                autocomplete="email"
                help="Used for sign-in and account messages."
                required
              ></ana-text-field>
              <ana-select data-part="zone" label="Time zone" name="zone" help="For the times in your emails." .value=${me.zone ?? 'amsterdam'}>
                ${Object.entries(zones).map(([id, name]) => html`<option value=${id}>${name}</option>`)}
              </ana-select>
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
      ${planModal(plan)}
    `,
  );
};
