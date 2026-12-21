import { html, svg } from 'lit';
import '../index.js';
import './commonroom-2.css';

export default {
  title: 'Experiments/Commonroom, version 2',
  tags: ['!autodocs', 'experiment'],
  parameters: {
    layout: 'fullscreen',
    viewport: {
      options: {
        tablet: { name: 'Tablet', styles: { width: '834px', height: '900px' } },
        mobile: { name: 'Mobile', styles: { width: '390px', height: '844px' } },
      },
    },
  },
};

// A drawing, so there is no photo of a real person in the repo.
const photo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88"><path fill="#f3d9c4" d="M0 0h88v88H0z"/><circle cx="44" cy="36" r="16" fill="#8a4b32"/><path fill="#24504a" d="M12 88c0-20 14-30 32-30s32 10 32 30z"/></svg>',
)}`;

const stay = (event) => event.preventDefault();

const page = (here, content) => html`
  <div class="room">
    <header class="top ana-text-md-semibold">
      <p class="brand">Commonroom</p>
      <nav aria-label="Pages">
        ${['Projects', 'Settings'].map((name) =>
          name === here
            ? html`<a href="#" aria-current="page" @click=${stay}>${name}</a>`
            : html`<a href="#" @click=${stay}>${name}</a>`,
        )}
      </nav>
      <ana-avatar name="Mia Chen" src=${photo} size="sm"></ana-avatar>
    </header>
    ${content}
  </div>
`;

// Small drawings of the three pages that wait for a review.
const sheet = (parts) => html`
  <svg viewBox="0 0 150 420" aria-hidden="true"><rect class="paper" width="150" height="440" rx="4" />${parts}</svg>
`;
const home = svg`
  <rect class="accent" x="12" y="12" width="126" height="104" />
  <rect class="ink" x="12" y="130" width="96" height="9" /><rect class="ink" x="12" y="145" width="62" height="9" />
  <rect class="soft" x="12" y="168" width="126" height="4" /><rect class="soft" x="12" y="178" width="118" height="4" /><rect class="soft" x="12" y="188" width="84" height="4" />
  <rect class="soft" x="12" y="212" width="59" height="76" /><rect class="soft" x="79" y="212" width="59" height="76" />
  <rect class="ink" x="12" y="304" width="74" height="7" /><rect class="soft" x="12" y="322" width="126" height="4" /><rect class="soft" x="12" y="332" width="104" height="4" />
`;
const prices = svg`
  <rect class="ink" x="12" y="18" width="54" height="9" />
  ${[0, 1, 2].map(
    (i) => svg`<rect class="soft" x="12" y=${46 + i * 86} width="126" height="1.5" />
      <rect class="ink" x="12" y=${60 + i * 86} width=${[44, 58, 36][i]} height="6" /><rect class="accent" x="104" y=${58 + i * 86} width="34" height="14" />
      <rect class="soft" x="12" y=${78 + i * 86} width="78" height="4" /><rect class="soft" x="12" y=${88 + i * 86} width="66" height="4" /><rect class="soft" x="12" y=${98 + i * 86} width="72" height="4" />`,
  )}
`;
const contact = svg`
  <circle class="soft" cx="75" cy="62" r="44" /><circle class="accent" cx="88" cy="52" r="8" />
  <rect class="ink" x="12" y="126" width="80" height="9" />
  <rect class="soft" x="12" y="148" width="126" height="20" /><rect class="soft" x="12" y="174" width="126" height="20" /><rect class="soft" x="12" y="200" width="126" height="58" />
  <rect class="ink" x="12" y="266" width="48" height="18" />
  <rect class="soft" x="12" y="304" width="90" height="4" /><rect class="soft" x="12" y="314" width="70" height="4" />
