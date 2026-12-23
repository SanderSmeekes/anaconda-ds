import { html } from 'lit';
import '../../index.js';

// Only the links stay on this page. The button still has to open the menu.
const stay = (event) => event.target.closest('ana-menu-item') && event.preventDefault();

export default {
  title: 'Components/Actions/Menu',
  id: 'components-menu',
  component: 'ana-menu',
  subcomponents: { 'ana-menu-item': 'ana-menu-item' },
  tags: ['draft'],
  args: { label: 'MC, your account, Mia Chen', heading: 'Mia Chen', help: 'mia.chen@example.com', placement: 'start' },
  render: ({ label, heading, help, placement }) => html`
    <ana-menu label=${label} heading=${heading} help=${help} placement=${placement} @click=${stay}>
      <ana-avatar slot="button" label="Mia Chen" size="sm"></ana-avatar>
      <ana-menu-item label="Account settings" icon="settings" href="#settings"></ana-menu-item>
      <ana-menu-item label="Notifications" icon="notifications" href="#notifications"></ana-menu-item>
      <ana-menu-item label="Log out" icon="leave" separate></ana-menu-item>
    </ana-menu>
  `,
};

/** The account of the person who is logged in. In a page, it is in the slot `account` of `ana-app-header`. */
export const Default = { name: 'Below an avatar' };

/** Without something in the slot `button`, you see three dots. Use it for the things you can do with one row. */
export const More = {
  name: 'Below three dots',
  args: { label: 'More for Museum website', heading: '', help: '' },
  render: ({ label, heading, help, placement }) => html`
    <ana-menu label=${label} heading=${heading} help=${help} placement=${placement}>
      <ana-menu-item label="Rename"></ana-menu-item>
      <ana-menu-item label="Make a copy"></ana-menu-item>
      <ana-menu-item label="Delete project" separate></ana-menu-item>
    </ana-menu>
  `,
};
