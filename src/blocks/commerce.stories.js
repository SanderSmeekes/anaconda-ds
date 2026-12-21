import { html } from 'lit';
import '../index.js';
import { blocks } from '../../.storybook/blocks.js';

export default {
  title: 'Blocks/Commerce',
  tags: ['draft'],
  parameters: blocks('For choosing, buying and paying.'),
};

/**
 * To compare plans. Only the plan you suggest has a primary button. Every button says which plan it is, so it also makes sense without the card.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=47-1494" target="_blank" rel="noreferrer">Open Pricing in Figma</a>
 */
export const Pricing = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: var(--ana-space-4)">
      <ana-card>
        <h2 slot="heading">Free</h2>
        <p>To try it on your own.</p>
        <p><span class="ana-text-3xl-semibold">€0</span> a month</p>
        <ul style="display: grid; gap: var(--ana-space-2); margin: 0; padding: 0; list-style: none">
          <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon name="check"></ana-icon>2 projects</li>
          <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon name="check"></ana-icon>100 photos</li>
        </ul>
        <ana-button slot="actions" variant="secondary">Start for free</ana-button>
      </ana-card>
      <ana-card>
        <div slot="heading" style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--ana-space-3)">
          <h2 style="margin: 0; font: inherit">Pro</h2>
          <ana-badge tone="info">Most chosen</ana-badge>
        </div>
        <p>To use it every day.</p>
        <p><span class="ana-text-3xl-semibold">€8</span> a month</p>
        <ul style="display: grid; gap: var(--ana-space-2); margin: 0; padding: 0; list-style: none">
          <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon name="check"></ana-icon>Unlimited projects</li>
          <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon name="check"></ana-icon>10,000 photos</li>
          <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon name="check"></ana-icon>Weekly summary</li>
        </ul>
        <ana-button slot="actions">Choose Pro</ana-button>
      </ana-card>
      <ana-card>
        <h2 slot="heading">Team</h2>
        <p>To work on it together.</p>
        <p><span class="ana-text-3xl-semibold">€20</span> a month</p>
        <ul style="display: grid; gap: var(--ana-space-2); margin: 0; padding: 0; list-style: none">
          <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon name="check"></ana-icon>Everything in Pro</li>
          <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon name="check"></ana-icon>Up to 10 people</li>
          <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon name="check"></ana-icon>One bill for everyone</li>
        </ul>
        <ana-button slot="actions" variant="secondary">Choose Team</ana-button>
      </ana-card>
    </div>
  `,
};
