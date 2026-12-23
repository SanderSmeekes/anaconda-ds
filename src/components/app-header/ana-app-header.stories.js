import { html, nothing } from 'lit';
import '../../index.js';
import { logo } from '../../blocks/images/commonroom.js';

export default {
  title: 'Components/Navigation/App header',
  id: 'components-app-header',
  component: 'ana-app-header',
  tags: ['draft'],
  parameters: { layout: 'fullscreen' },
  args: { brand: 'Commonroom', href: '#start', context: '', account: 'Mia Chen', photo: '', action: '' },
  argTypes: { action: { control: 'text', description: 'Label of the button in the slot `actions`.' } },
  render: ({ brand, href, context, account, photo, action }) => html`
    <ana-app-header brand=${brand} href=${href} context=${context} account=${account} photo=${photo}>
      ${logo}
      <ana-search slot="search" label="Search"></ana-search>
      ${action ? html`<ana-button slot="actions">${action}</ana-button>` : nothing}
    </ana-app-header>
  `,
};

/** With a search. The story Search, In A Header shows it with results. */
export const Default = {};

/** The main parts of the site. On a phone they are below the name. */
export const WithLinks = {
  name: 'With links',
  render: ({ brand, href, account }) => html`
    <ana-app-header brand=${brand} href=${href} account=${account}>
      ${logo}
      <ana-nav-item slot="links" label="Stories" href="#stories"></ana-nav-item>
      <ana-nav-item slot="links" label="Projects" href="#projects" here></ana-nav-item>
      <ana-nav-item slot="links" label="Shop" href="#shop"></ana-nav-item>
      <ana-search slot="search" label="Search"></ana-search>
    </ana-app-header>
  `,
};

/** Icons with a number, for something that waits for you. */
export const WithIcons = {
  name: 'With icons',
  render: ({ brand, href, account }) => html`
    <ana-app-header brand=${brand} href=${href} account=${account}>
      ${logo}
      <ana-nav-item slot="links" label="Stories" href="#stories"></ana-nav-item>
      <ana-nav-item slot="links" label="Shop" href="#shop" here></ana-nav-item>
      <ana-search slot="search" label="Search"></ana-search>
      <ana-nav-icon slot="actions" label="Notifications" icon="notifications" count="2"></ana-nav-icon>
      <ana-nav-icon slot="actions" label="Cart" icon="cart" href="#cart" count="12"></ana-nav-icon>
    </ana-app-header>
  `,
};

/** The avatar opens a menu. This is what a real page needs. */
export const WithMenu = {
  name: 'With a menu',
  render: ({ brand, href, context }) => html`
    <ana-app-header brand=${brand} href=${href} context=${context}>
      ${logo}
      <ana-search slot="search" label="Search"></ana-search>
      <ana-menu slot="account" label="MC, your account, Mia Chen" heading="Mia Chen" help="mia.chen@example.com" @click=${(event) => event.target.closest('ana-menu-item') && event.preventDefault()}>
        <ana-avatar slot="button" label="Mia Chen" size="sm"></ana-avatar>
        <ana-menu-item label="Account settings" icon="settings" href="#settings"></ana-menu-item>
        <ana-menu-item label="Log out" icon="leave" separate></ana-menu-item>
      </ana-menu>
    </ana-app-header>
  `,
};

export const WithAction = { name: 'With a button', args: { action: 'Invite' } };

/** Nobody is logged in yet, so there is a button and no avatar. */
export const LoggedOut = { name: 'Logged out', args: { context: '', account: '', action: 'Log in' } };
