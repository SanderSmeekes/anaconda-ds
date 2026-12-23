import { glow } from '../gloss-styles.js';
import { LitElement, css, html, nothing } from 'lit';
import '../icon/ana-icon.js';
import { slideFrom } from '../motion.js';
import './ana-tab.js';

/**
 * Shows one of a few views of the same thing, without going to another page.
 * If the tabs do not fit, the row scrolls. It fades out where there is more, and a button brings the next tabs into view.
 *
 * @element ana-tabs
 * @slot - The views. Each one is an `ana-tab`.
 * @fires change - When someone opens another tab. Read `open` on the tabs.
 * @rule The views MUST be about the same thing, like one year each. To go to another page, use links.
 * @rule It MUST NOT be for steps that have an order, or for views that people need to compare.
 * @rule It MUST have a `label`, because screen readers read it before the tabs.
 * @instead ana-accordion - People want more than one part open, or read them below each other.
 * @instead ana-filter - It is one list that gets shorter.
 * @instead ana-stepper - The views have an order.
 * @instead ana-menu - It starts an action.
 * @keyboard Tab - Moves to the open tab. The next Tab goes to the controls in the view.
 * @keyboard Arrow left or Arrow right - Opens the previous or the next tab. After the last one comes the first.
 * @keyboard Home or End - Opens the first or the last tab.
 */
