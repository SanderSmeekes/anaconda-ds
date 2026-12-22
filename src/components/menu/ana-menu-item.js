import { LitElement, css, html, nothing } from 'lit';
import '../icon/ana-icon.js';

/**
 * One row in an `ana-menu`. With `href` it is a link to a page. Without it, it is a button, so listen to `click`.
 *
 * @element ana-menu-item
 * @rule The `label` MUST say what happens or where it goes, like "Log out" or "Account settings".
 * @rule Something you cannot undo MUST be the last row, with `separate`, and MUST ask first in an `ana-modal`.
 * @rule Rows in one menu SHOULD all have an icon, or none of them.
 * @keyboard Enter - Opens the page or does the action.
 * @keyboard Space - Does the action, if it is not a link.
 */
export class AnaMenuItem extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    href: {},
    icon: {},
    separate: { type: Boolean, reflect: true },
  };

  static styles = css`
    :host {
      display: block;
    }
    :host([separate]:not(:first-child)) {
      margin-block-start: var(--ana-space-2);
      padding-block-start: var(--ana-space-2);
      border-block-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
    }
    :is(a, button) {
      display: flex;
      align-items: center;
      gap: var(--ana-space-2);
      box-sizing: border-box;
      width: 100%;
      min-height: var(--ana-size-control-md);
      padding: var(--ana-space-2);
      border: 0;
      /* The corners run parallel to those of the panel around it. */
      border-radius: max(var(--ana-radius-sm), calc(var(--ana-radius-lg) - var(--ana-space-2)));
      background: transparent;
      color: inherit;
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
      text-align: start;
      text-decoration: none;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    :is(a, button):is(:hover, :focus-visible) {
      background: var(--ana-color-action-secondary-default);
    }
    /* Inside the row, because the rows are close to each other. */
    :is(a, button):focus-visible {
      outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
      outline-offset: calc(-1 * var(--ana-border-width-focus));
    }
    ana-icon {
      color: var(--ana-color-text-muted);
    }
    @media (pointer: coarse) {
      :is(a, button) {
        padding-block: var(--ana-space-3);
      }
    }
  `;

  constructor() {
    super();
    /** What it does, or the name of the page. */
    this.label = '';
    /** Address of the page. Leave it out for an action, like "Log out". */
    this.href = '';
    /** A small icon before the label. The names are on the page of `ana-icon`. */
    this.icon = '';
    /** Puts a line above it, to keep it apart from the other rows. */
    this.separate = false;
    /** @ignore */
    this.internals = this.attachInternals();
    this.internals.role = 'listitem';
  }

  render() {
    const content = html`${this.icon ? html`<ana-icon icon=${this.icon} size="sm"></ana-icon>` : nothing}${this.label}`;
    return this.href ? html`<a href=${this.href}>${content}</a>` : html`<button type="button">${content}</button>`;
  }
}

customElements.define('ana-menu-item', AnaMenuItem);
