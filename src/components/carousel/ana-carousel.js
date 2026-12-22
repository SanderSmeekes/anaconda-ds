import { LitElement, css, html, nothing } from 'lit';
import '../button/ana-button.js';

const PITCH = 16; // From the middle of a dot to the middle of the next one.
const DOT = 8;

/**
 * A row of pictures or cards that is wider than the page, for things that belong together and where it is fine to miss one.
 * You swipe or press a button, and it stops at each one. A part of the next one is always in view.
 *
 * @element ana-carousel
 * @slot - The slides, like an `ana-media`, an `ana-card` or a picture. A page can give them another width.
 * @rule It MUST NOT move by itself.
 * @rule It MUST NOT hold something that everyone needs to see, because many people never go past the first one. Use a grid for that.
 * @rule It SHOULD have 3 to 8 slides.
 * @rule The `label` MUST say what the row is, like "The week in four drawings".
 * @keyboard Tab - Moves to the controls in the slides, and then to the buttons for the previous and the next one.
 * @keyboard Enter or Space - On a button, goes to the previous or the next one.
 */
export class AnaCarousel extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    /** @ignore */
    now: { state: true },
    /** @ignore */
    stops: { state: true },
  };

  static styles = css`
    :host {
      display: block;
      color: var(--ana-color-text-muted);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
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
    ::slotted(*) {
      box-sizing: border-box;
      flex: none;
      width: calc(100% - var(--ana-size-avatar-lg));
      scroll-snap-align: start;
    }
    .bar {
      display: flex;
      align-items: center;
      gap: var(--ana-space-2);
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
    }
  `;

  constructor() {
    super();
    /** What the row is, like "The week in four drawings". Only screen readers say it. Always needed. */
    this.label = '';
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
    for (const slide of this.children) this.resize.observe(slide);
  }

  /** @private */
  get row() {
    return this.renderRoot.querySelector('.row');
  }

  /** Where the row can stop. The last slides can share one place, if they fit next to each other.
   * @private */
  measure() {
    const { row } = this;
    const most = Math.max(0, row.scrollWidth - row.clientWidth);
    const [first] = this.children;
    if (!first) return;
    const places = [...this.children].map((slide) => Math.min(Math.abs(slide.offsetLeft - first.offsetLeft), most));
    this.stops = places.filter((place, index) => !index || place - places[index - 1] > 1);
    this.follow();
  }

  /** @private */
  follow() {
    const { stops } = this;
    const place = Math.abs(this.row.scrollLeft);
    const last = stops.length - 1;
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
      <section role="group" aria-roledescription="carousel" aria-label=${this.label || nothing}>
        <div class="row" tabindex="-1" @scroll=${this.follow}><slot @slotchange=${() => this.watch()}></slot></div>
        ${last > 0
          ? html`
              <div class="bar">
                <div class="dots" aria-hidden="true">${this.stops.map(() => html`<span></span>`)}<span class="worm"></span></div>
                <span class="count" role="status">${at + 1} of ${last + 1}</span>
                <ana-button class="back" variant="secondary" size="sm" icon="back" icon-only ?disabled=${at === 0} @click=${() => this.go(-1)}>Previous</ana-button>
                <ana-button class="next" variant="secondary" size="sm" icon="next" icon-only ?disabled=${at === last} @click=${() => this.go(1)}>Next</ana-button>
              </div>
            `
          : nothing}
      </section>
    `;
  }
}

customElements.define('ana-carousel', AnaCarousel);
