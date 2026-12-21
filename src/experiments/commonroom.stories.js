import { html } from 'lit';
import '../index.js';
import './commonroom.css';

export default {
  title: 'Experiments/Commonroom',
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

const page = (where, content, width) => html`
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
    <main style="--width: ${width}">${content}</main>
  </div>
`;

const settings = [
  { name: 'Mentions and replies', text: 'When someone mentions you or replies to your post.', on: true },
  { name: 'Workspace activity', text: 'New posts and updates in the spaces you follow.', on: true },
  { name: 'Weekly digest', text: 'A weekly recap of what you missed.', on: false },
  { name: 'Product updates', text: 'New features and tips from Commonroom.', on: false },
];

/** Built as it is in Figma. The buttons do nothing yet. */
export const AccountSettings = {
  render: () =>
    page(
      'Settings',
      html`
        <div class="intro">
          <h1 class="ana-text-3xl-semibold">Account settings</h1>
          <p class="ana-text-md-regular muted">Update your profile and choose what you hear from Commonroom.</p>
        </div>
        <div class="panels">
          <ana-card>
            <h2 slot="heading">Profile</h2>
            <p class="ana-text-sm-regular muted">Update how you appear in your workspace.</p>
            <div class="photo">
              <ana-avatar name="Mia Chen" src=${photo} aria-hidden="true"></ana-avatar>
              <div>
                <p class="ana-text-sm-semibold">Profile photo</p>
                <p class="ana-text-xs-regular muted">JPG or PNG, up to 5 MB.</p>
              </div>
              <ana-button variant="secondary" size="sm">Change photo</ana-button>
            </div>
            <div class="names">
              <ana-text-field label="First name" value="Mia" autocomplete="given-name"></ana-text-field>
              <ana-text-field label="Last name" value="Chen" autocomplete="family-name"></ana-text-field>
            </div>
            <ana-text-field
              label="Email address"
              type="email"
              value="mia.chen@example.com"
              autocomplete="email"
              help="Used for sign-in and account messages."
            ></ana-text-field>
          </ana-card>
          <ana-card>
            <h2 slot="heading">Notifications</h2>
            <p class="ana-text-sm-regular muted">Choose which updates you get by email.</p>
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
        <div class="save">
          <p class="ana-text-sm-regular muted">Changes apply to your account across all devices.</p>
          <ana-button-group label="Account settings">
            <ana-button variant="ghost">Cancel</ana-button>
            <ana-button>Save changes</ana-button>
          </ana-button-group>
        </div>
      `,
      '1120px',
    ),
};
export const AccountSettingsTablet = { ...AccountSettings, globals: { viewport: { value: 'tablet' } } };
export const AccountSettingsMobile = { ...AccountSettings, globals: { viewport: { value: 'mobile' } } };

const projects = [
  { name: 'New website', tone: 'info', status: 'In review', text: 'Three pages are ready to look at.' },
  { name: 'Photo library', tone: 'positive', status: 'Published', text: 'Everyone in your team can use it.' },
  { name: 'Spring newsletter', tone: 'neutral', status: 'Draft', text: 'Only you can see this.' },
];

/** Built as it is in Figma. The buttons do nothing yet. */
export const Projects = {
  render: () =>
    page(
      'Projects',
      html`
        <div class="title-row">
          <div class="intro">
            <h1 class="ana-text-3xl-semibold">Projects</h1>
            <p class="ana-text-md-regular muted">Everything your team is working on.</p>
          </div>
          <ana-button>Create project</ana-button>
        </div>
        <div class="panels projects">
          ${projects.map(
            ({ name, tone, status, text }) => html`
              <ana-card>
                <h2 slot="heading">${name}</h2>
                <div><ana-badge tone=${tone}>${status}</ana-badge></div>
                <p>${text}</p>
                <ana-button slot="actions" variant="secondary">Open project</ana-button>
              </ana-card>
            `,
          )}
        </div>
      `,
      '1040px',
    ),
};
export const ProjectsTablet = { ...Projects, globals: { viewport: { value: 'tablet' } } };
export const ProjectsMobile = { ...Projects, globals: { viewport: { value: 'mobile' } } };
