import { html } from 'lit';
import '../index.js';
import { blocks } from '../../.storybook/blocks.js';

export default {
  title: 'Blocks/Account',
  id: 'blocks-settings',
  tags: ['draft'],
  parameters: blocks('For your own settings, messages and plan.'),
};

/**
 * For settings that work right away. That is why there is no save button.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=10-14" target="_blank" rel="noreferrer">Open Notifications in Figma</a>
 */
export const Notifications = {
  name: 'Which emails you get',
  render: () => html`
    <ana-card style="max-width: 400px">
      <h2 slot="heading">Email notifications</h2>
      <p>Choose what we send you.</p>
      <div style="display: grid">
        <ana-switch label="Comments on your work" checked></ana-switch>
        <ana-switch label="Weekly summary"></ana-switch>
      </div>
    </ana-card>
  `,
};

/**
 * Something you cannot undo, at the end of the settings. The button only opens the question. The modal says what goes away, and its button says the verb again. Try it.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=88-626" target="_blank" rel="noreferrer">Open Delete account in Figma</a>
 */
export const DeleteAccount = {
  name: 'Delete account',
  render: () => html`
    <ana-card style="max-width: 480px">
      <h2 slot="heading">Delete your account</h2>
      <p>Your 4 projects and 412 photos go away. Other people keep the projects they own.</p>
      <ana-button slot="actions" variant="secondary" onclick="this.parentElement.querySelector('ana-modal').open = true">Delete account</ana-button>
      <ana-modal heading="Delete your account?">
        <p>You have 30 days to change your mind. After that, it is gone for good.</p>
        <ana-button slot="actions" variant="critical" onclick="this.parentElement.open = false">Delete account</ana-button>
        <ana-button slot="actions" variant="ghost" onclick="this.parentElement.open = false">Keep account</ana-button>
      </ana-modal>
    </ana-card>
  `,
};
