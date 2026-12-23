import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { live } from 'lit/directives/live.js';
import { focusRing } from '../focus-styles.js';
import { solidGlass, topLight } from '../gloss-styles.js';
import { choiceStyles } from '../choice-styles.js';
import { RequiredController } from '../required.js';
import './ana-radio.js';

/**
 * Chooses one option from a short list, where people see all options at once.
 * Use it for 2 to 6 options, or more with `tile`. With `variant="card"` every option is a card, for a choice with a bit more to say, like an address or a way to send something.
 * With `variant="tile"` the options are small cards next to each other, for short things that people compare, like a day, a time or a size.
 *
 * @element ana-radio-group
 * @slot - Two or more `ana-radio` elements. Each one has a `label`, a `value`, and if you need them `help`, `end` and `disabled`.
 * @fires change - When someone chooses another option. Read `value`.
 * @rule The variant `card` MUST NOT be inside an `ana-card`, so there is never a card in a card.
 * @rule The variant `tile` MUST only have a `label` of one or two words, and a `help` that is just as short. It MAY have up to 20 options, and it MAY be inside an `ana-card`.
 * @rule With `tile`, an option that is full or sold out SHOULD stay, with `disabled`, so people see that it exists.
 * @instead ana-select - There are 7 or more options, and people know which one they want.
 * @instead ana-checkbox-group - People can choose more than one.
 * @instead ana-checkbox - The only answers are yes and no.
 * @never `variant="tile"` with `end` on a radio - There is no room for a price in a small card.
 * @never `variant="card"` inside an `ana-card` - That is a card in a card.
 * @keyboard Tab - Moves to the chosen option, or to the first one if nothing is chosen. The next Tab leaves the group.
 * @keyboard Arrow down or Arrow right - Chooses the next option.
 * @keyboard Arrow up or Arrow left - Chooses the previous option.
 * @keyboard Space - Chooses the option you are on.
 * @keyboard Enter - Sends the form that the group is in.
 */
