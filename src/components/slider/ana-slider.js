import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { live } from 'lit/directives/live.js';
import { focusRing } from '../focus-styles.js';
import { lift, shine, well } from '../gloss-styles.js';

/**
 * Chooses a number between two ends, when the exact number does not matter much, like a limit. You always see the number you chose.
 *
 * @element ana-slider
 * @fires input - While someone moves it. Read `value`.
 * @fires change - When someone lets go, or after a key. Read `value`.
 * @rule A limit that people set for themselves SHOULD be a slider, and it MUST count right away, without a button to save it.
 * @rule It MUST NOT be for a number that has to be exact, like an amount to pay. Let people type that.
 * @rule If the number is more than a number, like money or a time, it MUST have `end`, and the page MUST change it on every `input`.
 * @rule Close to the slider, people MUST be able to read what the number means. That is the `label`, and `end` if it has a unit.
 * @rule The `step` SHOULD be big enough to get to a round number with a finger.
 * @instead ana-quantity - It is a small number of things, like products.
 * @instead ana-text-field - The number has to be exact.
 * @keyboard Tab - Moves to the slider. A disabled slider is skipped.
 * @keyboard Arrow right or Arrow up - One step more.
 * @keyboard Arrow left or Arrow down - One step less.
 * @keyboard Page up or Page down - A bigger step.
 * @keyboard Home or End - Goes to the lowest or the highest number.
 */
export class AnaSlider extends FormControl {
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
    /** @ignore */
    dragging: { state: true },
  };

  static styles = css`
    :host {
      display: grid;
      grid-template-columns: 1fr auto;
      column-gap: var(--ana-space-3);
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
    /* The same label as above every other field. */
    :is(label, output) {
      min-width: 0;
      font-weight: var(--ana-font-weight-semibold);
    }
    output {
      font-variant-numeric: tabular-nums;
    }
    .control {
      /* The same track and round part as in ana-switch. */
      --track: 24px;
      --thumb: 16px;
      --space: calc((var(--track) - var(--thumb)) / 2);
      --from-start: calc((100% - var(--track)) * var(--part));
      position: relative;
      display: grid;
      grid-column: 1 / -1;
      align-items: center;
      height: var(--ana-size-control-md);
    }
    .track,
    .fill {
      box-sizing: border-box;
      height: var(--track);
      border-radius: var(--ana-radius-full);
    }
    .track {
      border: var(--ana-border-width-default) solid var(--ana-color-border-strong);
      --fill: var(--ana-color-surface-default);
      ${well}
    }
    .control:has(:focus-visible) .track {
      ${focusRing}
    }
    .fill {
      position: absolute;
      inset-inline-start: 0;
      /* Goes around the thumb, also at the lowest number. */
      width: calc(var(--track) + var(--from-start));
      --fill: var(--ana-color-selected-default);
      ${shine}
    }
    /* The thumb is drawn too, because a browser does not let its own thumb slide to a new place. */
    .thumb {
      position: absolute;
      inset-inline-start: calc(var(--space) + var(--from-start));
      width: var(--thumb);
      height: var(--thumb);
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-selected-mark);
      box-shadow: ${lift};
    }
    /* It gets a bit bigger while you have it. */
    :host(:not(:disabled)) .control:active {
      --thumb: 20px;
    }
    /* The input lies over all of it, so you can take it everywhere. You do not see it. */
    input {
      position: absolute;
      inset: 0;
      appearance: none;
      width: 100%;
      height: 100%;
      margin: 0;
      outline: 0;
      opacity: 0;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    /* As wide as the end of the track, so it is right below your finger. */
    input::-webkit-slider-thumb {
      appearance: none;
      width: var(--track);
      height: var(--track);
    }
    input::-moz-range-thumb {
      box-sizing: border-box;
      width: var(--track);
      height: var(--track);
    }
    .help {
      grid-column: 1 / -1;
      color: var(--ana-color-text-muted);
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
      text-wrap: pretty;
    }
    :host(:disabled) :is(label, output) {
      color: var(--ana-color-action-disabled-text);
    }
    :host(:disabled) .track {
      border-color: var(--ana-color-border-default);
      background: var(--ana-color-action-disabled-default);
      box-shadow: none;
    }
    :host(:disabled) .fill {
      background: var(--ana-color-border-default);
      box-shadow: none;
    }
    :host(:disabled) .thumb {
      background: var(--ana-color-action-disabled-text);
      box-shadow: none;
    }
    :host(:disabled) input {
      cursor: not-allowed;
    }
    @media (prefers-reduced-motion: no-preference) {
      /* It slides to where you press. While you drag it, it stays with your finger. */
      .thumb,
      .fill {
        transition-property: inset-inline-start, width, height;
        transition-duration: var(--ana-motion-duration-move);
        transition-timing-function: var(--ana-motion-easing-out);
      }
      .dragging :is(.thumb, .fill) {
        transition-property: none;
      }
    }
    /* High contrast: the browser takes our colours away, so what is on gets a colour of the system. */
    @media (forced-colors: active) {
      .fill {
        background: Highlight;
      }
      .thumb {
        background: HighlightText;
      }
      :host(:disabled) .track {
        border-color: GrayText;
      }
      :host(:disabled) .fill {
        background: GrayText;
      }
      :host(:disabled) .thumb {
        background: Canvas;
      }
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
    /** @ignore */
    this.dragging = false;
  }

  firstUpdated() {
    /** @ignore */
    this.startValue = this.value;
  }

  updated(changed) {
    if (changed.has('value')) this.internals.setFormValue(String(this.value));
  }

  /** @private */
  formResetCallback() {
    this.value = this.startValue;
  }

  /** @private */
  handleInput({ target }) {
    // The input event leaves the shadow root by itself, and then `value` has to be right.
    this.value = Number(target.value);
  }

  /** @private */
  handleMove({ buttons }) {
    // Not on the first press, because then it still has to slide there.
    if (buttons && !this.isDisabled) this.dragging = true;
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
      <div class="control ${this.dragging ? 'dragging' : ''}" style="--part: ${part}">
        <div class="track"></div>
        <div class="fill"></div>
        <div class="thumb"></div>
        <input
          id="input"
          type="range"
          min=${min}
          max=${max}
          step=${this.step}
          .value=${live(String(value))}
          ?disabled=${this.isDisabled}
          aria-valuetext=${text}
          aria-describedby=${this.help ? 'help' : nothing}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @pointermove=${this.handleMove}
          @pointerup=${() => (this.dragging = false)}
          @pointercancel=${() => (this.dragging = false)}
        />
      </div>
      ${this.help ? html`<span class="help" id="help">${this.help}</span>` : nothing}
    `;
  }
}

customElements.define('ana-slider', AnaSlider);
