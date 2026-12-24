import { LitElement, css, html, nothing } from 'lit';
import { well } from '../gloss-styles.js';
import '../button/ana-button.js';
import '../spinner/ana-spinner.js';
import { Language } from '../words.js';

/**
 * Something from another site, like a map, a video or a post. It only loads after someone presses the button, so the other site does not see everyone who reads the page.
 *
 * @element ana-embed
 * @fires toggle - When someone presses the button, and it starts to load. Read `open`.
 * @rule It MUST have `site`, so people know who can see them.
 * @rule It MUST NOT be `open` from the start, unless someone chose that before.
 * @rule The text next to it SHOULD also be clear without it. Not everyone presses the button.
 * @keyboard Tab - Moves to the button. When it is open, Tab goes into the other site, and that site has its own keys.
 * @keyboard Enter or Space - Loads it, and the focus goes into it.
 */
export class AnaEmbed extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    site: {},
    src: {},
    action: {},
    open: { type: Boolean, reflect: true },
    /** @ignore */
    ready: { state: true },
  };

  static styles = css`
    :host {
      display: block;
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    /* At least 16:9, and higher if the text needs it. So nothing jumps when it loads. */
    .frame {
      position: relative;
      display: grid;
      place-items: center;
      overflow: hidden;
      box-sizing: border-box;
      width: 100%;
      min-height: 240px;
      aspect-ratio: 16 / 9;
      border: var(--ana-border-width-default) solid var(--ana-color-border-default);
      border-radius: var(--ana-radius-lg);
      --fill: var(--ana-color-feedback-neutral-background);
      ${well}
    }
    .ask {
      display: grid;
      justify-items: center;
      gap: var(--ana-space-2);
      max-width: 400px;
      padding: var(--ana-space-6);
      text-align: center;
      text-wrap: balance;
    }
    p {
      margin: 0;
    }
    .name {
      font-weight: var(--ana-font-weight-semibold);
    }
    .why {
      color: var(--ana-color-feedback-neutral-text);
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
    }
    ana-button {
      margin-block-start: var(--ana-space-2);
    }
    iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
    }
    iframe:not(.ready) {
      opacity: 0;
    }
    @media (prefers-reduced-motion: no-preference) {
      iframe {
        transition: opacity var(--ana-motion-duration-spring) var(--ana-motion-easing-out);
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** What it is, like "Map of the harbour". A screen reader also says it for the part that loads. Always needed. */
    this.label = '';
    /** The name of the other site, like "OpenStreetMap". Always needed. */
    this.site = '';
    /** Address of the part of the other site. */
    this.src = '';
    /** The text on the button. Without it, the button says "Show it" in the language of the page. */
    this.action = '';
    /** Whether it is there. The other site only loads if this is on. */
    this.open = false;
    /** @ignore */
    this.ready = false;
  }

  /** @private */
  async show() {
    this.open = true;
    this.dispatchEvent(new Event('toggle'));
    await this.updateComplete;
    // The button is gone, so the focus goes to what comes instead.
    this.renderRoot.querySelector('iframe').focus();
  }

  willUpdate(changed) {
    if (changed.has('src') || (changed.has('open') && !this.open)) this.ready = false;
  }

  render() {
    return html`
      <div class="frame">
        ${this.open
          ? html`
              ${this.ready ? nothing : html`<ana-spinner label=${this.language.words.loading(this.label)} size="lg"></ana-spinner>`}
              <iframe
                class=${this.ready ? 'ready' : ''}
                src=${this.src}
                title=${this.label}
                referrerpolicy="strict-origin-when-cross-origin"
                allow="fullscreen; picture-in-picture; encrypted-media"
                @load=${() => (this.ready = true)}
              ></iframe>
            `
          : html`
              <div class="ask">
                <p class="name">${this.label}</p>
                <p class="why">${this.language.words.fromSite(this.site)}</p>
                <ana-button variant="secondary" @click=${this.show}>${this.action || this.language.words.show}</ana-button>
              </div>
            `}
      </div>
    `;
  }
}

customElements.define('ana-embed', AnaEmbed);
