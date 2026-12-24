import { html } from 'lit';
import '../../index.js';
import { logo } from '../../blocks/images/commonroom.js';

// The icon is what you get when you press it, the same as the eye in a password field.
const change = ({ currentTarget: button }) => {
  const { dataset } = document.documentElement;
  dataset.mode = dataset.mode === 'dark' ? 'light' : 'dark';
  const next = dataset.mode === 'dark' ? 'light' : 'dark';
  button.icon = next;
  button.textContent = button.parentElement.text = `Use ${next} mode`;
};
const modeButton = () => {
  const next = document.documentElement.dataset.mode === 'dark' ? 'light' : 'dark';
  return html`<ana-tooltip slot="end" .text=${`Use ${next} mode`}><ana-button variant="ghost" .icon=${next} icon-only @click=${change} .textContent=${`Use ${next} mode`}></ana-button></ana-tooltip>`;
};

export default {
  title: 'Components/Navigation/Sidebar',
  id: 'components-sidebar',
  component: 'ana-sidebar',
  tags: ['draft'],
  // It is as high as the screen, so on the docs page every example has a screen of its own.
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '560px' } } },
  args: { brand: 'Sam Bakker', href: '#start', help: 'Illustrator' },
  render: ({ brand, href, help }) => html`
    <ana-sidebar brand=${brand} href=${href} help=${help}>
      <ana-sidebar-item label="All work" href="#work" here></ana-sidebar-item>
      <ana-sidebar-item label="About" href="#about"></ana-sidebar-item>
      <ana-sidebar-group label="Drawings">
        <ana-sidebar-item label="The museum" href="#museum" end="2026"></ana-sidebar-item>
        <ana-sidebar-item label="A week on a boat" href="#boat" end="2026"></ana-sidebar-item>
        <ana-sidebar-item label="Six blocks" href="#blocks" end="2025"></ana-sidebar-item>
      </ana-sidebar-group>
      <ana-sidebar-group label="Letters">
        <ana-sidebar-item label="One font" href="#letters" end="2025"></ana-sidebar-item>
        <ana-sidebar-item label="Spring mail" href="#mail" end="2024"></ana-sidebar-item>
      </ana-sidebar-group>
    </ana-sidebar>
  `,
};

/** With groups, and a year at the end of a row. Choose Mobile in the toolbar to see the bar and the menu. */
export const Default = {};

/** For an app, where people come back to the same few pages every day. */
export const WithIcons = {
  name: 'With icons',
  args: { brand: 'Commonroom', help: '' },
  render: ({ brand, href, help }) => html`
    <ana-sidebar brand=${brand} href=${href} help=${help}>
      ${logo}
      <ana-sidebar-item label="Notifications" icon="notifications" href="#notifications" end="2"></ana-sidebar-item>
      <ana-sidebar-item label="Files" icon="file" href="#files" here></ana-sidebar-item>
      <ana-sidebar-item label="People" icon="user" href="#people"></ana-sidebar-item>
      <ana-sidebar-item label="Settings" icon="settings" href="#settings"></ana-sidebar-item>
    </ana-sidebar>
  `,
};

/** Something small at the bottom. It stays in view while the links scroll. */
export const WithEnd = {
  name: 'With a button at the end',
  render: ({ brand, href, help }) => html`
    <ana-sidebar brand=${brand} href=${href} help=${help}>
      <ana-sidebar-item label="All work" href="#work"></ana-sidebar-item>
      <ana-sidebar-item label="About" href="#about" here></ana-sidebar-item>
      ${modeButton()}
    </ana-sidebar>
  `,
};

/** The links scroll, and the name and the button stay. */
export const Long = {
  name: 'More links than fit',
  render: ({ brand, href, help }) => html`
    <ana-sidebar brand=${brand} href=${href} help=${help}>
      ${[2026, 2025, 2024, 2023].map(
        (year) => html`
          <ana-sidebar-group label=${year}>
            ${['Spring', 'Summer', 'Autumn', 'Winter'].map((name) => html`<ana-sidebar-item label=${`${name} drawings`} href=${`#${name}-${year}`} ?here=${year === 2026 && name === 'Spring'}></ana-sidebar-item>`)}
          </ana-sidebar-group>
        `,
      )}
      ${modeButton()}
    </ana-sidebar>
  `,
};
