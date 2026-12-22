import { LitElement, css, html, nothing } from 'lit';
import { live } from 'lit/directives/live.js';
import { focusRing } from '../focus-styles.js';
import { lift, shine } from '../gloss-styles.js';

/**
 * Chooses a number between two ends, when the exact number does not matter much, like a limit. You always see the number you chose.
 *
 * @element ana-slider
 * @fires input - While someone moves it. Read `value`.
 * @fires change - When someone lets go, or after a key. Read `value`.
 * @rule It MUST NOT be for a number that has to be exact, like an amount to pay. Let people type that.
 * @rule If the number is more than a number, like money or a time, it MUST have `end`, and the page MUST change it on every `input`.
 * @rule The `step` SHOULD be big enough to get to a round number with a finger.
 * @keyboard Tab - Moves to the slider. A disabled slider is skipped.
 * @keyboard Arrow right or Arrow up - One step more.
 * @keyboard Arrow left or Arrow down - One step less.
 * @keyboard Page up or Page down - A bigger step.
 * @keyboard Home or End - Goes to the lowest or the highest number.
 */
export class AnaSlider extends LitElement {
  /** @ignore */
  static formAssociated = true;

  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    help: {},
    end: {},
    value: { type: Number },
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    name: { reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  static styles = css`
    :host {
      --thumb: 24px;
      display: grid;
      grid-template-columns: 1fr auto;
      column-gap: var(--ana-space-3);
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    label {
      min-width: 0;
    }
    output {
      font-weight: var(--ana-font-weight-semibold);
      font-variant-numeric: tabular-nums;
    }
    .control {
      position: relative;
      display: grid;
      grid-column: 1 / -1;
      align-items: center;
      height: var(--ana-size-control-md);
    }
    .track,
    .fill {
      height: var(--ana-space-2);
      border-radius: var(--ana-radius-full);
    }
    .track {
      box-sizing: border-box;
      border: var(--ana-border-width-default) solid var(--ana-color-border-strong);
      background: var(--ana-color-surface-default);
    }
    .fill {
      position: absolute;
      inset-inline-start: 0;
      /* Ends in the middle of the thumb, because the thumb never leaves the track. */
      width: calc(var(--thumb) / 2 + (100% - var(--thumb)) * var(--part));
      --fill: var(--ana-color-selected-default);
      ${shine}
    }
    /* The input lies over the drawn track, and only its thumb is visible. */
    input {
      position: absolute;
      inset: 0;
      appearance: none;
      width: 100%;
      height: 100%;
      margin: 0;
      border-radius: var(--ana-radius-full);
      background: transparent;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    input:focus-visible {
      ${focusRing}
    }
    input::-webkit-slider-thumb {
      appearance: none;
      box-sizing: border-box;
      width: var(--thumb);
      height: var(--thumb);
      border: var(--ana-border-width-focus) solid var(--ana-color-selected-default);
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-surface-raised);
      box-shadow: ${lift};
    }
    input::-moz-range-thumb {
      box-sizing: border-box;
      width: var(--thumb);
      height: var(--thumb);
      border: var(--ana-border-width-focus) solid var(--ana-color-selected-default);
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-surface-raised);
      box-shadow: ${lift};
    }
    .help {
      grid-column: 1 / -1;
      color: var(--ana-color-text-muted);
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
      text-wrap: pretty;
    }
    :host([disabled]) :is(label, output) {
      color: var(--ana-color-action-disabled-text);
    }
    :host([disabled]) .track {
      border-color: var(--ana-color-border-default);
      background: var(--ana-color-action-disabled-default);
    }
    :host([disabled]) .fill {
      background: var(--ana-color-action-disabled-text);
      box-shadow: none;
    }
    :host([disabled]) input {
      cursor: not-allowed;
    }
    :host([disabled]) input::-webkit-slider-thumb {
      border-color: var(--ana-color-action-disabled-text);
    }
    :host([disabled]) input::-moz-range-thumb {
      border-color: var(--ana-color-action-disabled-text);
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.internals = this.attachInternals();
    /** What someone chooses, like "Spending each month". Always needed. */
    this.label = '';
    /** Extra help under the slider. */
    this.help = '';
    /** The number in words, like "€1,500". You see it at the end of the row, and a screen reader says it. Without it, you see the number itself. */
    this.end = '';
    /** The number that is chosen. */
    this.value = 0;
    /** The lowest number. */
    this.min = 0;
    /** The highest number. */
    this.max = 100;
    /** How much the number changes at once. */
    this.step = 1;
    /** Key used when the form is sent. */
    this.name = '';
    /** Blocks the slider. */
    this.disabled = false;
  }

  updated(changed) {
    if (changed.has('value')) this.internals.setFormValue(String(this.value));
  }

  /** @private */
  formResetCallback() {
    this.value = Number(this.getAttribute('value') ?? 0);
  }

  /** @private */
  handleInput({ target }) {
    // The input event leaves the shadow root by itself, and then `value` has to be right.
    this.value = Number(target.value);
  }

  /** @private */
  handleChange() {
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  render() {
    const { min, max, value } = this;
    const part = max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0;
    const text = this.end || String(value);
    return html`
      <label for="input">${this.label}</label>
      <output for="input" aria-live="off">${text}</output>
      <div class="control" style="--part: ${part}">
        <div class="track"></div>
        <div class="fill"></div>
        <input
          id="input"
          type="range"
          min=${min}
          max=${max}
          step=${this.step}
          .value=${live(String(value))}
          ?disabled=${this.disabled}
          aria-valuetext=${text}
          aria-describedby=${this.help ? 'help' : nothing}
          @input=${this.handleInput}
          @change=${this.handleChange}
        />
      </div>
      ${this.help ? html`<span class="help" id="help">${this.help}</span>` : nothing}
    `;
  }
}

customElements.define('ana-slider', AnaSlider);
