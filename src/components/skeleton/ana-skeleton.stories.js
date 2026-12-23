import { html } from 'lit';
import '../../index.js';
import image from '../../blocks/images/placeholder.svg';

export default {
  title: 'Components/Feedback/Skeleton',
  id: 'components-skeleton',
  component: 'ana-skeleton',
  tags: ['draft'],
  args: { label: 'Your activity is loading', variant: 'list', rows: 3 },
  argTypes: {
    variant: { control: 'inline-radio', options: ['list', 'text', 'card'] },
    rows: { control: { type: 'number', min: 1, max: 12 } },
  },
  render: ({ label, variant, rows }) => html`<ana-skeleton label=${label} variant=${variant} rows=${rows} style="max-width: 480px"></ana-skeleton>`,
};

export const Default = { name: 'List' };

/** For a text, like the introduction of a page. */
export const Text = { args: { label: 'The text is loading', variant: 'text', rows: 4 } };

/** For one card with a picture. Use one for every card that is coming. */
export const Card = {
  args: { label: 'The stories are loading', variant: 'card', rows: 2 },
  render: ({ label, variant, rows }) => html`<ana-skeleton label=${label} variant=${variant} rows=${rows} style="max-width: 320px"></ana-skeleton>`,
};

/** The title of the card is already there, because the page knows it. */
export const InACard = {
  name: 'In a card',
  args: { rows: 4 },
  render: ({ label, variant, rows }) => html`
    <ana-card style="max-width: 480px">
      <h2 slot="heading">Latest activity</h2>
      <ana-skeleton label=${label} variant=${variant} rows=${rows}></ana-skeleton>
    </ana-card>
  `,
};

/** Press the button, and the cards come in. Nothing on the page jumps. */
export const ThenTheContent = {
  name: 'And then the content',
  render: () => {
    const load = ({ currentTarget: button }) => {
      if (button.loading) return;
      const [waiting, ready] = button.parentElement.querySelectorAll('[data-part]');
      waiting.hidden = false;
      ready.hidden = true;
      button.loading = true;
      setTimeout(() => {
        waiting.hidden = true;
        ready.hidden = false;
        button.loading = false;
      }, 2500);
    };
    const grid = 'grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: var(--ana-space-6)';
    return html`
      <div style="display: grid; gap: var(--ana-space-6); max-width: 640px">
        <style>
          [data-part]:not([hidden]) {
            display: grid;
          }
        </style>
        <div data-part="waiting" style=${grid} hidden>
          <ana-skeleton label="The stories are loading" variant="card" rows="2"></ana-skeleton>
          <ana-skeleton variant="card" rows="2"></ana-skeleton>
        </div>
        <div data-part="ready" style=${grid}>
          ${['A museum ticket in two steps', 'One font for everything we make'].map(
            (title) => html`
              <ana-card>
                <img slot="media" src=${image} alt="" />
                <h2 slot="heading">${title}</h2>
                <p>We took three steps out, and more people finished it.</p>
              </ana-card>
            `,
          )}
        </div>
        <ana-button variant="secondary" style="justify-self: start" @click=${load}>Load again</ana-button>
      </div>
    `;
  },
};
