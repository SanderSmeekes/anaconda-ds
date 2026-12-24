import { LitElement, css, html, nothing } from 'lit';
import '../button/ana-button.js';
import '../drawer/ana-drawer.js';
import { focusRing } from '../focus-styles.js';
import { glass } from '../gloss-styles.js';
import { Language } from '../words.js';

// From this width it is a column next to the page. The same number is in the styles below, because CSS cannot read it from here.
const large = matchMedia('(min-width: 960px)');

/**
 * The parts of a site below each other, next to the page. It stays in place while the page scrolls, and scrolls by itself if it is long.
 * On a small screen it is a bar at the top, with the name and a button that opens the same links in a drawer.
 *
 * @element ana-sidebar
 * @slot - The links: `ana-sidebar-item` elements, and `ana-sidebar-group` elements with more of them.
 * @slot logo - A small logo before the name: an `svg`, or an `img` with `alt=""`. An `svg` with `fill="currentColor"` follows light and dark by itself.
 * @slot end - One small thing below the links, like an icon button for light and dark or a link to write to you. It stays in view while the links scroll.
 * @rule There MUST be only one on a page. It MUST be the first thing on it, straight before `main`.
 * @rule It MUST NOT be on a page with an `ana-app-header`, because both show the name and the parts of the site.
 * @rule Links without a group SHOULD come before the groups.
 * @rule It MUST only have links to pages. A filter or a button that does something belongs on the page.
 * @rule In one task with steps, like paying, a page SHOULD have an `ana-app-header` without `links`, so nobody leaves by accident.
 * @instead ana-app-header - The site has two to five parts, and they fit next to each other.
 * @keyboard Tab - Moves to the name if it is a link, then to each link, and then to what is in `end`. On a small screen it moves to the name and then to the button of the menu.
 * @keyboard Enter - Opens the link, or the menu on a small screen. A link in the menu also closes it.
 * @keyboard Space - Opens the menu on a small screen.
 * @keyboard Escape - Closes the menu on a small screen. The focus goes back to its button.
 */
export class AnaSidebar extends LitElement {
  static properties = {
    brand: {},
    href: {},
    help: {},
    /** @ignore */
    hasEnd: { state: true },
  };

