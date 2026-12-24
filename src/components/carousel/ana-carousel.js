import { LitElement, css, html, nothing } from 'lit';
import '../button/ana-button.js';
import { focusRing } from '../focus-styles.js';
import { Language } from '../words.js';

const PITCH = 16; // From the middle of a dot to the middle of the next one.
const DOT = 8;

/**
 * A row of pictures or cards that is wider than the page, for things that belong together and where it is fine to miss one.
 * You swipe or press a button, and it stops at each one. A part of the next one is always in view, and it fades out.
 * With `variant="gallery"` there is one large picture, with the small ones below it.
 *
 * @element ana-carousel
 * @slot - The slides, like an `ana-media`, an `ana-card` or a picture. A page can give them another width.
 * @slot small-1 - Only for `gallery`: the small version of the first picture. The second one goes in `small-2`, and so on. Without `alt`.
 * @rule It MUST NOT move by itself.
 * @rule It MUST NOT hold something that everyone needs to see, because many people never go past the first one. Use a grid for that.
 * @rule People MUST see a part of the next one, because that says there is more. One at a time is only for `gallery`.
 * @rule It SHOULD have 3 to 8 slides. A `gallery` SHOULD have 2 to 6, so the small pictures fit on one line.
 * @rule `gallery` MUST only be for pictures of the same thing, like a product.
 * @rule The `label` MUST say what the row is, like "The week in four drawings".
 * @never `variant="gallery"` with cards - It is only for pictures of the same thing.
 * @keyboard Tab - Moves to the controls in the slides, and then to the buttons for the previous and the next one.
 * @keyboard Enter or Space - On a button, goes to the previous or the next one. On a small picture, makes that one large.
 */
