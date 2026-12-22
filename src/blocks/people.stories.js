import { html } from 'lit';
import '../index.js';
import { blocks } from '../../.storybook/blocks.js';

export default {
  title: 'Blocks/People',
  tags: ['draft'],
  parameters: blocks('For who someone is, and who works together.'),
};

/**
 * For one person. The name is next to the avatar, so a screen reader skips the avatar.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=10-68" target="_blank" rel="noreferrer">Open Person in Figma</a>
 */
export const Person = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <div slot="heading" style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--ana-space-3)">
        <ana-avatar label="Robin de Vries" aria-hidden="true"></ana-avatar>
        <h2 style="margin: 0; font: inherit">Robin de Vries</h2>
      </div>
      <p>Works on the new website and the weekly summary.</p>
      <ana-button slot="actions" variant="secondary">Send message</ana-button>
    </ana-card>
  `,
};
