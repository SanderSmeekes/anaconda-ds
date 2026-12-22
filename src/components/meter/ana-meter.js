import { LitElement, css, html, nothing } from 'lit';
import { shine, well } from '../gloss-styles.js';
import '../icon/ana-icon.js';

/**
 * Shows how big a part is of a whole, like how much of your money went to food. It has a name, a bar, and room for the number.
 *
 * @element ana-meter
 * @rule It MUST NOT show that something is loading. Use `loading` on a button, or `ana-skeleton`.
 * @rule It SHOULD have a text in `end`, because people cannot read a number from a bar.
 * @rule Meters below each other MUST be parts of the same whole, so people can compare the bars.
 * @rule Meters below each other MUST keep the same order, also if the numbers change. A choice above them MAY let people change the order.
 * @rule All bars MUST have the same colour. The name tells them apart, and an `icon` MAY help.
 * @keyboard none - It only shows something, so the keyboard skips it. To choose an amount, use `ana-slider`.
 */
export class AnaMeter extends LitElement {
  static properties = {
    label: {},
    help: {},
    end: {},
    icon: {},
    percent: { type: Number },
    /** @ignore */
    seen: { state: true },
  };

  static styles = css`
    :host {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: var(--ana-space-1) var(--ana-space-3);
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    label {
      display: flex;
      align-items: center;
      gap: var(--ana-space-2);
      min-width: 0;
      overflow-wrap: anywhere;
    }
    ana-icon {
      color: var(--ana-color-text-muted);
    }
    .end {
      font-weight: var(--ana-font-weight-semibold);
      font-variant-numeric: tabular-nums;
    }
    .bar {
      position: relative;
      grid-column: 1 / -1;
      height: var(--ana-space-2);
      overflow: hidden;
      border-radius: var(--ana-radius-full);
      --fill: var(--ana-color-feedback-neutral-background);
      ${well}
    }
    .fill {
      width: 100%;
      height: 100%;
      /* It slides in from the start, so its end stays round. */
      transform: translateX(calc(var(--part) - 100%));
      border-radius: inherit;
      --fill: var(--ana-color-selected-default);
      ${shine}
    }
    /* The real meter lies over the bar. A screen reader finds it there, and you see the bar in the colours of the theme. */
    meter {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
    }
    .help {
      grid-column: 1 / -1;
      color: var(--ana-color-text-muted);
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
    }
    :host(:dir(rtl)) .fill {
      transform: translateX(calc(100% - var(--part)));
    }
    /* It grows when you see it for the first time, and it grows or shrinks when the number changes. */
    @media (prefers-reduced-motion: no-preference) {
      .fill {
        transition: transform var(--ana-motion-duration-spring) var(--ana-motion-easing-out);
      }
    }
    /* High contrast: the browser takes our colours away, so what is on gets a colour of the system. */
    @media (forced-colors: active) {
      .bar {
        box-sizing: border-box;
        border: var(--ana-border-width-default) solid CanvasText;
      }
      .fill {
        background: Highlight;
      }
    }
  `;

  constructor() {
    super();
    /** What the part is, like "Food". Always needed. */
    this.label = '';
    /** Extra help under the bar. */
    this.help = '';
    /** A short text at the end of the row, like an amount. */
    this.end = '';
    /** A small icon before the name, like `food`. The names are on the page of `ana-icon`. */
    this.icon = '';
    /** How much of the bar is full, from 0 to 100. */
    this.percent = 0;
    /** @ignore */
    this.seen = false;
  }

  firstUpdated() {
    // A bar lower on the page waits until someone gets there.
    /** @ignore */
    this.watch = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) return;
      this.seen = true;
      this.watch.disconnect();
    });
    this.watch.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.watch?.disconnect();
    this.seen = true;
  }

  render() {
    const part = Math.min(100, Math.max(0, this.percent || 0));
    return html`
      <label for="meter">${this.icon ? html`<ana-icon icon=${this.icon}></ana-icon>` : nothing}<span>${this.label}</span></label>
      ${this.end ? html`<span class="end" id="end">${this.end}</span>` : nothing}
      <div class="bar">
        <div class="fill" style="--part: ${this.seen ? part : 0}%"></div>
        <meter id="meter" min="0" max="100" .value=${part} aria-describedby=${[this.end && 'end', this.help && 'help'].filter(Boolean).join(' ') || nothing}>
          ${Math.round(part)}%
        </meter>
      </div>
      ${this.help ? html`<span class="help" id="help">${this.help}</span>` : nothing}
    `;
  }
}

customElements.define('ana-meter', AnaMeter);
