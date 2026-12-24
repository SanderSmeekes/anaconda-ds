import { RequiredController } from '../required.js';
import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { fieldStyles, labelText } from '../field-styles.js';
import '../icon/ana-icon.js';
import { currencyParts, readAmount } from './amount.js';
import { Language } from '../words.js';

/**
 * Lets someone type one line of text, a password or an amount of money. For more lines, use ana-text-area.
 *
 * @element ana-text-field
 * @fires input - On every key press. Read the new text from `value`.
 * @fires change - When the person leaves the field after changing it.
 * @rule It MUST NOT get a placeholder. That disappears when you type, and it looks like the field is already filled in. Use `help`.
 * @rule The page MUST NOT check by itself if an email address is complete or a password is long enough. The type `email` and `min-length` do that.
 * @rule An amount of money MUST have the type `amount`, with the currency in `currency` and not in the label or the help.
 * @rule A number that is not money, like a number of people or a phone number, MUST NOT have the type `amount`.
 * @rule In a form, a field that people can skip MUST have `optional`. A field that they must fill in MUST NOT get a star or another mark.
 * @instead ana-text-area - The answer is longer than one line.
 * @instead ana-search - People look for something.
 * @instead ana-slider - The number does not have to be exact.
 * @instead ana-quantity - It is a small number of things.
 * @never `required` and `optional` - A field is one or the other.
 * @keyboard Tab - Moves to the field. A disabled field is skipped.
 * @keyboard Enter - Sends the form that the field is in.
 * @keyboard Arrow keys, in a date - Change the day, the month or the year. Tab moves between them. The browser does this.
 * @keyboard Tab, in a password field - Moves from the field to the button that shows the password.
 * @keyboard Enter or Space, on that button - Shows or hides the password.
 */