export class AnaTabs extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    /** @ignore */
    before: { state: true },
    /** @ignore */
    after: { state: true },
  };

  static styles = css`
    :host {
      --to: to right;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--ana-space-4);
    }
    :host(:dir(rtl)) {
      --to: to left;
    }
    .bar {
      position: relative;
      border-block-end: var(--ana-border-width-default) solid var(--ana-color-border-default);
    }
    .row {
      --before: 0px;
      --after: 0px;
      position: relative;
      display: flex;
      gap: var(--ana-space-1);
      overflow-x: auto;
      overscroll-behavior-x: contain;
      scrollbar-width: none;
      /* The line of the open tab goes over the line of the row. */
      margin-block-end: calc(-1 * var(--ana-border-width-default));
      /* Soft, so it looks like the row goes on. The button is on top of the part that you cannot see. */
      mask-image: linear-gradient(
        var(--to),
        transparent calc(var(--before) / 2),
        black var(--before),
        black calc(100% - var(--after)),
        transparent calc(100% - var(--after) / 2)
      );
    }
    .row[data-before] {
      --before: calc(2 * var(--ana-size-control-sm));
    }
    .row[data-after] {
      --after: calc(2 * var(--ana-size-control-sm));
    }
    [role='tab'] {
      position: relative;
      display: grid;
      flex: none;
      place-content: center;
      place-items: center;
      height: calc(var(--ana-size-control-md) + var(--ana-space-2));
      padding: 0 var(--ana-space-3);
      border: 0;
      border-radius: var(--ana-radius-sm);
      background: transparent;
      color: var(--ana-color-text-muted);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / 1 var(--ana-font-family-body);
      white-space: nowrap;
      text-box: trim-both cap alphabetic;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    /* Keeps the width of the bold text, so the other tabs do not move. */
    [role='tab']::before {
      content: attr(data-label);
      height: 0;
      overflow: hidden;
      visibility: hidden;
      font-weight: var(--ana-font-weight-semibold);
    }
    [role='tab']:hover,
    [role='tab'][aria-selected='true'] {
      color: var(--ana-color-text-default);
    }
    [role='tab'][aria-selected='true'] {
      font-weight: var(--ana-font-weight-semibold);
    }
    [role='tab'][aria-selected='true']::after {
      content: '';
      position: absolute;
      inset: auto 0 0;
      height: calc(2 * var(--ana-border-width-default));
      --fill: var(--ana-color-selected-default);
      background: var(--fill);
      box-shadow: ${glow};
    }
    /* Inside the tab, because the row cuts off what sticks out. */
    [role='tab']:focus-visible {
      outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
      outline-offset: calc(-1 * var(--ana-space-1));
    }
    .more {
      position: absolute;
      inset-block: 0;
      display: grid;
      place-items: center;
      width: var(--ana-size-control-sm);
      height: var(--ana-size-control-sm);
      margin-block: auto;
      padding: 0;
      border: 0;
      border-radius: var(--ana-radius-full);
      background: transparent;
      color: var(--ana-color-text-muted);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .more:hover {
      background: var(--ana-color-action-secondary-default);
      color: var(--ana-color-action-secondary-text);
    }
    .more.before {
      inset-inline-start: 0;
    }
    .more.after {
      inset-inline-end: 0;
    }
    /* A finger needs more room than the button shows. */
    @media (pointer: coarse) {
      .more::after {
        content: '';
        position: absolute;
        inset: calc(-1 * var(--ana-space-2));
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      .row {
        scroll-behavior: smooth;
      }
      .more {
        transition-property: opacity, transform;
        transition-duration: var(--ana-motion-duration-enter);
        transition-timing-function: var(--ana-motion-easing-out);
        @starting-style {
          opacity: 0;
          transform: scale(var(--ana-motion-scale-enter));
        }
      }
      .more:active {
        transform: scale(var(--ana-motion-scale-press));
      }
    }
    @media (forced-colors: active) {
      [role='tab'][aria-selected='true']::after {
        /* The line of the row is as dark, so this one is thicker. */
        height: var(--ana-space-1);
        background: Highlight;
      }
    }
  `;

  constructor() {
    super();
    /** What the tabs are about, like "Bills per year". Only screen readers say it. */
    this.label = '';
    /** @ignore */
    this.before = false;
    /** @ignore */
    this.after = false;
  }

  /** @private */
  get tabs() {
    return [...this.children].filter(({ localName }) => localName === 'ana-tab');
  }

  /** @private */
  get row() {
    return this.renderRoot.querySelector('.row');
  }

  connectedCallback() {
    super.connectedCallback();
    this.resize = new ResizeObserver(() => this.look());
    if (this.hasUpdated) this.resize.observe(this.row);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.resize.disconnect();
  }

  firstUpdated() {
    this.resize.observe(this.row);
  }

  updated() {
    this.look();
  }

  /** @private */
  tabChanged(tab, changed) {
    // Opening one from the outside closes the others.
    if (changed.has('open') && tab.open) for (const other of this.tabs) if (other !== tab) other.open = false;
    this.requestUpdate();
  }

  /** @private */
  handleSlot() {
    const { tabs } = this;
    if (tabs.length && !tabs.some(({ open }) => open)) tabs[0].open = true;
    this.requestUpdate();
    this.updateComplete.then(() => this.bringIntoView('instant'));
  }

  /** Looks if there are more tabs on one of the sides.
   * @private */
  look() {
    const { scrollLeft, clientWidth, scrollWidth } = this.row;
    // From right to left, the browser counts below zero.
    const place = Math.abs(scrollLeft);
    this.before = place > 1;
    this.after = place + clientWidth < scrollWidth - 1;
  }

  /** @private */
  bringIntoView(behavior) {
    const button = this.row.querySelector('[aria-selected="true"]');
    // In the middle, so you also see the tabs next to it.
    if (button) this.row.scrollTo({ left: button.offsetLeft - (this.row.clientWidth - button.offsetWidth) / 2, behavior });
  }

  /** @private */
  async choose(tab) {
    if (tab.open) return;
    const before = this.row.querySelector('[aria-selected="true"]')?.getBoundingClientRect();
    for (const other of this.tabs) other.open = other === tab;
    this.requestUpdate();
    await this.updateComplete;
    const now = this.row.querySelector('[aria-selected="true"]');
    // The line slides to the new tab, so you see where you came from.
    slideFrom(before, now);
    now.focus({ preventScroll: true });
    this.bringIntoView();
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /** @private */
  handleKey(event) {
    const { tabs } = this;
    const now = tabs.findIndex(({ open }) => open);
    const next = { ArrowRight: now + 1, ArrowLeft: now - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    this.choose(tabs.at(next % tabs.length));
  }

  /** @private */
  scroll(direction) {
    // Not the whole row, so the last tab you saw stays in view.
    const sign = getComputedStyle(this).direction === 'rtl' ? -1 : 1;
    this.row.scrollBy({ left: sign * direction * this.row.clientWidth * 0.7 });
  }

  render() {
    // The buttons are only for a mouse or a finger. With the keyboard, the arrow keys do the same.
    const more = (side, icon, direction) =>
      html`<button class="more ${side}" type="button" tabindex="-1" aria-hidden="true" @click=${() => this.scroll(direction)}>
        <ana-icon icon=${icon} size="sm"></ana-icon>
      </button>`;
    return html`
      <div class="bar">
        <div
          class="row"
          role="tablist"
          aria-label=${this.label || nothing}
          ?data-before=${this.before}
          ?data-after=${this.after}
          @scroll=${this.look}
          @keydown=${this.handleKey}
        >
          ${this.tabs.map(
            (tab) => html`<button
              type="button"
              role="tab"
              aria-selected=${tab.open}
              tabindex=${tab.open ? 0 : -1}
              data-label=${tab.label}
              @click=${() => this.choose(tab)}
            >${tab.label}</button>`,
          )}
        </div>
        ${this.before ? more('before', 'back', -1) : nothing} ${this.after ? more('after', 'next', 1) : nothing}
      </div>
      <slot @slotchange=${this.handleSlot}></slot>
    `;
  }
}

customElements.define('ana-tabs', AnaTabs);
