import { html, svg } from 'lit';
import { keyed } from 'lit/directives/keyed.js';
import { createMorph } from 'morphicons/dom';
import { icons } from '../components/icon/icons.js';

// Morphicons ignores the setting for reduced motion unless you ask for it.
const options = (spring) => ({ spring, reducedMotion: 'user' });

export default {
  title: 'Experiments/Morphing icons',
  tags: ['!autodocs', 'experiment'],
  args: { spring: 'snappy' },
  argTypes: { spring: { control: 'inline-radio', options: ['snappy', 'smooth', 'bouncy'] } },
};

// To use a pair in the system, add it to `pairs` in src/components/icon/icons.js.
const pairs = [
  ['add', 'close', 'Open and close'],
  ['show', 'hide', 'Show and hide'],
  ['edit', 'check', 'Edit and done'],
  ['notifications', 'check', 'Notify me'],
  ['open', 'close', 'More and less'],
];

function change({ currentTarget: button }) {
  const on = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', on);
  const { from, to, spring } = button.dataset;
  button.morph ??= createMorph(button.querySelector('path'), icons[from], options(spring));
  button.morph.morphTo(icons[on ? to : from]);
}

// Morphicons draws an icon as one path, so the start is made of the same parts.
const start = (name) =>
  icons[name].map(([tag, a]) =>
    tag === 'circle' ? `M${+a.cx - +a.r} ${a.cy}a${a.r} ${a.r} 0 1 0 ${2 * a.r} 0a${a.r} ${a.r} 0 1 0 ${-2 * a.r} 0` : a.d,
  );

/** Press a button, and press it again before it is done. The change turns around halfway. */
export const Pairs = {
  render: ({ spring }) => html`${keyed(spring, list(spring))}`,
};

const list = (spring) => html`
    <div style="display: grid; gap: var(--ana-space-2); justify-items: start">
      ${pairs.map(
        ([from, to, label]) => html`
          <button
            class="ana-text-md-regular"
            style="display: flex; align-items: center; gap: var(--ana-space-3); padding: var(--ana-space-2); border: 0; border-radius: var(--ana-radius-md); background: none; color: inherit; cursor: pointer"
            aria-pressed="false"
            data-from=${from}
            data-to=${to}
            data-spring=${spring}
            @click=${change}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              style="width: 32px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round"
            >
              ${svg`<path d=${start(from).join('')}></path>`}
            </svg>
            ${label}
          </button>
        `,
      )}
    </div>
  `;
