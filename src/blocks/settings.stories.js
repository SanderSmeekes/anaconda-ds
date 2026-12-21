import { html } from 'lit';
import '../index.js';
import { blocks } from '../../.storybook/blocks.js';

export default {
  title: 'Blocks/Settings',
  tags: ['draft'],
  parameters: blocks('For choices that someone makes once and changes later.'),
};

/**
 * For settings that work right away. That is why there is no save button.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=10-14" target="_blank" rel="noreferrer">Open Notifications in Figma</a>
 */
export const Notifications = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <h2 slot="heading">Notifications</h2>
      <p>Choose what we send you.</p>
      <div style="display: grid">
        <ana-switch label="Comments on your work" checked></ana-switch>
        <ana-switch label="Weekly summary"></ana-switch>
      </div>
    </ana-card>
  `,
};
