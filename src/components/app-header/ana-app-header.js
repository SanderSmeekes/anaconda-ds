import { glass } from '../gloss-styles.js';
import { LitElement, css, html, nothing } from 'lit';
import '../avatar/ana-avatar.js';
import './ana-nav-icon.js';
import './ana-nav-item.js';

/**
 * The bar at the top of every page. It shows the name of the app, where you are, and who is logged in.
 * It changes with the space it gets, so give it the full width of the page.
 *
 * @element ana-app-header
 * @slot logo - A small logo before the name: an `svg`, or an `img` with `alt=""`. An `svg` with `fill="currentColor"` follows light and dark by itself.
 * @slot links - Two to five `ana-nav-item` elements, for the main parts of the site. On a phone they are on their own row, so nobody has to look for them behind a button.
 * @slot search - An `ana-search`. On a large screen it is in the middle, and on a phone it is only an icon.
 * @slot actions - One or two `ana-nav-icon` elements, like a cart. If nobody is logged in, one button, like "Log in".
 * @slot account - An `ana-menu` with an `ana-avatar`, so someone can go to their settings and log out. It replaces the avatar that you get with the property `account`.
 * @keyboard Tab - Moves to the logo and the name if they are a link, then to the main parts of the site, and then to the search, the icons or the button, and the menu in it. The rest is skipped.
 * @keyboard Enter, on the logo and the name - Opens the link.
 */
export class AnaAppHeader extends LitElement {
  static properties = {
    brand: {},
    href: {},
    context: {},
    account: {},
    photo: {},
    /** @ignore */
    hasLinks: { state: true },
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
      grid-template-columns: 1fr auto auto;
      grid-template-rows: 55px;
      align-items: center;
      column-gap: var(--ana-space-2);
      max-width: 1120px;
      margin-inline: auto;
    }
    /* On a phone, its parts are on their own rows. */
    .start {
      display: contents;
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
    nav {
      grid-row: 3;
      grid-column: 1 / -1;
      /* The first name lines up with the logo. */
      margin-inline: calc(-1 * var(--ana-space-3));
    }
    nav[hidden] {
      display: none;
    }
    nav > div {
      display: flex;
      height: 100%;
    }
    .controls {
      display: flex;
      align-items: center;
      gap: var(--ana-space-1);
      grid-row: 1;
      grid-column: 3;
    }
    /* The avatar in the menu stays in line with the content of the page. */
    ::slotted(ana-menu) {
      margin-inline-end: calc(-1 * var(--ana-space-1));
    }
    .slash {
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
        grid-template-columns: 1fr auto auto;
        grid-template-rows: 63px;
        column-gap: var(--ana-space-3);
      }
      .start {
        display: flex;
        align-items: center;
        gap: var(--ana-space-3);
        height: 100%;
        min-width: 0;
      }
      .context {
        display: flex;
        gap: var(--ana-space-3);
        padding: 0;
      }
      nav {
        height: 100%;
        margin-inline: 0;
      }
      .slash {
        display: inline;
        font-weight: var(--ana-font-weight-regular);
      }
      ::slotted(ana-search) {
        width: 200px;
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
      /* The search is in the exact middle, so the sides are equally wide. */
      .content {
        grid-template-columns: 1fr auto 1fr;
        grid-template-rows: 72px;
        column-gap: var(--ana-space-6);
      }
      .controls {
        justify-self: end;
      }
      ::slotted(ana-search) {
        width: 280px;
      }
      /* It stretches to both sides when someone steps into it. */
      ::slotted(ana-search:focus-within) {
        width: 400px;
      }
      .title {
        font-size: var(--ana-font-size-xl);
        letter-spacing: var(--ana-font-letter-spacing-xl);
        line-height: var(--ana-font-line-height-xl);
      }
      .context,
      .start {
        gap: var(--ana-space-4);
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
    /** Full name of the person who is logged in. You see the avatar, and screen readers say the name. Without a name, there is no avatar. For a menu with settings and a way to log out, use the slot `account`. */
    this.account = '';
    /** Address of the photo of that person. Without a photo, you see the initials. */
    this.photo = '';
    /** @ignore */
    this.hasLinks = false;
  }

  render() {
    const name = html`<slot name="logo"></slot><span class="title">${this.brand}</span>`;
    return html`
      <header>
        <div class="content">
          <div class="start">
          ${this.href ? html`<a class="brand" href=${this.href}>${name}</a>` : html`<span class="brand">${name}</span>`}
          ${this.context
            ? html`<span class="context"><span class="slash" aria-hidden="true">/</span>${this.context}</span>`
            : nothing}
          <nav aria-label="Main" ?hidden=${!this.hasLinks}>
            <div role="list">
              <slot name="links" @slotchange=${({ target }) => (this.hasLinks = target.assignedElements().length > 0)}></slot>
            </div>
          </nav>
          </div>
          <slot name="search"></slot>
          <div class="controls">
            <slot name="actions"></slot>
            <slot name="account">
              ${this.account ? html`<ana-avatar label=${this.account} src=${this.photo} size="sm"></ana-avatar>` : nothing}
            </slot>
          </div>
        </div>
      </header>
    `;
  }
}

customElements.define('ana-app-header', AnaAppHeader);
