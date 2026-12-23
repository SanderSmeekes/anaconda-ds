import { tint } from '../gloss-styles.js';
import { LitElement, css, html, nothing } from 'lit';
import { lessMotion, movement } from '../motion.js';

/**
 * Shows who someone is, with a photo or with their initials. Without a `label`, you see a drawing of a person.
 * If the name is written next to it, add aria-hidden="true" so it is not read twice.
 *
 * @element ana-avatar
 * @rule It MUST only be for a person. For a company or a thing, use an `ana-icon` or a picture.
 * @rule Next to the written name it MUST have `aria-hidden="true"`. Without the name next to it, it MUST have a `label`.
 * @rule It MUST NOT be a button by itself. Put it in the slot `button` of an `ana-menu`.
 * @rule Next to one line of text it SHOULD be `sm`, and in a row with two lines `md`. Only on the page of that person it is `lg`.
 * @keyboard none - An avatar is not a control, so the keyboard skips it.
 */
export class AnaAvatar extends LitElement {
  static properties = {
    label: {},
    src: {},
    size: { reflect: true },
    /** @ignore */
    failed: { state: true },
    /** @ignore */
    old: { state: true },
  };

  static styles = css`
    :host {
      display: inline-block;
      vertical-align: middle;
    }
    .avatar {
      position: relative;
      display: grid;
      place-items: center;
      overflow: hidden;
      width: var(--ana-size-control-md);
      height: var(--ana-size-control-md);
      border-radius: var(--ana-radius-full);
      background-color: var(--ana-color-action-secondary-default);
      color: var(--ana-color-action-secondary-text);
      ${tint}
      font: var(--ana-font-weight-semibold) var(--ana-font-size-md) / 1 var(--ana-font-family-body);
      user-select: none;
    }
    :host([size='sm']) .avatar {
      width: var(--ana-size-control-sm);
      height: var(--ana-size-control-sm);
      font-size: var(--ana-font-size-sm);
    }
    :host([size='lg']) .avatar {
      width: var(--ana-size-avatar-lg);
      height: var(--ana-size-avatar-lg);
      font-size: var(--ana-font-size-2xl);
    }
    .initials {
      text-box: trim-both cap alphabetic;
    }
    svg {
      width: 60%;
      fill: currentColor;
    }
    .avatar > :not(.edge) {
      grid-area: 1 / 1;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    /* A thin edge, so a light photo does not melt into the page. */
    .edge {
      position: absolute;
      inset: 0;
      border: var(--ana-border-width-default) solid var(--ana-color-border-default);
      border-radius: inherit;
    }
  `;

  constructor() {
    super();
    /** The full name of the person. The initials come from the first and the last word. Screen readers skip an avatar without a `label`. */
    this.label = '';
    /** Address of the photo. Without a photo, or if it does not load, you see the initials. */
    this.src = '';
    /**
     * Size. `sm` and `md` are as high as a button of that size. `lg` is for the top of a profile page.
     * @type {'sm' | 'md' | 'lg'}
     */
    this.size = 'md';
    /** @ignore */
    this.failed = false;
    /** @ignore */
    this.old = undefined;
  }

  willUpdate(changed) {
    if (!changed.has('src')) return;
    // The old photo stays until the new one is over it.
    if (this.hasUpdated && !lessMotion.matches) this.old = this.failed ? '' : (changed.get('src') ?? '');
    this.failed = false;
  }

  /** A new photo grows out of the middle of the old one, like an eye that opens.
   * @private */
  async handleLoad({ target }) {
    if (this.old === undefined) return;
    await target.animate({ clipPath: ['circle(15%)', 'circle(71%)'] }, { ...movement(this), duration: movement(this, true).duration }).finished.catch(() => {});
    this.old = undefined;
  }

  /** @private */
  get initials() {
    const words = this.label.trim().split(/\s+/);
    const picked = words.length > 1 ? [words[0], words.at(-1)] : words;
    return picked.map((word) => [...word][0] ?? '').join('').toUpperCase();
  }

  render() {
    const photo = this.src && !this.failed;
    const named = this.label.trim() !== '';
    return html`
      <div
        class="avatar"
        role=${named ? 'img' : nothing}
        aria-label=${named ? this.label : nothing}
        aria-hidden=${named ? nothing : 'true'}
      >
        ${photo && this.old ? html`<img src=${this.old} alt="" />` : nothing}
        ${photo && this.old === '' && named ? html`<span class="initials">${this.initials}</span>` : nothing}
        ${photo
          ? html`<img src=${this.src} alt="" @load=${this.handleLoad} @error=${() => (this.failed = true)} /><span class="edge"></span>`
          : named
            ? html`<span class="initials">${this.initials}</span>`
            : html`<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 20a8 6 0 0 1 16 0z" /></svg>`}
      </div>
    `;
  }
}

customElements.define('ana-avatar', AnaAvatar);
