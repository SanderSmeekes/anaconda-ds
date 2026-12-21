import { html } from 'lit';
import '../index.js';
import { blocks } from '../../.storybook/blocks.js';

export default {
  title: 'Blocks/Projects',
  tags: ['draft'],
  parameters: blocks('For the things people work on.'),
};

/**
 * For something that changes over time. The badge says how it is going.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=10-42" target="_blank" rel="noreferrer">Open Project in Figma</a>
 */
export const Project = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <h2 slot="heading">New website</h2>
      <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--ana-space-3)">
        <ana-badge tone="info">In review</ana-badge>
        <span>Changed today</span>
      </div>
      <ana-button slot="actions" variant="secondary">Open project</ana-button>
    </ana-card>
  `,
};
