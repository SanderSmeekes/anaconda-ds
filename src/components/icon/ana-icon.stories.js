import { html } from 'lit';
import '../../index.js';
import { icons, pairs } from './icons.js';

export default {
  title: 'Components/Content/Icon',
  id: 'components-icon',
  component: 'ana-icon',
  tags: ['draft'],
  args: { icon: 'notifications', size: 'md', label: '' },
  argTypes: {
    icon: { control: 'select', options: Object.keys(icons) },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  render: ({ icon, size, label }) => html`<ana-icon icon=${icon} size=${size} label=${label}></ana-icon>`,
};

export const Default = {};

/** Every icon you can use. */
export const All = {
  name: 'All icons',
  render: () => html`
    <ul
      style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: var(--ana-space-4); margin: 0; padding: 0; list-style: none"
    >
      ${Object.keys(icons).map(
        (name) => html`
          <li class="ana-text-sm-regular" style="display: flex; align-items: center; gap: var(--ana-space-2)">
            <ana-icon icon=${name}></ana-icon>${name}
          </li>
        `,
      )}
    </ul>
  `,
};

export const Small = { args: { size: 'sm' } };

/** There is no text here, so the icon has a label for screen readers. */
export const WithLabel = { name: 'With a label', args: { icon: 'warning', label: 'Warning' } };

/** Press a button. These icons change shape, and all others switch at once. Press again halfway, and it turns around. */
export const Changing = {
  name: 'Changes into another',
  render: () => html`
    <div style="display: flex; gap: var(--ana-space-2)">
      ${pairs.map(
        ([from, to]) => html`
          <ana-button
            variant="secondary"
            icon=${from}
            @click=${({ currentTarget: button }) => (button.icon = button.icon === from ? to : from)}
            >${from} / ${to}</ana-button
          >
        `,
      )}
    </div>
  `,
};
