import { html } from 'lit';
import '../index.js';
import RecipesPage from '../../.storybook/recipes-page.mdx';

export default {
  title: 'Recipes/Card',
  component: 'ana-card',
  tags: ['draft'],
  parameters: {
    docs: {
      page: RecipesPage,
      // Shows only the HTML, so you can paste it anywhere.
      source: { language: 'html', transform: (code) => code.trim().replace(/^html`\s*?\n([\s\S]*)`$/, '$1').replace(/^ {2}/gm, '').trim() },
      description: {
        component:
          'Ways to fill a card that you need often. Pick one, open "Show code" and copy it. A recipe is an example, not a component, so you can change anything in it. In Figma, open the recipe and copy the card.',
      },
    },
  },
};

/**
 * For settings that work right away. That is why there is no save button.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=10-14" target="_blank" rel="noreferrer">Open Settings in Figma</a>
 */
export const Settings = {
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

/**
 * For something that changes over time. The badge says how it is going.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=10-42" target="_blank" rel="noreferrer">Open Status in Figma</a>
 */
export const Status = {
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

/**
 * For one person. The name is next to the avatar, so a screen reader skips the avatar.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=10-68" target="_blank" rel="noreferrer">Open Person in Figma</a>
 */
export const Person = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <div slot="heading" style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--ana-space-3)">
        <ana-avatar name="Robin de Vries" aria-hidden="true"></ana-avatar>
        <h2 style="margin: 0; font: inherit">Robin de Vries</h2>
      </div>
      <p>Works on the new website and the weekly summary.</p>
      <ana-button slot="actions" variant="secondary">Send message</ana-button>
    </ana-card>
  `,
};

/**
 * For one short form. The button is inside the form, so Enter works too.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=10-95" target="_blank" rel="noreferrer">Open Form in Figma</a>
 */
export const Form = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <h2 slot="heading">Get the weekly summary</h2>
      <form style="display: grid; gap: var(--ana-space-4)" onsubmit="event.preventDefault()">
        <ana-text-field label="Email" name="email" type="email" autocomplete="email" help="One email on Monday."></ana-text-field>
        <ana-button-group label="Weekly summary">
          <ana-button type="submit">Sign up</ana-button>
        </ana-button-group>
      </form>
    </ana-card>
  `,
};

/**
 * For a choice. The heading is the question and the button repeats the verb, so nobody has to guess what "Yes" does.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=10-118" target="_blank" rel="noreferrer">Open Question in Figma</a>
 */
export const Question = {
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
