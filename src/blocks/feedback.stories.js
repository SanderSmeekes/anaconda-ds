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

/**
 * For something that did not load or save. Say what is safe, and what someone can do. Do not blame them, and do not show a code.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=48-178" target="_blank" rel="noreferrer">Open Problem in Figma</a>
 */
export const Problem = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <h2 slot="heading">We could not load your projects</h2>
      <p>Your work is saved. Check your connection and try again.</p>
      <p>Still not working? <a class="ana-link" href="#contact">Tell us what happened</a>.</p>
      <ana-button slot="actions">Try again</ana-button>
    </ana-card>
  `,
};

/**
 * For something that worked, on its own page or in place of the form. Say what happens next. For something small, use a banner.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=48-202" target="_blank" rel="noreferrer">Open Success in Figma</a>
 */
export const Success = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <h2 slot="heading">Your invite is on its way</h2>
      <p>Mia gets an email with a link. The link works for 7 days.</p>
      <p><a class="ana-link" href="#team">Go to your team</a></p>
      <ana-button slot="actions" variant="secondary">Invite someone else</ana-button>
    </ana-card>
  `,
};

/**
 * For a search or a filter without results. Repeat what someone was looking for, and help them on. `role="status"` makes a screen reader say it.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=48-249" target="_blank" rel="noreferrer">Open No results in Figma</a>
 */
export const NoResults = {
  render: () => html`
    <div style="display: grid; gap: var(--ana-space-4); max-width: 400px">
      <ana-text-field label="Search projects" value="webiste"></ana-text-field>
      <ana-card role="status">
        <h2 slot="heading">No projects called “webiste”</h2>
        <p>Check the spelling, or use fewer words.</p>
        <ana-button slot="actions" variant="secondary">Clear search</ana-button>
      </ana-card>
    </div>
  `,
};
