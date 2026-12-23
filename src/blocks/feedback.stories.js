import { html } from 'lit';
import '../index.js';
import { blocks } from '../../.storybook/blocks.js';
import { photoOf } from './images/people.js';
import plant from './images/plant.svg';

export default {
  title: 'Blocks/Feedback',
  tags: ['draft'],
  parameters: blocks('For the moments that are easy to forget: the first time, nothing found, something went wrong, and it worked.'),
};

/**
 * The first time someone opens a page, before there is anything on it. Say what they can do here, and give one way to start.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=88-707" target="_blank" rel="noreferrer">Open First time in Figma</a>
 */
export const FirstTime = {
  name: 'First time',
  render: () => html`
    <div style="display: grid; justify-items: center; gap: var(--ana-space-4); max-width: 400px; text-align: center">
      <img src=${plant} alt="" style="width: 100%; border-radius: var(--ana-radius-lg)" />
      <div>
        <h2 class="ana-text-xl-semibold">Start your first project</h2>
        <p class="ana-text-md-regular" style="color: var(--ana-color-text-muted)">Keep the files, the people and the dates in one place.</p>
      </div>
      <ana-button-group label="Projects">
        <ana-button>Create project</ana-button>
        <ana-button variant="ghost">Look at an example</ana-button>
      </ana-button-group>
    </div>
  `,
};

/**
 * Something worked, and someone else has to do the next step. Say who, and how long they have.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=88-872" target="_blank" rel="noreferrer">Open Invite sent in Figma</a>
 */
export const InviteSent = {
  name: 'Invite sent',
  render: () => html`
    <ana-card style="max-width: 480px">
      <h2 slot="heading">Your invite is on its way</h2>
      <ana-list-item>
        <ana-avatar slot="start" label="Noor Visser" src=${photoOf('Noor Visser')} aria-hidden="true"></ana-avatar>
        <p class="ana-text-md-semibold">Noor Visser</p>
        <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">noor.visser@example.com</p>
        <ana-badge slot="end" tone="info">Invited</ana-badge>
      </ana-list-item>
      <p>Noor gets an email with a link. It works until 29 December.</p>
      <ana-button slot="actions" variant="secondary">Invite someone else</ana-button>
      <ana-button slot="actions" variant="ghost">Take it back</ana-button>
    </ana-card>
  `,
};

/**
 * Saving did not work. The message is above the thing it is about. It first says that nothing is lost, because that is the first question.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=88-837" target="_blank" rel="noreferrer">Open Not saved in Figma</a>
 */
export const NotSaved = {
  name: 'Not saved',
  render: () => html`
    <div style="display: grid; gap: var(--ana-space-4); max-width: 480px">
      <ana-banner tone="critical" role="alert">
        <p>Your text is still here, but we could not save it. Are you online?</p>
        <ana-button slot="actions" variant="text" size="sm">Try again</ana-button>
      </ana-banner>
      <ana-text-area
        label="Notes for the team"
        value="The museum wants the new photos before 12 January. Sam still has to write the text for 38 of them."
      ></ana-text-area>
    </div>
  `,
};

/**
 * A search without results. Say what someone was looking for, guess what they mean, and show something they can use.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=88-809" target="_blank" rel="noreferrer">Open Nothing found in Figma</a>
 */
export const NothingFound = {
  name: 'Nothing found',
  render: () => html`
    <div style="display: grid; gap: var(--ana-space-6); max-width: 480px">
      <ana-search label="Search projects" value="webiste"></ana-search>
      <div role="status">
        <h2 class="ana-text-lg-semibold">Nothing for “webiste”</h2>
        <p class="ana-text-md-regular">Did you mean <a class="ana-link" href="#website">website</a>?</p>
      </div>
      <div style="display: grid; gap: var(--ana-space-3)">
        <h3 class="ana-text-sm-semibold" style="color: var(--ana-color-text-muted)">You opened these last</h3>
        <ana-list>
          <ana-list-item>
            <p class="ana-text-md-semibold"><a class="ana-link" href="#photos">Photo library</a></p>
            <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">Yesterday, 16:20</p>
            <ana-badge slot="end" tone="positive">Published</ana-badge>
          </ana-list-item>
          <ana-list-item>
            <p class="ana-text-md-semibold"><a class="ana-link" href="#newsletter">Spring newsletter</a></p>
            <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">Thursday, 9:05</p>
            <ana-badge slot="end">Draft</ana-badge>
          </ana-list-item>
        </ana-list>
      </div>
    </div>
  `,
};
