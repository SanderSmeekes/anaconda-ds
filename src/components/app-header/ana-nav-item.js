import { LitElement, css, html, nothing } from 'lit';
import { glow } from '../gloss-styles.js';

/**
 * A link to one of the main parts of the site, in the slot `links` of `ana-app-header`.
 *
 * @element ana-nav-item
 * @rule The `label` MUST be one word, or two short ones.
 * @rule One item MUST have `here` if the page is in that part. A page that is in none of them, like the settings, has no item with `here`.
 * @keyboard Enter - Opens the page.
 */
export class AnaNavItem extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    href: {},
    here: { type: Boolean, reflect: true },
  };

  static styles = css`
    :host {
      display: block;
      flex: none;
    }
    a {
      position: relative;
      display: grid;
      place-content: center;
      place-items: center;
      box-sizing: border-box;
      height: 100%;
      min-height: calc(var(--ana-size-control-md) + var(--ana-space-2));
      padding-inline: var(--ana-space-3);
      /* Not muted, because a picture can move below the glass of the header. */
      color: var(--ana-color-text-default);
      font-weight: var(--ana-font-weight-regular);
      text-decoration: none;
      -webkit-tap-highlight-color: transparent;
    }
    /* Keeps the width of the bold text, so the other items do not move. */
    a::before {
      content: attr(data-label);
      height: 0;
      overflow: hidden;
      visibility: hidden;
      font-weight: var(--ana-font-weight-semibold);
    }
    :host([here]) a {
      font-weight: var(--ana-font-weight-semibold);
    }
    /* The same line as below an open tab. It lies on the edge of the header. */
    a::after {
      content: '';
      position: absolute;
      inset: auto var(--ana-space-3) calc(-1 * var(--ana-border-width-default));
      height: calc(2 * var(--ana-border-width-default));
      opacity: 0;
      background: var(--ana-color-border-strong);
    }
    a:hover::after {
      opacity: 1;
    }
    :host([here]) a::after {
      --fill: var(--ana-color-selected-default);
      opacity: 1;
      background: var(--fill);
      box-shadow: ${glow};
    }
    a:focus-visible {
      outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
      outline-offset: calc(-1 * var(--ana-space-2));
      border-radius: var(--ana-radius-md);
    }
    @media (prefers-reduced-motion: no-preference) {
      a::after {
        transition: opacity var(--ana-motion-duration-move) var(--ana-motion-easing-out);
      }
    }
  `;

  constructor() {
    super();
    /** Name of the part, like "Projects". */
    this.label = '';
    /** Address of the page. */
    this.href = '';
    /** Whether the page is in this part of the site. */
    this.here = false;
    /** @ignore */
    this.internals = this.attachInternals();
    this.internals.role = 'listitem';
  }

  render() {
    return html`<a href=${this.href} aria-current=${this.here ? 'page' : nothing} data-label=${this.label}>${this.label}</a>`;
  }
}

customElements.define('ana-nav-item', AnaNavItem);
