import { RequiredController } from '../required.js';
import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { fieldStyles, labelText } from '../field-styles.js';
import { Language } from '../words.js';

/**
 * Lets someone type a few lines of text, like a reason or a description. It starts with three lines and grows with the text.
 * For one line, use ana-text-field.
 *
 * @element ana-text-area
 * @fires input - On every key press. Read the new text from `value`.
 * @fires change - When the person leaves the field after changing it.
 * @rule It MUST NOT be for something short, like a name, an email or a number.
 * @rule It MUST NOT get a placeholder. Use `help`.
 * @rule In a form, a field that people can skip MUST have `optional`. A field that they must fill in MUST NOT get a star or another mark.
 * @instead ana-text-field - The answer is one line.
 * @instead ana-prompt - Someone sends the text right away, like a comment or a question for an assistant.
 * @never `required` and `optional` - A field is one or the other.
 * @keyboard Tab - Moves to the field, and out of it again. A disabled field is skipped.
 * @keyboard Enter - Starts a new line. It does not send the form.
 */
export class AnaTextArea extends FormControl {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    help: {},
    error: { reflect: true },
    value: {},
    name: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    optional: { type: Boolean, reflect: true },
  };

  static styles = [
    fieldStyles,
    css`
      textarea {
        /* Never rounder than a text field, because a large field with round ends cuts off the text. */
        border-radius: var(--ana-radius-tall);
        display: block;
        height: auto;
        min-height: calc(3 * var(--ana-font-line-height-md) + 2 * var(--ana-space-2) + 2 * var(--ana-border-width-default));
        padding: var(--ana-space-2) var(--ana-space-3);
        resize: vertical;
        /* Grows with the text. In a browser that does not know this, people make it larger with the corner. */
        field-sizing: content;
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
      missing: () => !this.value.trim(),
      message: () => this.language.words.fillIn,
      anchor: () => this.renderRoot.querySelector('textarea'),
    });
    /** Name of the field. Always needed. */
    this.label = '';
    /** Extra help under the field. */
    this.help = '';
    /** What went wrong and how to fix it. Replaces the help text. */
    this.error = '';
    /** The text in the field. */
    this.value = '';
    /** Key used when the form is sent. */
    this.name = '';
    /** Blocks typing. */
    this.disabled = false;
    /** Someone must fill this in before the form is sent. If it is empty, the form stops and shows an error below it. */
    this.required = false;
    /** Says "Optional" above the field, for a field that people can skip. */
    this.optional = false;
  }

  updated(changed) {
    if (changed.has('value')) this.internals.setFormValue(this.value);
  }

  /** @private */
  formResetCallback() {
    this.value = this.getAttribute('value') ?? '';
  }

  /** @private */
  handleInput(event) {
    this.value = event.target.value;
  }

  /** @private */
  handleChange() {
    // Unlike input, change does not leave the shadow root by itself.
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  render() {
    const message = this.error || this.help;
    return html`
      <label for="input">${labelText(this)}</label>
      <textarea
        id="input"
        rows="3"
        .value=${this.value}
        ?disabled=${this.isDisabled}
        ?required=${this.required}
        aria-invalid=${this.error ? 'true' : 'false'}
        aria-describedby=${message ? 'message' : nothing}
        @input=${this.handleInput}
        @change=${this.handleChange}
      ></textarea>
      ${message ? html`<p id="message" class=${this.error ? 'error' : 'help'}>${message}</p>` : nothing}
    `;
  }
}

customElements.define('ana-text-area', AnaTextArea);