export class AnaRadioGroup extends FormControl {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    help: {},
    error: { reflect: true },
    value: {},
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    name: { reflect: true },
    variant: { reflect: true },
  };

  static styles = [
    choiceStyles,
    css`
      fieldset {
        display: grid;
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
      }
      legend {
        padding: 0;
        font-weight: var(--ana-font-weight-semibold);
      }
      input {
        border-radius: var(--ana-radius-full);
      }
      slot {
        display: none;
      }
      .end {
        grid-area: 1 / 3;
        color: var(--ana-color-text-default);
        font: var(--ana-font-weight-semibold) var(--ana-font-size-md) / var(--ana-font-line-height-md)
          var(--ana-font-family-body);
        font-variant-numeric: tabular-nums;
      }
      label:has(input:disabled) .end {
        color: inherit;
      }

      /* Every option is a card that you can press everywhere. */
      :host(:is([variant='card'], [variant='tile'])) fieldset {
        gap: var(--ana-space-2);
      }
      :host(:is([variant='card'], [variant='tile'])) legend {
        margin-block-end: var(--ana-space-2);
      }
      :host(:is([variant='card'], [variant='tile'])) label {
        position: relative;
        --ring: var(--ana-color-border-default);
        justify-self: stretch;
        grid-template-columns: auto 1fr auto;
        padding: var(--ana-space-4);
        border: var(--ana-border-width-default) solid;
        border-radius: var(--ana-radius-tall);
        ${solidGlass}
        border-color: var(--ring);
        box-shadow: ${topLight}, var(--halo, 0 0 transparent);
      }
      :host(:is([variant='card'], [variant='tile'])) label:hover:not(:has(input:disabled)) {
        --ring: var(--ana-color-border-strong);
      }
      /* It lies over the edge of the option, so the line gets thicker and nothing moves. */
      :host(:is([variant='card'], [variant='tile'])) label:has(input:checked) {
        z-index: 1;
      }
      :host(:is([variant='card'], [variant='tile'])) label:has(input:checked)::after {
        content: '';
        position: absolute;
        inset: calc(-1 * var(--ana-border-width-default));
        border: var(--ana-border-width-focus) solid var(--ana-color-selected-default);
        border-radius: inherit;
        pointer-events: none;
      }
      :host(:is([variant='card'], [variant='tile'])[error]:not([error=''])) label:not(:has(input:checked)) {
        --ring: var(--ana-color-border-critical);
      }
      /* The focus is around the whole card. */
      :host(:is([variant='card'], [variant='tile'])) input:focus-visible {
        outline: none;
        --halo: 0 0 transparent;
      }
      :host(:is([variant='card'], [variant='tile'])) label:has(input:focus-visible) {
        ${focusRing}
      }
      @media (forced-colors: active) {
        :host(:is([variant='card'], [variant='tile'])) label:has(input:checked)::after {
          border-color: Highlight;
        }
      }

      /* Small cards next to each other, all as wide. There is no circle, because the edge already shows what is chosen. */
      :host([variant='tile']) fieldset {
        grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
      }
      :host([variant='tile']) :is(legend, fieldset > .message) {
        grid-column: 1 / -1;
      }
      :host([variant='tile']) label {
        grid-template-columns: minmax(0, 1fr);
        align-content: center;
        justify-items: center;
        padding: var(--ana-space-2) var(--ana-space-1);
        text-align: center;
        font-variant-numeric: tabular-nums;
      }
      /* It is still there for the keyboard and for a screen reader. */
      :host([variant='tile']) .control {
        position: absolute;
        inset: 0;
        width: auto;
        height: auto;
        opacity: 0;
      }
      :host([variant='tile']) label .message {
        grid-column: 1;
      }
      :host([variant='tile']) label:has(input:checked) .text {
        font-weight: var(--ana-font-weight-semibold);
      }
      :host([variant='tile']) label:has(input:disabled) .text {
        text-decoration: line-through;
      }
      :host([variant='tile']) label:has(input:disabled) .message {
        color: inherit;
      }
    `,
  ];

  constructor() {
    super();
    /** @ignore */
    this.internals = this.attachInternals();
    /** @ignore */
    this.check = new RequiredController(this, {
      missing: () => !this.value,
      message: 'Choose one option.',
      anchor: () => this.renderRoot.querySelector('input'),
    });
    /** The question. Always needed. */
    this.label = '';
    /** Extra help under the options. */
    this.help = '';
    /** What went wrong and how to fix it. Replaces the help text. */
    this.error = '';
    /** Value of the option that is chosen. */
    this.value = '';
    /** Blocks the whole group. */
    this.disabled = false;
    /** Key used when the form is sent. */
    this.name = '';
    /** Someone must fill this in before the form is sent. If it is empty, the form stops and shows an error below it. */
    this.required = false;
    /**
     * Use `card` if an option needs more than a few words, like an address with a price. The options MUST then be the main thing on the page.
     * Use `tile` for short options next to each other, like a time.
     * @type {'inline' | 'card' | 'tile'}
     */
    this.variant = 'inline';
  }

  updated(changed) {
    if (changed.has('value')) this.internals.setFormValue(this.value || null);
  }

  /** @private */
  formResetCallback() {
    this.value = this.getAttribute('value') ?? '';
  }

  /** @private */
  handlePress(event) {
    // The browser would give the focus to the first option. If that one is behind the header, the page jumps
    // before someone lets go, and the press lands on something else.
    const input = event.currentTarget.querySelector('input');
    if (event.target === input || input.disabled) return;
    event.preventDefault();
    input.focus({ preventScroll: true });
  }

  /** @private */
  handleChange(event) {
    this.value = event.target.value;
    // The change of the input does not leave the shadow root by itself.
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /** @private */
  handleKeydown(event) {
    if (event.key === 'Enter') this.internals.form?.requestSubmit();
  }

  /** @private */
  renderOption({ label, help, end, value, disabled }, index) {
    return html`
      <label @mousedown=${this.handlePress}>
        <span class="control">
          <input
            type="radio"
            name="option"
            value=${value}
            .checked=${live(value === this.value)}
            ?disabled=${disabled}
            aria-labelledby="label-${index}"
            aria-describedby=${[end && `end-${index}`, help && `help-${index}`].filter(Boolean).join(' ') || nothing}
          />
          <svg class="mark" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="4" fill="currentColor" /></svg>
        </span>
        <span class="text" id="label-${index}">${label}</span>
        ${end ? html`<span id="end-${index}" class="end">${end}</span>` : nothing}
        ${help ? html`<span id="help-${index}" class="message">${help}</span>` : nothing}
      </label>
    `;
  }

  render() {
    const message = this.error || this.help;
    const options = [...this.querySelectorAll(':scope > ana-radio')];
    return html`
      <fieldset
        role="radiogroup"
        aria-required=${this.required ? 'true' : 'false'}
        ?disabled=${this.isDisabled}
        aria-invalid=${this.error ? 'true' : 'false'}
        aria-describedby=${message ? 'message' : nothing}
        @change=${this.handleChange}
        @keydown=${this.handleKeydown}
      >
        <legend>${this.label}</legend>
        ${options.map((option, index) => this.renderOption(option, index))}
        ${message
          ? html`<span id="message" class=${this.error ? 'message error' : 'message'}>${message}</span>`
          : nothing}
      </fieldset>
      <slot @slotchange=${() => this.requestUpdate()}></slot>
    `;
  }
}

customElements.define('ana-radio-group', AnaRadioGroup);
