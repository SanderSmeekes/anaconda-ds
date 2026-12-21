import { LitElement, css, html, nothing } from 'lit';
import '../icon/ana-icon.js';

/**
 * Lets someone type one line of text, or a few lines with `multiline`.
 *
 * @element ana-text-field
 * @fires input - On every key press. Read the new text from `value`.
 * @fires change - When the person leaves the field after changing it.
 * @rule It MUST NOT get a placeholder. That disappears when you type, and it looks like the field is already filled in. Use `help`.
 * @rule A field for a long answer, like a question or a reason, SHOULD be `multiline`. A name, an email or a number MUST NOT be.
 * @keyboard Tab - Moves to the field. A disabled field is skipped.
 * @keyboard Enter - Sends the form that the field is in.
 * @keyboard Enter, in a multiline field - Starts a new line. It does not send the form.
 * @keyboard Tab, in a password field - Moves from the field to the button that shows the password.
 * @keyboard Enter or Space, on that button - Shows or hides the password.
 */
export class AnaTextField extends LitElement {
  /** @ignore */
  static formAssociated = true;

  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    help: {},
    error: { reflect: true },
    value: {},
    name: { reflect: true },
    type: {},
    autocomplete: {},
    disabled: { type: Boolean, reflect: true },
    multiline: { type: Boolean, reflect: true },
    /** @ignore */
    shown: { state: true },
  };

  static styles = css`
    :host {
      display: grid;
      gap: var(--ana-space-1);
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
    label {
      font-weight: var(--ana-font-weight-semibold);
    }
    input,
    textarea {
      box-sizing: border-box;
      width: 100%;
      height: var(--ana-size-control-md);
      padding: 0 var(--ana-space-3);
      border: var(--ana-border-width-default) solid var(--ana-color-border-strong);
      border-radius: var(--ana-radius-md);
      background: var(--ana-color-surface-default);
      color: inherit;
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    textarea {
      display: block;
      height: auto;
      padding: var(--ana-space-2) var(--ana-space-3);
      resize: vertical;
    }
    input:focus-visible,
    textarea:focus-visible {
      outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
      outline-offset: 2px;
    }
    input[aria-invalid='true'],
    textarea[aria-invalid='true'] {
      border-color: var(--ana-color-border-critical);
    }
    input:disabled,
    textarea:disabled {
      border-color: var(--ana-color-border-default);
      background: var(--ana-color-action-disabled-default);
      color: var(--ana-color-action-disabled-text);
      cursor: not-allowed;
    }
    .box {
      position: relative;
    }
    .box:has(button) input {
      padding-inline-end: calc(var(--ana-size-control-sm) + var(--ana-space-2));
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
    p {
      margin: 0;
      color: var(--ana-color-text-muted);
      text-wrap: pretty;
    }
    p.error {
      color: var(--ana-color-text-critical);
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.internals = this.attachInternals();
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
    /**
     * Kind of text. Changes the keyboard on a phone. A `password` gets a button to show it.
     * @type {'text' | 'email' | 'tel' | 'url' | 'password'}
     */
    this.type = 'text';
    /** What the browser may fill in, like "email" or "current-password". */
    this.autocomplete = '';
    /** Blocks typing. */
    this.disabled = false;
    /** Gives room for a few lines of text, like a question or a reason. Enter starts a new line. `type` does not count then. */
    this.multiline = false;
    /** @ignore */
    this.shown = false;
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

  /** @private */
  handleKeydown(event) {
    if (event.key === 'Enter' && !event.isComposing) this.internals.form?.requestSubmit();
  }

  render() {
    const message = this.error || this.help;
    const password = this.type === 'password' && !this.multiline;
    const describedBy = message ? 'message' : nothing;
    const invalid = this.error ? 'true' : 'false';
    if (this.multiline) {
      return html`
        <label for="input">${this.label}</label>
        <textarea
          id="input"
          rows="5"
          autocomplete=${this.autocomplete || nothing}
          .value=${this.value}
          ?disabled=${this.disabled}
          aria-invalid=${invalid}
          aria-describedby=${describedBy}
          @input=${this.handleInput}
          @change=${this.handleChange}
        ></textarea>
        ${message ? html`<p id="message" class=${this.error ? 'error' : 'help'}>${message}</p>` : nothing}
      `;
    }
    return html`
      <label for="input">${this.label}</label>
      <div class="box">
        <input
          id="input"
          type=${password && this.shown ? 'text' : this.type}
          autocomplete=${this.autocomplete || nothing}
          .value=${this.value}
          ?disabled=${this.disabled}
          aria-invalid=${this.error ? 'true' : 'false'}
          aria-describedby=${message ? 'message' : nothing}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @keydown=${this.handleKeydown}
        />
        ${password
          ? html`<button
              type="button"
              aria-label=${this.shown ? 'Hide password' : 'Show password'}
              ?disabled=${this.disabled}
              @click=${() => (this.shown = !this.shown)}
            >
              <ana-icon name=${this.shown ? 'hide' : 'show'} size="sm"></ana-icon>
            </button>`
          : nothing}
      </div>
      ${message ? html`<p id="message" class=${this.error ? 'error' : 'help'}>${message}</p>` : nothing}
    `;
  }
}

customElements.define('ana-text-field', AnaTextField);
