import { html, nothing } from 'lit';
import { live, wait } from './shared.js';

export default { title: 'Patterns/After you save', tags: ['!autodocs', 'draft'] };

/** Save it, take someone out of the team, and look what happens with an email that does not work. */
export const Example = {
  render: live({ isIn: true, error: '' }, ({ isIn, error }, update) => {
    const part = ({ currentTarget }, name) => currentTarget.closest('.pattern').querySelector(name);
    const save = async (event) => {
      event.preventDefault();
      const button = event.currentTarget.querySelector('[type="submit"]');
      const field = event.currentTarget.querySelector('ana-text-field');
      if (button.loading) return;
      Object.assign(button, { loading: true, done: false });
      await wait(900);
      button.loading = false;
      if (field.value.startsWith('noor@')) {
        update({ error: 'Noor uses this email already. Use another one.' });
        return field.focus();
      }
      update({ error: '' });
      button.done = true;
    };
    const remove = async (event) => {
      const modal = part(event, 'ana-modal');
      modal.open = false;
      await modal.updateComplete;
      const root = update({ isIn: false });
      root.querySelector('ana-toast').open = true;
      root.querySelector('[data-part="team"]').focus();
    };
    const undo = async (event) => {
      part(event, 'ana-toast').open = false;
      const button = update({ isIn: true }).querySelector('[data-part="sam"]');
      // A new button can only get the focus after it is drawn.
      await button.updateComplete;
      button.focus();
    };
    return html`
      <ana-card>
        <h3 slot="heading">Your email</h3>
        <form @submit=${save}>
          <ana-text-field label="Email" type="email" name="email" required value="mia@example.com" help="Try noor@example.com to see an error." error=${error}></ana-text-field>
          <ana-button-group label="Email"><ana-button type="submit" done-label="Saved">Save</ana-button></ana-button-group>
        </form>
      </ana-card>
      <ana-card>
        <h3 slot="heading" tabindex="-1" data-part="team">Your team</h3>
        <ana-list>
          <ana-list-item><ana-avatar slot="start" label="Mia Chen" aria-hidden="true"></ana-avatar><p>Mia Chen</p></ana-list-item>
          ${isIn
            ? html`
                <ana-list-item>
                  <ana-avatar slot="start" label="Sam Bakker" aria-hidden="true"></ana-avatar>
                  <p>Sam Bakker</p>
                  <ana-button slot="end" size="sm" variant="ghost" data-part="sam" description="Sam Bakker" @click=${(event) => (part(event, 'ana-modal').open = true)}>Remove</ana-button>
                </ana-list-item>
              `
            : nothing}
        </ana-list>
      </ana-card>
      <ana-modal heading="Remove Sam from the team?">
        <p>Sam cannot open your projects anymore. What Sam made stays.</p>
        <ana-button slot="actions" variant="critical" @click=${remove}>Remove Sam</ana-button>
        <ana-button slot="actions" variant="ghost" @click=${(event) => (part(event, 'ana-modal').open = false)}>Do not remove</ana-button>
      </ana-modal>
      <ana-toast>Sam is not in the team anymore<ana-button slot="actions" variant="text" size="sm" @click=${undo}>Undo</ana-button></ana-toast>
    `;
  }),
};
