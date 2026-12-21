import { html } from 'lit';
import '../../index.js';
import { icons } from './icons.js';

export default {
  title: 'Components/Icon',
  component: 'ana-icon',
  tags: ['draft'],
  args: { name: 'notifications', size: 'md', label: '' },
  argTypes: {
    name: { control: 'select', options: Object.keys(icons) },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  render: ({ name, size, label }) => html`<ana-icon name=${name} size=${size} label=${label}></ana-icon>`,
};

export const Default = {};
export const Small = { args: { size: 'sm' } };

/** There is no text here, so the icon has a label for screen readers. */
export const WithLabel = { args: { name: 'warning', label: 'Warning' } };

/** Every icon you can use. */
export const All = {
  render: () => html`
    <ul
      style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: var(--ana-space-4); margin: 0; padding: 0; list-style: none"
    >
      ${Object.keys(icons).map(
        (name) => html`
          <li class="ana-text-sm-regular" style="display: flex; align-items: center; gap: var(--ana-space-2)">
            <ana-icon name=${name}></ana-icon>${name}
          </li>
        `,
      )}
    </ul>
  `,
};
