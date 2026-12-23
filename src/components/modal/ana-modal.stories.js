import { html } from 'lit';
import '../../index.js';

const show = ({ currentTarget: button }) => (button.nextElementSibling.open = true);
const close = ({ currentTarget: button }) => (button.closest('ana-modal').open = false);

export default {
  title: 'Components/Overlays/Modal',
  id: 'components-modal',
  component: 'ana-modal',
  tags: ['draft'],
  args: { heading: 'Invite someone', open: false },
};

/** Press the button. You close it with the cross, a button, Escape, or by pressing next to it. */
export const Default = {
  render: ({ heading, open }) => html`
    <ana-button @click=${show}>Invite someone</ana-button>
    <ana-modal heading=${heading} ?open=${open}>
      <ana-text-field label="Email" type="email" help="They get an email with a link."></ana-text-field>
      <ana-button slot="actions" @click=${close}>Send invite</ana-button>
      <ana-button slot="actions" variant="ghost" @click=${close}>Cancel</ana-button>
    </ana-modal>
  `,
};

/** The heading is the question, and the button says exactly what happens. */
export const Critical = {
  args: { heading: 'Delete New website?' },
  render: ({ heading }) => html`
    <ana-button variant="secondary" icon="delete" @click=${show}>Delete project</ana-button>
    <ana-modal heading=${heading}>
      <p>This deletes 3 pages and 41 photos for everyone in your team. You cannot undo this.</p>
      <ana-button slot="actions" variant="critical" @click=${close}>Delete project</ana-button>
      <ana-button slot="actions" variant="ghost" @click=${close}>Keep project</ana-button>
    </ana-modal>
  `,
};

/** A long text scrolls, and the title and the buttons stay in view. If this happens often, use a page. */
export const LongContent = {
  name: 'More than fits',
  args: { heading: 'What changed in the terms' },
  render: ({ heading }) => html`
    <ana-button variant="secondary" @click=${show}>Read the terms</ana-button>
    <ana-modal heading=${heading}>
      ${Array.from({ length: 12 }, (_, i) => html`<p>${i + 1}. We keep your photos for 30 days after you delete them, so you can bring them back.</p>`)}
      <ana-button slot="actions" @click=${close}>Agree</ana-button>
    </ana-modal>
  `,
};