  static styles = css`
    :host {
      display: block;
      position: sticky;
      inset-block-start: 0;
      z-index: 2;
      box-sizing: border-box;
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--ana-space-3);
      box-sizing: border-box;
      min-height: 56px;
      padding: var(--ana-space-1) var(--ana-space-4);
      border: 0 solid var(--ana-color-border-default);
      border-block-end-width: var(--ana-border-width-default);
      ${glass}
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
    .about {
      display: grid;
      justify-items: start;
      min-width: 0;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: var(--ana-space-2);
      max-width: 100%;
      border-radius: var(--ana-radius-sm);
      color: inherit;
      font-weight: var(--ana-font-weight-semibold);
      font-size: var(--ana-font-size-lg);
      line-height: var(--ana-font-line-height-lg);
      letter-spacing: var(--ana-font-letter-spacing-lg);
      text-decoration: none;
    }
    .brand:focus-visible {
      ${focusRing}
      box-shadow: var(--halo, none);
    }
    ::slotted([slot='logo']) {
      display: block;
      flex: none;
      width: auto;
      height: var(--ana-size-icon-md);
    }
    /* In the bar there is one line for each. */
    :is(.name, .help) {
      overflow: hidden;
      max-width: 100%;
      min-width: 0;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .help {
      color: var(--ana-color-text-muted);
    }
    /* The cross in the drawer is in the same place, on the line of the text. */
    header > ana-button {
      flex: none;
      margin-inline-end: calc(-1 * var(--ana-space-2));
    }
    .links {
      display: grid;
      gap: var(--ana-space-1);
    }
    /* The words line up with the title of the drawer, and the shape behind them sticks out. */
    ana-drawer .links {
      margin-inline: calc(-1 * var(--ana-space-3));
    }
    .end {
      padding-block-start: var(--ana-space-4);
      border-block-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
    }
    /* A ghost button has no edge, so its icon lines up with the words above it. */
    ::slotted(:is(ana-button[variant='ghost'], ana-tooltip)) {
      margin-inline-start: calc(-1 * var(--ana-space-2));
    }
    .end[hidden] {
      display: none;
    }

    @media (min-width: 600px) {
      header {
        padding-inline: var(--ana-space-6);
      }
    }

    @media (min-width: 960px) {
      :host {
        align-self: start;
        width: 256px;
        height: 100vh;
        height: 100dvh;
      }
      header {
        flex-direction: column;
        align-items: stretch;
        justify-content: start;
        gap: 0;
        height: 100%;
        padding: 0;
        border-block-end-width: 0;
        border-inline-end-width: var(--ana-border-width-default);
      }
      .about {
        flex: none;
        gap: var(--ana-space-1);
        padding: var(--ana-space-6) var(--ana-space-6) var(--ana-space-4);
      }
      :is(.name, .help) {
        overflow-wrap: anywhere;
        white-space: normal;
      }
      nav {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: var(--ana-space-2) var(--ana-space-3) var(--ana-space-6);
      }
      .end {
        flex: none;
        padding: var(--ana-space-4) var(--ana-space-6);
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** Name of the site, or of the person it is about. */
    this.brand = '';
    /** Where the logo and the name go, like the start page. Without it, they are only text. */
    this.href = '';
    /** A short line below the name, like what someone does. */
    this.help = '';
    /** @ignore */
    this.hasEnd = false;
  }

  /** @ignore */
  resize = () => this.requestUpdate();

  connectedCallback() {
    super.connectedCallback();
    large.addEventListener('change', this.resize);
    // The screen can change while it is not on the page.
    this.requestUpdate();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    large.removeEventListener('change', this.resize);
  }

  /** @ignore */
  get drawer() {
    return this.renderRoot.querySelector('ana-drawer');
  }

  /** @ignore Also waits until the menu is closed. While it is open, the page behind it cannot get the focus. */
  async getUpdateComplete() {
    const done = await super.getUpdateComplete();
    await this.drawer?.updateComplete;
    return done;
  }

  /** @ignore */
  openMenu = () => {
    this.drawer.open = true;
  };

  /** @ignore On a site that never loads a new page, the menu would stay open over the page that someone chose. */
  handleLink = (event) => {
    const newTab = event.metaKey || event.ctrlKey || event.shiftKey;
    if (!newTab && event.composedPath().some(({ localName }) => localName === 'a')) this.drawer.open = false;
  };

  render() {
    const { words } = this.language;
    const name = html`<slot name="logo"></slot><span class="name">${this.brand}</span>`;
    const about = html`
      <div class="about">
        ${this.href ? html`<a class="brand" href=${this.href}>${name}</a>` : html`<span class="brand">${name}</span>`}
        ${this.help ? html`<span class="help">${this.help}</span>` : nothing}
      </div>
    `;
    const links = html`<nav aria-label=${words.main}><div class="links" role="list"><slot></slot></div></nav>`;
    const end = html`
      <div class="end" ?hidden=${!this.hasEnd}>
        <slot name="end" @slotchange=${({ target }) => (this.hasEnd = target.assignedElements().length > 0)}></slot>
      </div>
    `;
    if (large.matches) return html`<header>${about}${links}${end}</header>`;
    return html`
      <header>
        ${about}
        <ana-button variant="ghost" icon="menu" icon-only @click=${this.openMenu}>${words.menu}</ana-button>
      </header>
      <ana-drawer heading=${words.menu} placement="start" @click=${this.handleLink}>${links}${end}</ana-drawer>
    `;
  }
}

customElements.define('ana-sidebar', AnaSidebar);
