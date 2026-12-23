import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Content/Chip',
  id: 'components-chip',
  component: 'ana-chip',
  tags: ['draft'],
  args: { label: 'Amsterdam' },
  render: ({ label }) => html`<ana-chip label=${label}></ana-chip>`,
};

export const Default = {};

/** A person has their avatar before the name. The name is already there, so the avatar has `aria-hidden`. */
export const Person = {
  render: () => html`
    <ana-chip label="Noor Visser"><ana-avatar slot="start" size="sm" label="Noor Visser" aria-hidden="true"></ana-avatar></ana-chip>
  `,
};

/** More than one goes over more lines. Try it: take one out, and the focus goes to the next one. */
export const MoreThanOne = {
  name: 'More than one',
  render: () => {
    const close = ({ currentTarget: chip }) => {
      (chip.nextElementSibling ?? chip.previousElementSibling)?.focus();
      chip.remove();
    };
    return html`
      <div role="group" aria-label="People you chose" style="display: flex; flex-wrap: wrap; gap: var(--ana-space-2); max-width: 400px">
        ${['Noor Visser', 'Sam Bakker', 'Robin de Vries'].map(
          (name) => html`<ana-chip label=${name} @close=${close}><ana-avatar slot="start" size="sm" label=${name} aria-hidden="true"></ana-avatar></ana-chip>`,
        )}
      </div>
    `;
  },
};
