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
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: var(--ana-space-6)">
      <ana-card>
        <h2 slot="heading">Free</h2>
        <div style="display: grid; gap: var(--ana-space-6)">
          <p style="margin: 0">To try it on your own.</p>
          <p style="margin: 0"><span class="ana-text-3xl-semibold">€0</span> a month</p>
          <ul style="display: grid; gap: var(--ana-space-3); margin: 0; padding: 0; list-style: none">
            <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon icon="check"></ana-icon>2 projects</li>
            <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon icon="check"></ana-icon>100 photos</li>
          </ul>
        </div>
        <ana-button slot="actions" variant="secondary">Start for free</ana-button>
      </ana-card>
      <ana-card>
        <h2 slot="heading">Pro</h2>
        <ana-badge slot="end" tone="info">Most chosen</ana-badge>
        <div style="display: grid; gap: var(--ana-space-6)">
          <p style="margin: 0">To use it every day.</p>
          <p style="margin: 0"><span class="ana-text-3xl-semibold">€8</span> a month</p>
          <ul style="display: grid; gap: var(--ana-space-3); margin: 0; padding: 0; list-style: none">
            <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon icon="check"></ana-icon>Unlimited projects</li>
            <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon icon="check"></ana-icon>10,000 photos</li>
            <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon icon="check"></ana-icon>Weekly summary</li>
          </ul>
        </div>
        <ana-button slot="actions">Choose Pro</ana-button>
      </ana-card>
      <ana-card>
        <h2 slot="heading">Team</h2>
        <div style="display: grid; gap: var(--ana-space-6)">
          <p style="margin: 0">To work on it together.</p>
          <p style="margin: 0"><span class="ana-text-3xl-semibold">€20</span> a month</p>
          <ul style="display: grid; gap: var(--ana-space-3); margin: 0; padding: 0; list-style: none">
            <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon icon="check"></ana-icon>Everything in Pro</li>
            <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon icon="check"></ana-icon>Up to 10 people</li>
            <li style="display: flex; align-items: center; gap: var(--ana-space-2)"><ana-icon icon="check"></ana-icon>One bill for everyone</li>
          </ul>
        </div>
        <ana-button slot="actions" variant="secondary">Choose Team</ana-button>
      </ana-card>
    </div>
  `,
};

/**
 * What someone pays, just before they pay. Every amount is a row in an `ana-list`, and the last row is the total. The button says the amount again, so it is clear what happens.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=52-211" target="_blank" rel="noreferrer">Open Order summary in Figma</a>
 */
export const OrderSummary = {
  name: 'Order summary',
  render: () => html`
    <div style="max-width: 400px">
      <ana-card>
        <h2 slot="heading">Your order</h2>
        <ana-list>
          <ana-list-item><p>Pro, monthly</p><span slot="end">€8.00</span></ana-list-item>
          <ana-list-item><p>Discount for 3 months</p><span slot="end">−€4.00</span></ana-list-item>
          <ana-list-item><p class="ana-text-md-semibold">To pay now</p><span slot="end" class="ana-text-md-semibold">€4.00</span></ana-list-item>
        </ana-list>
        <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">After 3 months you pay €8.00 a month. You can stop at any time.</p>
        <ana-button slot="actions">Pay €4.00</ana-button>
      </ana-card>
    </div>
  `,
};
