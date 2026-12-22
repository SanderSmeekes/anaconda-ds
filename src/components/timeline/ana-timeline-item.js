import { LitElement, css, html } from 'lit';
import { focusRing } from '../focus-styles.js';

/**
 * One moment in an `ana-timeline`: when it was, and what happened.
 *
 * @element ana-timeline-item
 * @slot - Optional. A short text or an image below the heading.
 * @rule The `heading` MUST say what happened, so people do not have to open it to understand it.
 * @rule With `href`, all of the item is one link. Then the text in it MUST NOT have another link or a button.
 * @keyboard Tab - Moves to the item if it has `href`. Without it, the keyboard skips it.
 * @keyboard Enter - Opens the link.
 */
export class AnaTimelineItem extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    time: {},
    heading: {},
    href: {},
  };

  static styles = css`
    :host {
      --dot: var(--ana-space-2);
      --line: calc(2 * var(--ana-border-width-default));
      position: relative;
      display: block;
      padding-block-end: var(--ana-space-6);
      padding-inline-start: calc(var(--dot) + var(--ana-space-4));
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    :host(:last-child) {
      padding-block-end: 0;
    }
    /* The dot is next to the time. The line goes from there to the dot of the next item. */
    .dot,
    .line {
      position: absolute;
      inset-inline-start: 0;
      top: calc((var(--ana-font-line-height-sm) - var(--dot)) / 2);
    }
    .dot {
      width: var(--dot);
      height: var(--dot);
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-border-strong);
    }
    .line {
      inset-inline-start: calc((var(--dot) - var(--line)) / 2);
      width: var(--line);
      height: 100%;
      background: var(--ana-color-border-default);
    }
    :host(:last-child) .line {
      display: none;
    }
    p {
      margin: 0;
    }
    .time {
      color: var(--ana-color-text-muted);
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
      font-variant-numeric: tabular-nums;
    }
    .heading {
      font-weight: var(--ana-font-weight-semibold);
      text-wrap: balance;
    }
    ::slotted(*) {
      margin-block: var(--ana-space-1) 0;
    }
    /* No line below it at first. The place in the list already shows what it is, and a list full of lines is hard to read. */
    a {
      color: inherit;
      text-decoration: underline;
      text-decoration-color: transparent;
      text-decoration-thickness: 1px;
      text-underline-offset: 0.25em;
      -webkit-tap-highlight-color: transparent;
    }
    a:hover {
      text-decoration-color: currentColor;
    }
    /* You can press all of the item. */
    a::after {
      content: '';
      position: absolute;
      inset: 0;
      /* The ring stays away from the dot. */
      inset-inline-start: calc(var(--dot) + var(--ana-space-2));
      border-radius: var(--ana-radius-sm);
    }
    :host(:not(:last-child)) a::after {
      inset-block-end: var(--ana-space-6);
    }
    a:focus-visible {
      outline: none;
    }
    a:focus-visible::after {
      ${focusRing}
      box-shadow: var(--halo, none);
    }
    .item:has(a:hover) .dot {
      background: var(--ana-color-selected-default);
    }
    @media (prefers-reduced-motion: no-preference) {
      a,
      .dot {
        transition-property: text-decoration-color, background-color;
        transition-duration: var(--ana-motion-duration-move);
        transition-timing-function: var(--ana-motion-easing-out);
      }
    }
  `;

  constructor() {
    super();
    /** When it was, like "10:42", "Yesterday" or "2019". */
    this.time = '';
    /** What happened, in one line. */
    this.heading = '';
    /** Address of the page with more. Leave it out if there is no more to read. */
    this.href = '';
    /** @ignore */
    this.internals = this.attachInternals();
    this.internals.role = 'listitem';
  }

  render() {
    return html`
      <div class="item">
        <span class="line"></span>
        <span class="dot"></span>
        <p class="time">${this.time}</p>
        <p class="heading">${this.href ? html`<a href=${this.href}>${this.heading}</a>` : this.heading}</p>
        <slot></slot>
      </div>
    `;
  }
}

customElements.define('ana-timeline-item', AnaTimelineItem);
