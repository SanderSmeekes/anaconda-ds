import { html } from 'lit';
import './index.js';

export default {
  title: 'Overview',
  tags: ['!autodocs'],
};

const row = 'display: flex; flex-wrap: wrap; gap: var(--pb-space-3); align-items: center';
const column = 'display: grid; gap: var(--pb-space-6); align-content: start';

/** Everything on one page. A good first screen to rebuild in Figma. */
export const AllComponents = {
  render: () => html`
    <div
      style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: var(--pb-space-8); max-width: 880px"
    >
      <div style=${column}>
        <div style=${row}>
          <pb-button>Primary</pb-button>
          <pb-button variant="secondary">Secondary</pb-button>
          <pb-button variant="ghost">Ghost</pb-button>
        </div>
        <div style=${row}>
          <pb-button size="sm">Small</pb-button>
          <pb-button size="sm" variant="secondary">Small</pb-button>
          <pb-button size="sm" disabled>Disabled</pb-button>
          <pb-button size="sm" loading>Loading</pb-button>
        </div>
        <div style=${row}>
          <pb-badge>Draft</pb-badge>
          <pb-badge tone="info">In review</pb-badge>
          <pb-badge tone="positive">Published</pb-badge>
          <pb-badge tone="critical">Failed</pb-badge>
        </div>
        <pb-text-field label="Project name" help="Your team will see this name."></pb-text-field>
        <pb-text-field
          label="Email"
          type="email"
          value="robin@example"
          error="Add the last part of the address, like .com."
        ></pb-text-field>
      </div>
      <div style=${column}>
        <pb-card>
          <h2 slot="heading">Notifications</h2>
          <p>Choose what we send you.</p>
          <div style="display: grid">
            <pb-switch label="Comments on your work" checked></pb-switch>
            <pb-switch label="Weekly summary"></pb-switch>
            <pb-switch label="Text messages" disabled></pb-switch>
          </div>
          <pb-button slot="actions">Done</pb-button>
          <pb-tooltip slot="actions" text="You can turn them on again later">
            <pb-button variant="secondary">Turn all off</pb-button>
          </pb-tooltip>
        </pb-card>
      </div>
    </div>
  `,
};