export class AnaTextField extends FormControl {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    help: {},
    error: { reflect: true },
    value: {},
    name: { reflect: true },
    type: {},
    currency: {},
    minLength: { type: Number, attribute: 'min-length' },
    min: {},
    max: {},
    autocomplete: {},
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    optional: { type: Boolean, reflect: true },
    /** @ignore */
    shown: { state: true },
    /** @ignore */
    typed: { state: true },
  };

  static styles = [
    fieldStyles,
    css`
      .box {
        position: relative;
      }
      .box:has(button) input {
        padding-inline-end: calc(var(--ana-size-control-sm) + var(--ana-space-2));
      }
      .sign {
        position: absolute;
        inset-block-start: calc((var(--ana-size-control-md) - var(--ana-font-line-height-md)) / 2);
        inset-inline-start: var(--ana-space-3);
        color: var(--ana-color-text-muted);
        font-size: var(--ana-font-size-md);
        line-height: var(--ana-font-line-height-md);
        /* Press the sign, and you are in the field. */
        pointer-events: none;
      }
      :host(:disabled) .sign {
        color: var(--ana-color-action-disabled-text);
      }
      .box:has(.sign) input {
        /* Room for the sign. A letter of a longer one, like CHF, is at most this wide. */
        padding-inline-start: calc(var(--ana-space-3) + var(--letters) * 0.75em + var(--ana-space-1));
        font-variant-numeric: tabular-nums;
      }
      /* The icon of the calendar is a part of the browser. */
      input[type='date'] {
        font-variant-numeric: tabular-nums;
      }
      /* Edge has its own button for this. */
      input::-ms-reveal {
        display: none;
      }
      button {
        position: absolute;
        inset-block-start: calc((var(--ana-size-control-md) - var(--ana-size-control-sm)) / 2);
        inset-inline-end: var(--ana-space-1);
        display: grid;
        place-items: center;
        width: var(--ana-size-control-sm);
        height: var(--ana-size-control-sm);
        padding: 0;
        border: 0;
        border-radius: var(--ana-radius-sm);
        background: transparent;
        color: var(--ana-color-text-muted);
        cursor: pointer;
      }
      button:hover {
        color: var(--ana-color-text-default);
      }
      button:focus-visible {
        outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
      }
      button:disabled {
        color: var(--ana-color-action-disabled-text);
        cursor: not-allowed;
      }
    `,
  ];

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** @ignore */
    this.internals = this.attachInternals();
    /** @ignore */
    this.check = new RequiredController(this, {
      missing: () => !(this.isAmount ? this.typed : this.value).trim(),
      message: () => this.language.words.fillIn,
      wrong: () => {
        const { words } = this.language;
        if (this.isAmount) return this.amount === undefined ? words.amount((1250.5).toLocaleString(words.locale, { useGrouping: false, minimumFractionDigits: this.parts.decimals, maximumFractionDigits: this.parts.decimals, roundingMode: 'trunc' })) : '';
        if (!this.value) return '';
        if (this.type === 'email' && !/^\S+@\S+\.\S+$/.test(this.value.trim())) return words.email;
        if (this.type === 'date') {
          const day = (date) => new Date(`${date}T12:00`).toLocaleDateString(words.locale, { day: 'numeric', month: 'long', year: 'numeric' });
          if (this.min && this.value < this.min) return words.later(day(this.min));
          return this.max && this.value > this.max ? words.earlier(day(this.max)) : '';
        }
        return this.value.length < this.minLength ? words.atLeast(this.minLength) : '';
      },
      anchor: () => this.renderRoot.querySelector('input'),
    });
    /** Name of the field. Always needed. */
    this.label = '';
    /** Extra help under the field. */
    this.help = '';
    /** What went wrong and how to fix it. Replaces the help text. */
    this.error = '';
    /** The text in the field. An amount always has a dot, like "12.50", and is empty if someone typed something that is not an amount. */
    this.value = '';
    /** Key used when the form is sent. */
    this.name = '';
    /**
     * Kind of text. Changes the keyboard on a phone. The form stops if an `email` is not complete. A `date` gets the calendar of the browser, and its value is always like "2027-01-12". A `password` gets a button to show it, and an `amount` gets the sign of the currency.
     * @type {'text' | 'email' | 'tel' | 'url' | 'password' | 'amount' | 'date'}
     */
    this.type = 'text';
    /** Code of the currency, like "EUR", "USD" or "JPY". Decides the sign and the number of decimals. Only for the type `amount`. */
    this.currency = 'EUR';
    /** The least number of characters, like 8 for a new password. The form stops if there are fewer. Say it in `help` too. */
    this.minLength = 0;
    /** The first date someone can choose, like "2027-01-12". Only for the type `date`. */
    this.min = '';
    /** The last date someone can choose. Only for the type `date`. */
    this.max = '';
    /** What the browser may fill in, like "email" or "current-password". */
    this.autocomplete = '';
    /** Blocks typing. */
    this.disabled = false;
    /** @ignore */
    this.shown = false;
    /** @ignore */
    this.typed = '';
    /** Someone must fill this in before the form is sent. If it is empty, the form stops and shows an error below it. */
    this.required = false;
    /** Says "Optional" above the field, for a field that people can skip. */
    this.optional = false;
  }

  /** @private */
  get isAmount() {
    return this.type === 'amount';
  }

  /** @private */
  get parts() {
    return currencyParts(this.currency, this.language.words.locale);
  }

  /** What is in the field as an amount, or undefined if it is not an amount.
   * @private */
  get amount() {
    return readAmount(this.typed, this.parts);
  }

  willUpdate(changed) {
    // The page gave a new amount. While someone types, the text in the field stays as they write it.
    if (this.isAmount && changed.has('value') && this.value !== (this.amount ?? '')) this.typed = readAmount(this.value, this.parts) ?? this.value;
  }

  updated() {
    this.internals.setFormValue(this.isAmount ? (this.amount ?? '') : this.value);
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
    this.value = this.isAmount ? (this.amount ?? '') : this.typed;
  }

  /** Writes an amount in full. Text that is not an amount stays, so people can fix it.
   * @private */
  tidy() {
    if (this.isAmount) this.typed = this.amount ?? this.typed;
  }

  /** @private */
  handleChange() {
    this.tidy();
    // Unlike input, change does not leave the shadow root by itself.
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /** @private */
  handleKeydown(event) {
    if (event.key === 'Enter' && !event.isComposing) this.internals.form?.requestSubmit();
  }

  render() {
    const message = this.error || this.help;
    const password = this.type === 'password';
    const { sign, name, decimals } = this.isAmount ? this.parts : {};
    const described = [sign && 'sign', message && 'message'].filter(Boolean).join(' ');
    return html`
      <label for="input">${labelText(this)}</label>
      <div class="box" style=${sign ? `--letters: ${sign.length}` : nothing}>
        <input
          id="input"
          type=${this.isAmount || (password && this.shown) ? 'text' : this.type}
          inputmode=${sign ? (decimals ? 'decimal' : 'numeric') : nothing}
          min=${this.min || nothing}
          max=${this.max || nothing}
          autocomplete=${this.autocomplete || (sign ? 'off' : nothing)}
          .value=${this.isAmount ? this.typed : this.value}
          ?disabled=${this.isDisabled}
          ?required=${this.required}
          aria-invalid=${this.error ? 'true' : 'false'}
          aria-describedby=${described || nothing}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @keydown=${this.handleKeydown}
        />
        ${sign ? html`<span id="sign" class="sign" role="img" aria-label=${name || nothing}>${sign}</span>` : nothing}
        ${password
          ? html`<button
              type="button"
              aria-label=${this.shown ? this.language.words.hidePassword : this.language.words.showPassword}
              ?disabled=${this.isDisabled}
              @click=${() => (this.shown = !this.shown)}
            >
              <ana-icon icon=${this.shown ? 'hide' : 'show'} size="sm"></ana-icon>
            </button>`
          : nothing}
      </div>
      ${message ? html`<p id="message" class=${this.error ? 'error' : 'help'}>${message}</p>` : nothing}
    `;
  }
}

customElements.define('ana-text-field', AnaTextField);
