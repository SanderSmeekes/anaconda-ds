import { html } from 'lit';
import '../index.js';
import { blocks } from '../../.storybook/blocks.js';
import boat from './images/boat.svg';
import museum from './images/museum.svg';

export default {
  title: 'Blocks/Shop',
  id: 'blocks-commerce',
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
 * What someone wants to buy. The price is for the whole row, so it always fits with the number.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=88-314" target="_blank" rel="noreferrer">Open Cart in Figma</a>
 */
export const Cart = {
  render: () => html`
    <ana-list style="max-width: 560px">
      <ana-list-item>
        <img slot="start" src=${museum} alt="" style="width: 96px; border-radius: var(--ana-radius-sm)" />
        <p class="ana-text-md-semibold">Print: The museum</p>
        <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">A3, on thick paper</p>
        <div role="group" aria-label="How many: Print: The museum" style="display: flex; align-items: center; margin-block-start: var(--ana-space-2)">
          <ana-button size="sm" variant="secondary" icon="delete" icon-only>Take it out</ana-button>
          <span class="ana-text-sm-semibold" style="min-width: 5ch; text-align: center">1</span>
          <ana-button size="sm" variant="secondary" icon="add" icon-only>One more</ana-button>
        </div>
        <span slot="end" class="ana-text-md-semibold">€24.00</span>
      </ana-list-item>
      <ana-list-item>
        <img slot="start" src=${boat} alt="" style="width: 96px; border-radius: var(--ana-radius-sm)" />
        <p class="ana-text-md-semibold">Postcards: A week on a boat</p>
        <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">Set of 8, with envelopes</p>
        <div role="group" aria-label="How many: Postcards: A week on a boat" style="display: flex; align-items: center; margin-block-start: var(--ana-space-2)">
          <ana-button size="sm" variant="secondary" icon="less" icon-only>One less</ana-button>
          <span class="ana-text-sm-semibold" style="min-width: 5ch; text-align: center">2</span>
          <ana-button size="sm" variant="secondary" icon="add" icon-only>One more</ana-button>
        </div>
        <span slot="end" class="ana-text-md-semibold">€25.00</span>
      </ana-list-item>
    </ana-list>
  `,
};

/**
 * Where an order goes. The addresses someone used before are already there.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=88-343" target="_blank" rel="noreferrer">Open Choose an address in Figma</a>
 */
export const ChooseAddress = {
  name: 'Choose an address',
  render: () => html`
    <ana-radio-group variant="card" label="Where should it go?" value="home" style="width: 100%; max-width: 480px">
      <ana-radio value="home" label="Home" help="Lime Street 12, 1234 AB Amsterdam"></ana-radio>
      <ana-radio value="work" label="Work" help="Harbour Road 80, 1234 CD Amsterdam"></ana-radio>
      <ana-radio value="other" label="Another address" help="A friend, or somewhere new."></ana-radio>
    </ana-radio-group>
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
        <ana-button-group slot="actions" label="Pay"><ana-button>Pay €4.00</ana-button></ana-button-group>
      </ana-card>
    </div>
  `,
};
