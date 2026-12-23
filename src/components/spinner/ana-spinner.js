import { LitElement, css, html } from 'lit';
import { ring, turn } from '../spinner-styles.js';

/**
 * A ring that turns while people wait, for something that has no shape yet, like a file that opens or a payment that is checked.
 * Know what is coming? Then `ana-skeleton` is better, because the page does not jump.
 *
 * @element ana-spinner
 * @rule It MUST only be there while something is busy. Take it away when it is ready or when it went wrong, and say which of the two.
 * @rule There MUST be only one on a page. More of them at the same time do not say more.
 * @rule It MUST NOT be next to a button that someone pressed. Use `loading` on the button.
 * @rule If it takes less than a second, you SHOULD show nothing. If it takes more than a few seconds, it SHOULD have `show-label`.
 * @instead ana-skeleton - You know what is coming, like a list.
 * @never A spinner and `loading` on a button at the same time - One of them is enough.
 * @keyboard none - There is nothing to press, so the keyboard skips it.
 */
export class AnaSpinner extends LitElement {
  static properties = {
    label: {},
    showLabel: { type: Boolean, reflect: true, attribute: 'show-label' },
    size: { reflect: true },
  };

  static styles = css`
    :host {
      --ring: var(--ana-size-icon-md);
      display: inline-block;
      color: var(--ana-color-text-default);
    }
    :host([size='sm']) {
      --ring: var(--ana-size-icon-sm);
    }
    :host([size='lg']) {
      --ring: var(--ana-size-control-md);
    }
    .content {
      display: flex;
      align-items: center;
      gap: var(--ana-space-2);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    :host([size='sm']) .content {
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
    }
    /* A large one has the words below it, for the middle of a page or a card. */
    :host([size='lg']) .content {
      flex-direction: column;
      gap: var(--ana-space-4);
      text-align: center;
      text-wrap: balance;
    }
    .ring {
      flex: none;
      color: var(--ana-color-selected-default);
    }
    .ring::before {
      ${ring}
      ${turn}
    }
    @keyframes spin {
      to {
        transform: rotate(1turn);
      }
    }
    :host(:not([show-label])) .label {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
    @media (prefers-reduced-motion: no-preference) {
      /* If it is ready very fast, you see almost nothing of it. */
      .content {
        transition: opacity var(--ana-motion-duration-spring) var(--ana-motion-easing-out);
        @starting-style {
          opacity: 0;
        }
      }
    }
  `;

  constructor() {
    super();
    /** What is busy, like "Opening your file". A screen reader always says it. Always needed. */
    this.label = '';
    /** Shows the label too. Next to the ring, or below it if the size is `lg`. */
    this.showLabel = false;
    /**
     * How big the ring is. Use `lg` in the middle of an empty page or card.
     * @type {'sm' | 'md' | 'lg'}
     */
    this.size = 'md';
  }

  render() {
    return html`
      <div class="content" role="status">
        <span class="ring"></span>
        <span class="label">${this.label}</span>
      </div>
    `;
  }
}

customElements.define('ana-spinner', AnaSpinner);
