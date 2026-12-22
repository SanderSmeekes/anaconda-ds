import { LitElement, css, html, nothing } from 'lit';
import { focusRing } from '../focus-styles.js';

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
      display: flex;
      align-items: center;
      min-height: var(--ana-size-control-sm);
      padding-inline: var(--ana-space-3);
      border-radius: var(--ana-radius-full);
      /* Not muted, because a picture can move below the glass of the header. */
      color: var(--ana-color-text-default);
      text-decoration: none;
      -webkit-tap-highlight-color: transparent;
    }
    a:hover {
      background: color-mix(in srgb, var(--ana-color-action-secondary-default) 60%, transparent);
    }
    :host([here]) a {
      background: var(--ana-color-action-secondary-default);
    }
    a:focus-visible {
      ${focusRing}
      box-shadow: var(--halo, none);
    }
    @media (pointer: coarse) {
      a {
        min-height: var(--ana-size-control-md);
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
    return html`<a href=${this.href} aria-current=${this.here ? 'page' : nothing}>${this.label}</a>`;
  }
}

customElements.define('ana-nav-item', AnaNavItem);
