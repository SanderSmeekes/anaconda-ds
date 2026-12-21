import { html } from 'lit';
import '../index.js';

export default {
  title: 'Experiments/Three brands',
  tags: ['!autodocs', 'experiment'],
};

// Question: how far can the same components go when only the tokens change?
// These are light only, and the values are loose on purpose. This is an experiment.
const brands = {
  Anaconda: {},
  Fern: {
    'color-action-primary-default': '#1f5c3d',
    'color-action-primary-hover': '#164630',
    'color-action-secondary-default': '#e4e8dc',
    'color-action-secondary-hover': '#d5dbc9',
    'color-border-focus': '#1f5c3d',
    'color-surface-raised': '#fbfaf5',
    'radius-md': '2px',
    'radius-lg': '2px',
    'font-family-body': 'Georgia, serif',
  },
  Bubble: {
    'color-action-primary-default': '#b4236f',
    'color-action-primary-hover': '#931a59',
    'color-action-secondary-default': '#fbe3ef',
    'color-action-secondary-hover': '#f6cfe2',
    'color-border-focus': '#b4236f',
    'color-surface-raised': '#fff8fb',
    'radius-md': '999px',
    'radius-lg': '32px',
    'motion-scale-press': '0.94',
  },
};

const style = (tokens) =>
  Object.entries(tokens)
    .map(([name, value]) => `--ana-${name}: ${value}`)
    .join('; ');

export const SideBySide = {
  render: () => html`
    <div
      style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: var(--ana-space-6)"
    >
      ${Object.entries(brands).map(
        ([name, tokens]) => html`
          <div data-theme="light" style=${style(tokens)}>
            <ana-card>
              <h2 slot="heading">${name}</h2>
              <ana-text-field label="Email" type="email" help="One email a week."></ana-text-field>
              <ana-switch label="Weekly summary" checked></ana-switch>
              <ana-button slot="actions">Sign up</ana-button>
              <ana-button slot="actions" variant="secondary">Not now</ana-button>
            </ana-card>
          </div>
        `,
      )}
    </div>
  `,
};
