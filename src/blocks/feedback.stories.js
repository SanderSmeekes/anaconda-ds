import { html } from 'lit';
import '../index.js';
import { blocks } from '../../.storybook/blocks.js';

export default {
  title: 'Blocks/Feedback',
  tags: ['draft'],
  parameters: blocks('For the moments that are easy to forget: nothing here yet, are you sure, something went wrong.'),
};

/**
 * For a place that has no content yet. Say what will be here and how to start.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=10-142" target="_blank" rel="noreferrer">Open Empty in Figma</a>
 */
export const Empty = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <h2 slot="heading">No projects yet</h2>
      <p>Your projects will show up here. Start with an empty one, or ask your team to invite you.</p>
      <ana-button slot="actions">Create project</ana-button>
    </ana-card>
  `,
};

/**
 * For a choice. The heading is the question and the button repeats the verb, so nobody has to guess what "Yes" does.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=10-118" target="_blank" rel="noreferrer">Open Confirm in Figma</a>
 */
export const Confirm = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <h2 slot="heading">Archive this project?</h2>
      <p>Nobody can change it anymore. You can restore it for 30 days.</p>
      <ana-button slot="actions">Archive project</ana-button>
      <ana-button slot="actions" variant="ghost">Keep project</ana-button>
    </ana-card>
  `,
};
