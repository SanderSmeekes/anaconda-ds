import { LitElement, css, html, nothing } from 'lit';
import { fieldStyles } from '../field-styles.js';
import { RequiredController } from '../required.js';
import { currencyParts, readAmount } from './amount.js';

/**
 * Lets someone type an amount of money, like their part of a bill. For other text, use ana-text-field.
 *
 * @element ana-amount-field
 * @fires input - On every key press. Read the new amount from `value`.
 * @fires change - When the person leaves the field after changing it. The amount is complete then, like "12.50".
 * @rule It MUST only be used for money. A number of people or a phone number is not an amount.
 * @rule The currency MUST be in `currency`, and MUST NOT be in the label or the help.
 * @rule It MUST NOT get a placeholder, like "0.00". It looks like the field is already filled in. Use `help`.
 * @keyboard Tab - Moves to the field. A disabled field is skipped.
 * @keyboard Enter - Sends the form that the field is in.
 */
export class AnaAmountField extends LitElement {
  /** @ignore */
  static formAssociated = true;

  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    help: {},
    error: { reflect: true },
    value: {},
    currency: {},
    name: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    /** @ignore */
    typed: { state: true },
  };

  static styles = [
    fieldStyles,
    css`
      .box {
        display: grid;
        align-items: center;
      }
      .box > * {
        grid-area: 1 / 1;
      }
      .sign {
        justify-self: start;
        padding-inline-start: var(--ana-space-3);
        color: var(--ana-color-text-muted);
        font-size: var(--ana-font-size-md);
        line-height: var(--ana-font-line-height-md);
        /* Press the sign, and you are in the field. */
        pointer-events: none;
      }
      :host([disabled]) .sign {
        color: var(--ana-color-action-disabled-text);
      }
      input {
        /* Room for the sign. A letter of a longer one, like CHF, is at most this wide. */
        padding-inline-start: calc(var(--ana-space-3) + var(--letters) * 0.75em + var(--ana-space-1));
        font-variant-numeric: tabular-nums;
      }
    `,
  ];

  constructor() {
    super();
    /** @ignore */
    this.internals = this.attachInternals();
    /** @ignore */
    this.check = new RequiredController(this, {
      missing: () => !this.typed.trim(),
      message: 'Fill in an amount.',
      wrong: () => (this.amount === undefined ? `Write only the amount, like ${this.parts.decimals ? '1250.50' : '1250'}.` : ''),
      anchor: () => this.renderRoot.querySelector('input'),
    });
    /** Name of the field. Always needed. */
    this.label = '';
    /** Extra help under the field. */
    this.help = '';
    /** What went wrong and how to fix it. Replaces the help text. */
    this.error = '';
    /** The amount, always with a dot, like "12.50". It is empty if someone typed something that is not an amount. */
    this.value = '';
    /** Code of the currency, like "EUR", "USD" or "JPY". Decides the sign and the number of decimals. */
    this.currency = 'EUR';
    /** Key used when the form is sent. */
    this.name = '';
    /** Blocks typing. */
    this.disabled = false;
    /** Someone must fill this in before the form is sent. If it is empty, the form stops and shows an error below it. */
    this.required = false;
    /** @ignore */
    this.typed = '';
  }

  /** @private */
  get parts() {
    return currencyParts(this.currency);
  }

  /** What is in the field as an amount, or undefined if it is not an amount.
   * @private */
  get amount() {
    return readAmount(this.typed, this.parts);
  }

  willUpdate(changed) {
    // The page gave a new value. While someone types, the text in the field stays as they write it.
    if (changed.has('value') && this.value !== (this.amount ?? '')) this.typed = readAmount(this.value, this.parts) ?? this.value;
  }

  updated() {
    this.internals.setFormValue(this.amount ?? '');
  }

  /** @private */
  formResetCallback() {
    this.value = this.getAttribute('value') ?? '';
    this.typed = this.value;
    this.tidy();
  }

  /** @private */
  handleInput(event) {
    this.typed = event.target.value;
    this.value = this.amount ?? '';
  }

  /** @private */
  handleChange() {
    this.tidy();
    // Unlike input, change does not leave the shadow root by itself.
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /** Writes the amount in full. Text that is not an amount stays, so people can fix it.
   * @private */
  tidy() {
    this.typed = this.amount ?? this.typed;
  }

  /** @private */
  handleKeydown(event) {
    if (event.key === 'Enter' && !event.isComposing) this.internals.form?.requestSubmit();
  }

  render() {
    const message = this.error || this.help;
    const { sign, name, decimals } = this.parts;
    return html`
      <label for="input">${this.label}</label>
      <div class="box" style="--letters: ${sign.length}">
        <input
          id="input"
          type="text"
          inputmode=${decimals ? 'decimal' : 'numeric'}
          autocomplete="off"
          .value=${this.typed}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-invalid=${this.error ? 'true' : 'false'}
          aria-describedby=${message ? 'sign message' : 'sign'}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @keydown=${this.handleKeydown}
        />
        <span id="sign" class="sign" role="img" aria-label=${name || nothing}>${sign}</span>
      </div>
      ${message ? html`<p id="message" class=${this.error ? 'error' : 'help'}>${message}</p>` : nothing}
    `;
  }
}

customElements.define('ana-amount-field', AnaAmountField);
