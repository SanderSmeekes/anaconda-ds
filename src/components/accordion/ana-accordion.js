import { solidGlass, topLight } from '../gloss-styles.js';
import { LitElement, css, html } from 'lit';
import './ana-accordion-item.js';

/**
 * A list of titles that each open to show more. People see everything there is, and open only what they need.
 * More than one item can be open, so you can compare them.
 *
 * @element ana-accordion
 * @slot - The items. Each one is an `ana-accordion-item`.
 * @rule It MUST NOT hide something everyone needs, like an error, a price or a field that someone must fill in.
 * @rule It SHOULD have two items or more. For one short explanation, use `ana-toggletip`.
 * @rule An accordion inside an `ana-card` MUST have the variant `inline`, so there is never a card in a card.
 * @instead ana-tabs - The parts are views of the same thing, and one is enough.
 * @instead ana-toggletip - It is only one short explanation.
 * @never `variant="card"` inside an `ana-card` - That is a card in a card.
 * @keyboard Tab - Moves to the next title. If an item is open, it first goes to the controls in it.
 * @keyboard Enter or Space - Opens or closes the item.
 */
export class AnaAccordion extends LitElement {
  static properties = {
    variant: { reflect: true },
  };

  static styles = css`
    :host {
      display: grid;
      container-type: inline-size;
    }
    ::slotted(*) {
      --item-space: 0px;
      --item-space-block: var(--ana-space-3);
      --item-heading-size: var(--ana-font-size-md);
      --item-heading-line: var(--ana-font-line-height-md);
      --item-heading-spacing: var(--ana-font-letter-spacing-md);
      --item-space-end: var(--ana-space-4);
      --item-radius: var(--ana-radius-sm);
      --item-ring: var(--ana-size-focus-gap);
    }
    /* The title is bigger to press than it looks, and still lines up with what is above and below. */
    :host(:not([variant='card'])) {
      margin-block: calc(-1 * var(--ana-space-3));
    }
    :host(:not([variant='card'])) ::slotted(:not(:first-child)) {
      border-block-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
    }
    :host([variant='card']) {
      gap: var(--ana-space-3);
    }
    :host([variant='card']) ::slotted(*) {
      --item-space: var(--ana-space-6);
      --item-space-block: var(--ana-space-4);
      --item-heading-size: var(--ana-font-size-lg);
      --item-heading-line: var(--ana-font-line-height-lg);
      --item-heading-spacing: var(--ana-font-letter-spacing-lg);
      --item-space-end: var(--item-space);
      --item-radius: var(--ana-radius-lg);
      /* Inside the card, so it does not touch the content of an open item. */
      --item-ring: calc(-1 * var(--ana-space-1) - var(--ana-border-width-focus));
      border: var(--ana-border-width-default) solid var(--ana-color-border-default);
      border-radius: var(--ana-radius-lg);
      ${solidGlass}
      box-shadow:
        ${topLight},
        var(--ana-shadow-raised);
    }
    /* The same as ana-card: less space inside on a phone. */
    @media (max-width: 599px) {
      @container (max-width: 399px) {
        :host([variant='card']) ::slotted(*) {
          --item-space: var(--ana-space-4);
        }
      }
    }
  `;

  constructor() {
    super();
    /**
     * How it looks. `inline` has a line between the items and fits in a card or in text. `card` makes every item a card of its own, straight on the page.
     * @type {'inline' | 'card'}
     */
    this.variant = 'inline';
  }

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define('ana-accordion', AnaAccordion);