`;

const projects = [
  { name: 'Photo library', detail: '38 of 412 photos still need a description', who: ['Sam Bakker', 'Mia Chen'], when: 'Today, 10:42', tone: 'positive', status: 'Published' },
  { name: 'Spring newsletter', detail: 'Goes out on 3 March', who: ['Mia Chen'], when: 'Yesterday', tone: 'neutral', status: 'Draft' },
  { name: 'Podcast, season 2', detail: '3 of 8 episodes recorded', who: ['Noor Visser', 'Eli Smit'], when: 'Thursday', tone: 'neutral', status: 'Draft' },
  { name: 'Job page', detail: 'The form gives an error on iPhone', who: ['Eli Smit'], when: '9 December', tone: 'critical', status: 'Blocked' },
];

/** Opens with the one thing that waits for you. The rest is a list, and each row is one link. */
export const Projects = {
  render: () =>
    page(
      'Projects',
      html`
        <main>
          <section class="loud waiting">
            <div>
              <h1 class="display">The new website is waiting for you</h1>
              <p class="ana-text-lg-regular">Noor finished Home, Prices and Contact this morning. They go live on 12 January.</p>
              <ana-button variant="secondary">Review 3 pages</ana-button>
            </div>
            <div class="pages">${sheet(home)}${sheet(prices)}${sheet(contact)}</div>
          </section>
          <section class="list">
            <header>
              <h2 class="ana-text-3xl-semibold">All projects</h2>
              <ana-button>Create project</ana-button>
            </header>
            <ul>
              ${projects.map(
                ({ name, detail, who, when, tone, status }) => html`
                  <li>
                    <a class="row" href="#" @click=${stay}>
                      <div>
                        <p class="ana-text-xl-semibold">${name}</p>
                        <p class="ana-text-md-regular muted">${detail}</p>
                      </div>
                      <div class="who">${who.map((person) => html`<ana-avatar name=${person} size="sm"></ana-avatar>`)}</div>
                      <p class="when ana-text-sm-regular muted">${when}</p>
                      <div class="state"><ana-badge tone=${tone}>${status}</ana-badge></div>
                    </a>
                  </li>
                `,
              )}
            </ul>
          </section>
        </main>
      `,
    ),
};
export const ProjectsTablet = { ...Projects, globals: { viewport: { value: 'tablet' } } };
export const ProjectsMobile = { ...Projects, globals: { viewport: { value: 'mobile' } } };

const parts = (root) =>
  Object.fromEntries([...root.querySelectorAll('[data-part]')].map((element) => [element.dataset.part, element]));

function update(event) {
  const { first, last, email, saved, shown } = parts(event.currentTarget.closest('.room'));
  shown.textContent = `${first.value} ${last.value}`.trim() || 'Your name';
  for (const field of [first, last, email]) if (field.value.trim()) field.error = '';
  saved.hidden = true;
}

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
  if (firstError) return firstError.focus();
  submit.loading = true;
  await new Promise((resolve) => setTimeout(resolve, 1000));
  submit.loading = false;
  saved.hidden = false;
}

/** Change the name and look at the large one. Only the profile has a save button, because a switch works right away. */
export const AccountSettings = {
  render: () =>
    page(
      'Settings',
      html`
        <main class="split">
          <section class="loud you" aria-label="How your team sees you">
            <ana-avatar name="Mia Chen" src=${photo} aria-hidden="true"></ana-avatar>
            <p class="display" data-part="shown">Mia Chen</p>
            <ana-button variant="secondary">Change photo</ana-button>
          </section>
          <div class="forms">
            <section>
              <h1 class="ana-text-3xl-semibold">Your profile</h1>
              <form novalidate @submit=${save} @input=${update}>
                <div class="names">
                  <ana-text-field data-part="first" label="First name" name="first" .value=${'Mia'} autocomplete="given-name"></ana-text-field>
                  <ana-text-field data-part="last" label="Last name" name="last" .value=${'Chen'} autocomplete="family-name"></ana-text-field>
                </div>
                <ana-text-field
                  data-part="email"
                  label="Email"
                  name="email"
                  type="email"
                  .value=${'mia.chen@example.com'}
                  autocomplete="email"
                  help="You log in with this address."
                ></ana-text-field>
                <div class="save">
                  <ana-button data-part="submit" type="submit">Save profile</ana-button>
                  <div role="status"><ana-badge data-part="saved" tone="positive" hidden>Saved</ana-badge></div>
                </div>
              </form>
            </section>
            <section>
              <h2 class="ana-text-3xl-semibold">Emails you get</h2>
              <div class="switches">
                <ana-switch label="Someone mentions you" checked></ana-switch>
                <ana-switch label="A project of yours changes" help="At most one email a day." checked></ana-switch>
                <ana-switch label="Weekly summary" help="Every Monday at 9:00."></ana-switch>
                <ana-switch label="New features in Commonroom"></ana-switch>
              </div>
              <p class="ana-text-sm-regular muted">Emails about security and payments always arrive.</p>
            </section>
          </div>
        </main>
      `,
    ),
};
export const AccountSettingsTablet = { ...AccountSettings, globals: { viewport: { value: 'tablet' } } };
export const AccountSettingsMobile = { ...AccountSettings, globals: { viewport: { value: 'mobile' } } };
