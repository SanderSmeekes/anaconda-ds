import { html } from 'lit';
import '../index.js';
import { blocks } from '../../.storybook/blocks.js';
import { photoOf } from './images/people.js';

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
        <ana-avatar label="Robin de Vries" src=${photoOf('Robin de Vries')} aria-hidden="true"></ana-avatar>
        <h2 style="margin: 0; font: inherit">Robin de Vries</h2>
      </div>
      <p>Works on the new website and the weekly summary.</p>
      <ana-button slot="actions" variant="secondary">Send message</ana-button>
    </ana-card>
  `,
};

/**
 * Everyone who works on something, with what they may do. The button says whose role it changes.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=88-510" target="_blank" rel="noreferrer">Open Team in Figma</a>
 */
export const Team = {
  render: () => html`
    <ana-card style="max-width: 480px">
      <h2 slot="heading">People in this project</h2>
      <ana-button slot="end" size="sm" variant="secondary" icon="add">Invite</ana-button>
      <ana-list>
        <ana-list-item>
          <ana-avatar slot="start" label="Mia Chen" src=${photoOf('Mia Chen')} aria-hidden="true"></ana-avatar>
          <p class="ana-text-md-semibold">Mia Chen</p>
          <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">Owner</p>
        </ana-list-item>
        <ana-list-item>
          <ana-avatar slot="start" label="Robin de Vries" src=${photoOf('Robin de Vries')} aria-hidden="true"></ana-avatar>
          <p class="ana-text-md-semibold">Robin de Vries</p>
          <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">Can change everything</p>
          <ana-button slot="end" size="sm" variant="ghost" description="the role of Robin de Vries">Change</ana-button>
        </ana-list-item>
        <ana-list-item>
          <ana-avatar slot="start" label="Sam Bakker" src=${photoOf('Sam Bakker')} aria-hidden="true"></ana-avatar>
          <p class="ana-text-md-semibold">Sam Bakker</p>
          <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">Can only look</p>
          <ana-button slot="end" size="sm" variant="ghost" description="the role of Sam Bakker">Change</ana-button>
        </ana-list-item>
      </ana-list>
    </ana-card>
  `,
};

/**
 * People who talk about one thing. The oldest is at the top, so you read it like a conversation, and you write at the end.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=88-615" target="_blank" rel="noreferrer">Open Comments in Figma</a>
 */
export const Comments = {
  render: () => html`
    <div style="display: grid; gap: var(--ana-space-6); max-width: 480px">
      <h2 class="ana-text-xl-semibold">2 comments</h2>
      <ana-list>
        <ana-list-item style="align-items: start">
          <ana-avatar slot="start" label="Noor Visser" src=${photoOf('Noor Visser')} aria-hidden="true"></ana-avatar>
          <p class="ana-text-sm-semibold">Noor Visser</p>
          <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">Today, 10:42</p>
          <p style="margin-block-start: var(--ana-space-1)">The button on the ticket page is below the fold on a phone. Can we move it up?</p>
        </ana-list-item>
        <ana-list-item style="align-items: start">
          <ana-avatar slot="start" label="Robin de Vries" src=${photoOf('Robin de Vries')} aria-hidden="true"></ana-avatar>
          <p class="ana-text-sm-semibold">Robin de Vries</p>
          <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">Today, 11:15</p>
          <p style="margin-block-start: var(--ana-space-1)">Done. The photo is a bit smaller now, so the button fits.</p>
        </ana-list-item>
      </ana-list>
      <form style="display: grid; gap: var(--ana-space-3)" onsubmit="return false">
        <ana-text-area label="Your comment" name="comment" required></ana-text-area>
        <ana-button-group label="Your comment"><ana-button type="submit">Post comment</ana-button></ana-button-group>
      </form>
    </div>
  `,
};