export class AnaCarousel extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    variant: { reflect: true },
    /** @ignore */
    now: { state: true },
    /** @ignore */
    stops: { state: true },
  };

  static styles = css`
    :host {
      --to: to right;
      display: block;
      color: var(--ana-color-text-muted);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
    :host(:dir(rtl)) {
      --to: to left;
    }
    section {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--ana-space-3);
    }
    .row {
      display: flex;
      gap: var(--ana-space-4);
      overflow-x: auto;
      overscroll-behavior-x: contain;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
    }
    /* The one that is cut off fades out, so it says "there is more" and not "something is broken". */
    :host([variant='row']) .row {
      --before: 0px;
      --after: 0px;
      --edge: var(--ana-size-avatar-lg);
      mask-image: linear-gradient(var(--to), transparent, black var(--before), black calc(100% - var(--after)), transparent);
    }
    :host([variant='row']) .row[data-before] {
      --before: var(--edge);
    }
    :host([variant='row']) .row[data-after] {
      --after: var(--edge);
    }
    ::slotted(:not([slot])) {
      box-sizing: border-box;
      flex: none;
      width: calc(100% - var(--ana-size-avatar-lg));
      scroll-snap-align: start;
    }
    :host([variant='gallery']) ::slotted(:not([slot])) {
      width: 100%;
    }
    .small {
      display: flex;
      gap: var(--ana-space-3);
    }
    .small button {
      position: relative;
      flex: 0 1 80px;
      min-width: 0;
      padding: 0;
      border: 0;
      border-radius: var(--ana-radius-md);
      background: transparent;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .small button::after {
      content: '';
      position: absolute;
      inset: 0;
      border: var(--ana-border-width-default) solid var(--ana-color-border-default);
      border-radius: inherit;
      pointer-events: none;
    }
    .small button:not([aria-current='true']):hover::after {
      border-color: var(--ana-color-border-strong);
    }
    .small [aria-current='true']::after {
      border: var(--ana-border-width-focus) solid var(--ana-color-selected-default);
    }
    .small button:focus-visible {
      ${focusRing}
    }
    .small ::slotted(*) {
      box-sizing: border-box;
      width: 100%;
      border-radius: var(--ana-radius-md);
      overflow: hidden;
    }
    .bar {
      display: flex;
      align-items: center;
      gap: var(--ana-space-2);
    }
    /* On a phone you swipe, and the dots say where you are. */
    :host([variant='gallery']) .bar {
      display: none;
    }
    @media (max-width: 599px) {
      .small {
        display: none;
      }
      :host([variant='gallery']) .bar {
        display: flex;
      }
    }
    .dots {
      position: relative;
      display: flex;
      gap: var(--ana-space-2);
      margin-inline-end: auto;
    }
    .dots span {
      width: var(--ana-space-2);
      height: var(--ana-space-2);
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-border-strong);
      opacity: 0.45;
    }
    /* It stretches to the next dot and pulls its tail along, like a worm. It follows your finger, so it needs no time of its own. */
    .dots .worm {
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      background: var(--ana-color-selected-default);
      opacity: 1;
    }
    .count {
      margin-inline-end: var(--ana-space-2);
      font-variant-numeric: tabular-nums;
    }
    @media (prefers-reduced-motion: no-preference) {
      .row {
        scroll-behavior: smooth;
      }
    }
    /* High contrast: the browser takes our colours away, so what is on gets a colour of the system. */
    @media (forced-colors: active) {
      .dots span {
        background: CanvasText;
      }
      .dots .worm {
        background: Highlight;
      }
      .small [aria-current='true']::after {
        border-color: Highlight;
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** What the row is, like "The week in four drawings". Only screen readers say it. Always needed. */
    this.label = '';
    /**
     * `row` shows a part of the next one. `gallery` shows one at a time, with small pictures below it on a large screen.
     * @type {'row' | 'gallery'}
     */
    this.variant = 'row';
    /** @ignore */
    this.now = 0;
    /** @ignore */
    this.stops = [0];
  }

  connectedCallback() {
    super.connectedCallback();
    this.resize = new ResizeObserver(() => this.measure());
    if (this.hasUpdated) this.watch();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.resize.disconnect();
  }

  firstUpdated() {
    this.watch();
  }

  /** @private */
  watch() {
    this.resize.disconnect();
    this.resize.observe(this.row);
    for (const slide of this.slides) this.resize.observe(slide);
  }

  /** @private */
  get row() {
    return this.renderRoot.querySelector('.row');
  }

  /** @private */
  get slides() {
    return [...this.children].filter(({ slot }) => !slot);
  }

  /** Where the row can stop. The last slides can share one place, if they fit next to each other.
   * @private */
  measure() {
    const { row } = this;
    const most = Math.max(0, row.scrollWidth - row.clientWidth);
    const { slides } = this;
    const [first] = slides;
    if (!first) return;
    const places = slides.map((slide) => Math.min(Math.abs(slide.offsetLeft - first.offsetLeft), most));
    this.stops = places.filter((place, index) => !index || place - places[index - 1] > 1);
    this.follow();
  }

  /** @private */
  follow() {
    const { stops } = this;
    const place = Math.abs(this.row.scrollLeft);
    const last = stops.length - 1;
    // Only at the end there is a cut-off one at the start. At every other stop, a whole one is there.
    this.row.toggleAttribute('data-before', last > 0 && place > stops[last] - 1);
    this.row.toggleAttribute('data-after', place < stops[last] - 1);
    const from = Math.min(Math.max(stops.findLastIndex((stop) => stop <= place + 0.5), 0), Math.max(0, last - 1));
    const part = last ? Math.min(1, Math.max(0, (place - stops[from]) / (stops[from + 1] - stops[from]))) : 0;
    this.now = part > 0.5 ? from + 1 : from;
    // First the head goes to the next dot, and then the tail.
    const head = from + Math.min(1, part * 2);
    const tail = from + Math.max(0, part * 2 - 1);
    const worm = this.renderRoot.querySelector('.worm');
    if (!worm) return this.updateComplete.then(() => this.renderRoot.querySelector('.worm') && this.follow());
    worm.style.insetInlineStart = `${tail * PITCH}px`;
    worm.style.width = `${(head - tail) * PITCH + DOT}px`;
  }

  /** Makes one picture large. In a gallery it does not slide past the others, because you chose this one.
   * @private */
  show(index) {
    const sign = getComputedStyle(this).direction === 'rtl' ? -1 : 1;
    this.row.scrollTo({ left: sign * this.stops[index], behavior: 'instant' });
  }

  /** @private */
  async go(by) {
    const next = Math.min(this.stops.length - 1, Math.max(0, (this.goal ?? this.now) + by));
    // Someone can press again while it still moves.
    this.goal = next;
    clearTimeout(this.wait);
    this.wait = setTimeout(() => (this.goal = undefined), 600);
    const sign = getComputedStyle(this).direction === 'rtl' ? -1 : 1;
    this.row.scrollTo({ left: sign * this.stops[next] });
    this.requestUpdate();
    await this.updateComplete;
    // A button that you cannot press anymore loses the focus, so it goes to the other one.
    if (next === (by > 0 ? this.stops.length - 1 : 0)) this.renderRoot.querySelector(by > 0 ? '.back' : '.next').focus();
  }

  // The row is not a stop for Tab: the buttons do the same, and they say what they do.
  render() {
    const last = this.stops.length - 1;
    const at = this.goal ?? this.now;
    return html`
      <section role="group" aria-roledescription=${this.language.words.carousel} aria-label=${this.label || nothing}>
        <div class="row" tabindex="-1" @scroll=${this.follow}><slot @slotchange=${() => this.watch()}></slot></div>
        ${last > 0 && this.variant === 'gallery'
          ? html`
              <div class="small">
                ${this.stops.map(
                  (_, index) => html`
                    <button type="button" aria-label=${this.language.words.picture(index + 1, last + 1)} aria-current=${at === index ? 'true' : 'false'} @click=${() => this.show(index)}>
                      <slot name=${`small-${index + 1}`}></slot>
                    </button>
                  `,
                )}
              </div>
            `
          : nothing}
        ${last > 0
          ? html`
              <div class="bar">
                <div class="dots" aria-hidden="true">${this.stops.map(() => html`<span></span>`)}<span class="worm"></span></div>
                <span class="count" role="status">${this.language.words.place(at + 1, last + 1)}</span>
                <ana-button class="back" variant="secondary" size="sm" icon="back" icon-only ?disabled=${at === 0} @click=${() => this.go(-1)}>${this.language.words.previous}</ana-button>
                <ana-button class="next" variant="secondary" size="sm" icon="next" icon-only ?disabled=${at === last} @click=${() => this.go(1)}>${this.language.words.next}</ana-button>
              </div>
            `
          : nothing}
      </section>
    `;
  }
}

customElements.define('ana-carousel', AnaCarousel);
