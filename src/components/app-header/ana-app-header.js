import { glass } from '../gloss-styles.js';
import { LitElement, css, html, nothing } from 'lit';
import '../avatar/ana-avatar.js';

/**
 * The bar at the top of every page. It shows the name of the app, where you are, and who is logged in.
 * It changes with the space it gets, so give it the full width of the page.
 *
 * @element ana-app-header
 * @slot logo - A small logo before the name: an `svg`, or an `img` with `alt=""`. An `svg` with `fill="currentColor"` follows light and dark by itself.
 * @slot search - An `ana-search`. On a phone it is only an icon.
 * @slot actions - One button, like "Log in". Keep the label short, because it stays visible on a phone.
 * @keyboard Tab - Moves to the logo and the name if they are a link, and then to the search and the button in it. The rest is skipped.
 * @keyboard Enter, on the logo and the name - Opens the link.
 */
export class AnaAppHeader extends LitElement {
  static properties = {
    brand: {},
    href: {},
    context: {},
    account: {},
    photo: {},
  };

  static styles = css`
    :host {
      display: block;
      container-type: inline-size;
    }
    header {
      padding-inline: var(--ana-space-4);
      border-block-end: var(--ana-border-width-default) solid var(--ana-color-border-default);
      ${glass}
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-semibold) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
    .content {
      display: grid;
      grid-template-columns: 1fr auto;
      grid-template-rows: 55px;
      align-items: center;
      column-gap: var(--ana-space-2);
      max-width: 1120px;
      margin-inline: auto;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: var(--ana-space-2);
      justify-self: start;
      min-width: 0;
      max-width: 100%;
      border-radius: var(--ana-radius-sm);
      color: inherit;
      text-decoration: none;
    }
    .brand:focus-visible {
      outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
      outline-offset: 4px;
    }
    ::slotted([slot='logo']) {
      display: block;
      flex: none;
      width: auto;
      height: var(--ana-size-icon-md);
    }
    .title {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: var(--ana-font-size-lg);
      letter-spacing: var(--ana-font-letter-spacing-lg);
      line-height: var(--ana-font-line-height-lg);
    }
    .context {
      grid-row: 2;
      grid-column: 1 / -1;
      padding-block-end: var(--ana-space-3);
      color: var(--ana-color-text-muted);
    }
    .controls,
    .account {
      display: flex;
      align-items: center;
      gap: var(--ana-space-2);
    }
    .controls {
      grid-row: 1;
      grid-column: 2;
    }
    .slash,
    .name {
      display: none;
    }
    /* Only room for the icon. */
    ::slotted(ana-search) {
      width: var(--ana-size-control-md);
    }

    @container (min-width: 600px) {
      header {
        padding-inline: var(--ana-space-6);
      }
      .content {
        display: flex;
        gap: var(--ana-space-3);
        min-height: 63px;
      }
      .context {
        display: flex;
        gap: var(--ana-space-3);
        padding: 0;
      }
      .slash {
        display: inline;
        font-weight: var(--ana-font-weight-regular);
      }
      .controls {
        gap: var(--ana-space-3);
        margin-inline-start: auto;
      }
      ::slotted(ana-search) {
        width: 200px;
      }
      /* It stretches when someone steps into it. */
      ::slotted(ana-search:focus-within) {
        width: 280px;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      ::slotted(ana-search) {
        transition: width var(--ana-motion-duration-spring) var(--ana-motion-easing-spring);
      }
    }

    @container (min-width: 1120px) {
      header {
        padding-inline: var(--ana-space-8);
      }
      .content {
        gap: var(--ana-space-4);
        min-height: 72px;
      }
      .title {
        font-size: var(--ana-font-size-xl);
        letter-spacing: var(--ana-font-letter-spacing-xl);
        line-height: var(--ana-font-line-height-xl);
      }
      .context,
      .controls {
        gap: var(--ana-space-4);
      }
      .account {
        gap: var(--ana-space-3);
      }
      .name {
        display: inline;
      }
    }
  `;

  constructor() {
    super();
    /** Name of the app. */
    this.brand = '';
    /** Where the logo and the name go, like the start page. Without it, they are only text. */
    this.href = '';
    /** Where you are, like "Settings". Leave it empty to hide it. */
    this.context = '';
    /** Full name of the person who is logged in. Without a name, there is no avatar. */
    this.account = '';
    /** Address of the photo of that person. Without a photo, you see the initials. */
    this.photo = '';
  }

  render() {
    const name = html`<slot name="logo"></slot><span class="title">${this.brand}</span>`;
    return html`
      <header>
        <div class="content">
          ${this.href ? html`<a class="brand" href=${this.href}>${name}</a>` : html`<span class="brand">${name}</span>`}
          ${this.context
            ? html`<span class="context"><span class="slash" aria-hidden="true">/</span>${this.context}</span>`
            : nothing}
          <div class="controls">
            <slot name="search"></slot>
            <slot name="actions"></slot>
            ${this.account
              ? html`<div class="account">
                  <span class="name" aria-hidden="true">${this.account}</span>
                  <ana-avatar label=${this.account} src=${this.photo} size="sm"></ana-avatar>
                </div>`
              : nothing}
          </div>
        </div>
      </header>
    `;
  }
}

customElements.define('ana-app-header', AnaAppHeader);
