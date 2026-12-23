import { html } from 'lit';
import '../../index.js';

const show = ({ currentTarget }) => (currentTarget.parentElement.querySelector('ana-toast').open = true);

export default {
  title: 'Components/Feedback/Toast',
  id: 'components-toast',
  component: 'ana-toast',
  tags: ['draft'],
  args: { open: false },
  render: ({ open }) => html`
    <div>
      <ana-button variant="secondary" @click=${show}>Save</ana-button>
      <ana-toast .open=${open}>Your profile is saved.</ana-toast>
    </div>
  `,
};

/** Press the button. It goes away after 6 seconds, and waits while you point at it. */
export const Default = {};

/** With a button it stays for 10 seconds, so there is time to get there. */
export const Undo = {
  name: 'With Undo',
  render: ({ open }) => html`
    <div>
      <ana-button variant="secondary" @click=${show}>Remove Sam</ana-button>
      <ana-toast .open=${open}>
        Sam Bakker is not in the team anymore.
        <ana-button slot="actions" variant="text" size="sm" @click=${({ currentTarget }) => (currentTarget.parentElement.open = false)}>Undo</ana-button>
      </ana-toast>
    </div>
  `,
};
