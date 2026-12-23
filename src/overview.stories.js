import { html } from 'lit';
import './index.js';
import { logo } from './blocks/images/commonroom.js';
import { photoOf } from './blocks/images/people.js';

export default {
  title: 'Components/All components',
  id: 'about-overview',
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
};

const row = 'display: flex; flex-wrap: wrap; gap: var(--ana-space-3); align-items: center';
const column = 'display: grid; gap: var(--ana-space-6); align-content: start';

/** Everything on one page. A good first screen to rebuild in Figma. */
export const AllComponents = {
  name: 'All components',
  render: () => html`
    <div
      style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: var(--ana-space-8); max-width: 880px"
    >
      <ana-app-header brand="Commonroom" account="Robin de Vries" photo=${photoOf('Robin de Vries')} style="grid-column: 1 / -1">${logo}<ana-search slot="search" label="Search"></ana-search></ana-app-header>
      <div style=${column}>
        <div style=${row}>
          <ana-button>Primary</ana-button>
          <ana-button variant="secondary" icon="edit">Secondary</ana-button>
          <ana-button variant="ghost">Ghost</ana-button>
          <ana-button variant="text">Text</ana-button>
          <ana-button variant="critical">Critical</ana-button>
        </div>
        <div style=${row}>
          <ana-button size="sm">Small</ana-button>
          <ana-button size="sm" variant="secondary">Small</ana-button>
          <ana-button size="sm" disabled>Disabled</ana-button>
          <ana-button size="sm" loading>Loading</ana-button>
        </div>
        <div style=${row}>
          <ana-avatar label="Robin de Vries" src=${photoOf('Robin de Vries')}></ana-avatar>
          <ana-avatar label="Sam Bakker" src=${photoOf('Sam Bakker')} size="sm"></ana-avatar>
        </div>
        <div style=${row}>
          <ana-badge>Draft</ana-badge>
          <ana-badge tone="info">In review</ana-badge>
          <ana-badge tone="positive">Published</ana-badge>
          <ana-badge tone="warning">Expired</ana-badge>
          <ana-badge tone="critical">Failed</ana-badge>
        </div>
        <ana-banner tone="info"><p>Your trial ends in 5 days.</p></ana-banner>
        <ana-text-field label="Project name" help="Your team will see this name."></ana-text-field>
        <ana-text-field
          label="Email"
          type="email"
          value="robin@example"
          error="Add the last part of the address, like .com."
        ></ana-text-field>
        <ana-text-field type="amount" label="Total of the bill" value="86.40"></ana-text-field>
        <ana-text-area label="About this project"></ana-text-area>
        <ana-slider label="Photos on a page" value="24"></ana-slider>
        <ana-meter label="Storage" end="6 of 10 GB" percent="60"></ana-meter>
        <div style=${row}>
          <ana-chip label="Amsterdam"></ana-chip>
          <ana-chip label="Sam Bakker"><ana-avatar slot="start" size="sm" label="Sam Bakker" src=${photoOf('Sam Bakker')} aria-hidden="true"></ana-avatar></ana-chip>
        </div>
        <ana-select label="Language"><option>English</option><option>Nederlands</option></ana-select>
      </div>
      <div style=${column}>
        <ana-radio-group label="Who can see your profile?" value="team">
          <ana-radio value="everyone" label="Everyone"></ana-radio>
          <ana-radio value="team" label="Only my team"></ana-radio>
        </ana-radio-group>
        <ana-checkbox label="I agree to the terms" checked></ana-checkbox>
        <ana-card>
          <h2 slot="heading">Notifications</h2>
          <p>Choose what we send you.</p>
          <div style="display: grid">
            <ana-switch label="Comments on your work" checked></ana-switch>
            <ana-switch label="Weekly summary"></ana-switch>
            <ana-switch label="Text messages" disabled></ana-switch>
          </div>
          <ana-button slot="actions">Done</ana-button>
          <ana-tooltip slot="actions" text="You can turn them on again later">
            <ana-button variant="secondary">Turn all off</ana-button>
          </ana-tooltip>
        </ana-card>
      </div>
    </div>
  `,
};
