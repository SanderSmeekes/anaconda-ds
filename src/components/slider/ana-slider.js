import { LitElement, css, html, nothing } from 'lit';
import { live } from 'lit/directives/live.js';
import { focusRing } from '../focus-styles.js';
import { lift, shine, well } from '../gloss-styles.js';

/**
 * Chooses a number between two ends, when the exact number does not matter much, like a limit. You always see the number you chose.
 *
 * @element ana-slider
 * @fires input - While someone moves it. Read `value`.
 * @fires change - When someone lets go, or after a key. Read `value`.
 * @rule It MUST NOT be for a number that has to be exact, like an amount to pay. Let people type that.
 * @rule If the number is more than a number, like money or a time, it MUST have `end`, and the page MUST change it on every `input`.
 * @rule Close to the slider, people MUST be able to read what the number means. That is the `label`, and `end` if it has a unit.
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
    /** @ignore */
    dragging: { state: true },
  };

  static styles = css`
    :host {
      --thumb: 24px;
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
    /* The same line as in ana-meter. The thumb is what you can see and take. */
    .track {
      --fill: var(--ana-color-feedback-neutral-background);
      ${well}
    }
    .fill {
      position: absolute;
      inset-inline-start: 0;
      /* Ends in the middle of the thumb, because the thumb never leaves the track. */
      width: calc(var(--thumb) / 2 + (100% - var(--thumb)) * var(--part));
      --fill: var(--ana-color-selected-default);
      ${shine}
    }
    /* The thumb is drawn too, because a browser does not let its own thumb slide to a new place. */
    .thumb {
      position: absolute;
      inset-inline-start: calc((100% - var(--thumb)) * var(--part));
      box-sizing: border-box;
      width: var(--thumb);
      height: var(--thumb);
      border: var(--ana-border-width-focus) solid var(--ana-color-selected-default);
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-surface-raised);
      box-shadow:
        ${lift},
        0 0 0 var(--around, 0px) color-mix(in srgb, var(--ana-color-selected-default) 20%, transparent),
        var(--halo, 0 0 transparent);
    }
    /* A soft edge shows that you can take it, and that you have it. */
    .control:hover .thumb {
      --around: var(--ana-space-1);
    }
    .control:active .thumb {
      --around: var(--ana-space-2);
    }
    input:focus-visible ~ .thumb {
      ${focusRing}
    }
    /* The input lies over all of it, and you do not see it. It does the work. */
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
    /* As big as the drawn one, so it is right below your finger. */
    input::-webkit-slider-thumb {
      appearance: none;
      width: var(--thumb);
      height: var(--thumb);
    }
    input::-moz-range-thumb {
      box-sizing: border-box;
      width: var(--thumb);
      height: var(--thumb);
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
      background: var(--ana-color-action-disabled-default);
      box-shadow: none;
    }
    :host([disabled]) .fill {
      background: var(--ana-color-action-disabled-text);
      box-shadow: none;
    }
    :host([disabled]) .thumb {
      --around: 0px;
      border-color: var(--ana-color-action-disabled-text);
      background: var(--ana-color-action-disabled-default);
      box-shadow: none;
    }
    :host([disabled]) input {
      cursor: not-allowed;
    }
    @media (prefers-reduced-motion: no-preference) {
      /* It slides to where you press. While you drag it, it stays with your finger. */
      .thumb,
      .fill {
        transition-property: inset-inline-start, width, box-shadow;
        transition-duration: var(--ana-motion-duration-move);
        transition-timing-function: var(--ana-motion-easing-out);
      }
      .dragging :is(.thumb, .fill) {
        transition-property: box-shadow;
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
    if (buttons && !this.disabled) this.dragging = true;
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
          @pointermove=${this.handleMove}
          @pointerup=${() => (this.dragging = false)}
          @pointercancel=${() => (this.dragging = false)}
        />
        <div class="thumb"></div>
      </div>
      ${this.help ? html`<span class="help" id="help">${this.help}</span>` : nothing}
    `;
  }
}

customElements.define('ana-slider', AnaSlider);
