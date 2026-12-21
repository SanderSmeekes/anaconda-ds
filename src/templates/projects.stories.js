import { html } from 'lit';
import '../index.js';

export default {
  title: 'Templates/Projects',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

const projects = [
  { name: 'New website', tone: 'info', status: 'In review', text: 'Three pages are ready to look at.' },
  { name: 'Photo library', tone: 'positive', status: 'Published', text: 'Everyone in your team can use it.' },
  { name: 'Spring newsletter', tone: 'neutral', status: 'Draft', text: 'Only you can see this.' },
];

/** The page is `surface-subtle`, so the cards stand out. The title uses the text class `ana-text-3xl-semibold`. */
export const Default = {
  render: () => html`
    <main
      style="box-sizing: border-box; min-height: 100vh; padding: var(--ana-space-8) var(--ana-space-4); background: var(--ana-color-surface-subtle)"
    >
      <div style="display: grid; gap: var(--ana-space-8); max-width: 1040px; margin-inline: auto">
        <header style="display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: var(--ana-space-4)">
          <div style="display: grid; gap: var(--ana-space-2)">
            <h1 class="ana-text-3xl-semibold">Projects</h1>
            <p class="ana-text-md-regular" style="color: var(--ana-color-text-muted)">Everything your team is working on.</p>
          </div>
          <ana-button>Create project</ana-button>
        </header>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: var(--ana-space-6)">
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
      </div>
    </main>
  `,
};
