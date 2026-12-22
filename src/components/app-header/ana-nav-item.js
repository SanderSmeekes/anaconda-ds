import { LitElement, css, html, nothing } from 'lit';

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
      min-height: calc(var(--ana-size-control-md) + var(--ana-space-2));
      padding-inline: var(--ana-space-3);
      border-radius: var(--ana-radius-md);
      /* Not muted, because a picture can move below the glass of the header. */
      color: var(--ana-color-text-default);
      font-size: var(--ana-font-size-md);
      line-height: var(--ana-font-line-height-md);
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
    /* The word is bold, with a dot below it. A line or a shape makes it look like tabs, and these are pages. */
    :host([here]) a {
      font-weight: var(--ana-font-weight-semibold);
    }
    a::after {
      content: '';
      position: absolute;
      inset-block-end: var(--ana-space-1);
      inset-inline-start: calc(50% - var(--ana-space-1) / 2);
      width: var(--ana-space-1);
      height: var(--ana-space-1);
      border-radius: var(--ana-radius-full);
      opacity: 0;
      background: var(--ana-color-border-strong);
    }
    a:hover::after {
      opacity: 1;
    }
    :host([here]) a::after {
      opacity: 1;
      background: var(--ana-color-selected-default);
    }
    @media (prefers-reduced-motion: no-preference) {
      a::after {
        transition: opacity var(--ana-motion-duration-move) var(--ana-motion-easing-out);
      }
    }
    a:focus-visible {
      outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
      outline-offset: calc(-1 * var(--ana-space-1));
    }
    @media (forced-colors: active) {
      a::after {
        background: LinkText;
      }
      :host([here]) a::after {
        background: Highlight;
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
    return html`<a href=${this.href} aria-current=${this.here ? 'page' : nothing} data-label=${this.label}><span class="text">${this.label}</span></a>`;
  }
}

customElements.define('ana-nav-item', AnaNavItem);
