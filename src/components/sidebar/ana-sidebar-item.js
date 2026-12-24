import { LitElement, css, html, nothing } from 'lit';
import '../icon/ana-icon.js';

/**
 * A link to one page, in an `ana-sidebar` or an `ana-sidebar-group`.
 *
 * @element ana-sidebar-item
 * @rule The `label` MUST be the name of the page, and SHOULD fit on one line.
 * @rule The page that someone is on MUST have `here`. Only one item MUST have it.
 * @rule Items in one sidebar SHOULD all have an icon, or none of them.
 * @rule `end` MUST be something short that helps to choose, like a year or a number. It MUST NOT be there to get attention.
 * @keyboard Enter - Opens the page.
 */
export class AnaSidebarItem extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    href: {},
    icon: {},
    here: { type: Boolean, reflect: true },
    end: {},
  };

  static styles = css`
    :host {
      display: block;
    }
    a {
      position: relative;
      display: flex;
      align-items: center;
      gap: var(--ana-space-2);
      box-sizing: border-box;
      min-height: var(--ana-size-control-md);
      padding: var(--ana-space-2) var(--ana-space-3);
      border-radius: var(--ana-radius-tall);
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
      text-decoration: none;
      -webkit-tap-highlight-color: transparent;
    }
    a:hover,
    :host([here]) a {
      background: var(--ana-color-action-secondary-default);
    }
    /* Bold with a dot, the same as in the header. */
    :host([here]) .text {
      font-weight: var(--ana-font-weight-semibold);
    }
    :host([here]) a::before {
      content: '';
      position: absolute;
      inset-block-start: calc(50% - var(--ana-space-1) / 2);
      inset-inline-start: var(--ana-space-1);
      width: var(--ana-space-1);
      height: var(--ana-space-1);
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-selected-default);
    }
    /* Inside the row, because the list scrolls and would cut it off. */
    a:focus-visible {
      outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
      outline-offset: calc(-1 * var(--ana-border-width-focus));
    }
    ana-icon {
      flex: none;
      color: var(--ana-color-text-muted);
    }
    :host([here]) ana-icon {
      color: inherit;
    }
    .text {
      flex: 1;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .end {
      flex: none;
      color: var(--ana-color-text-muted);
      font-variant-numeric: tabular-nums;
    }
    @media (pointer: coarse) {
      a {
        padding-block: var(--ana-space-3);
      }
    }
    /* The colour behind it is gone there, so the dot becomes a line that is easier to see. */
    @media (forced-colors: active) {
      :host([here]) a::before {
        inset-block: var(--ana-space-2);
        height: auto;
        background: Highlight;
      }
    }
  `;

  constructor() {
    super();
    /** Name of the page. */
    this.label = '';
    /** Address of the page. */
    this.href = '';
    /** A small icon before the label. The names are on the page of `ana-icon`. */
    this.icon = '';
    /** Whether this is the page that someone is on. */
    this.here = false;
    /** A short text at the end of the row, like a year. */
    this.end = '';
    /** @ignore */
    this.internals = this.attachInternals();
    this.internals.role = 'listitem';
  }

  render() {
    return html`
      <a href=${this.href} aria-current=${this.here ? 'page' : nothing}>
        ${this.icon ? html`<ana-icon icon=${this.icon} size="sm"></ana-icon>` : nothing}
        <span class="text">${this.label}</span>
        ${this.end ? html`<span class="end">${this.end}</span>` : nothing}
      </a>
    `;
  }
}

customElements.define('ana-sidebar-item', AnaSidebarItem);
