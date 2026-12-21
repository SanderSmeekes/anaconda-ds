import { html } from 'lit';
import '../index.js';

export default {
  title: 'Foundations/Themes',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

const themes = [
  ['anaconda', 'Anaconda', 'Clear and direct'],
  ['fern', 'Fern', 'Calm, with a paper feel'],
  ['bubble', 'Bubble', 'Round and playful'],
];
const modes = ['light', 'dark'];

const example = (name, description) => html`
  <ana-card style="height: 100%">
    <h2 slot="heading">${name}</h2>
    <p>${description}</p>
    <ana-text-field label="Email" type="email" help="One email a week."></ana-text-field>
    <ana-switch label="Weekly summary" checked></ana-switch>
    <div><ana-badge>Draft</ana-badge> <ana-badge tone="positive">Published</ana-badge></div>
    <ana-button-group slot="actions" label="Sign up">
      <ana-button>Sign up</ana-button>
      <ana-button variant="secondary">Not now</ana-button>
    </ana-button-group>
  </ana-card>
`;

/** The same components in every theme and mode. Only the tokens are different. */
export const AllThemes = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr))">
      ${modes.flatMap((mode) =>
        themes.map(
          ([theme, name, description]) => html`
            <div
              data-theme=${theme}
              data-mode=${mode}
              style="padding: var(--ana-space-6); background: var(--ana-color-surface-default)"
            >
              ${example(name, description)}
            </div>
          `,
        ),
      )}
    </div>
  `,
};
