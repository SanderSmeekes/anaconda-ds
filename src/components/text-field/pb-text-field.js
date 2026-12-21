import { LitElement, css, html, nothing } from 'lit';

/**
 * Lets someone type one line of text.
 *
 * @element pb-text-field
 * @fires input - On every key press. Read the new text from `value`.
 * @fires change - When the person leaves the field after changing it.
 */
export class PbTextField extends LitElement {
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
    disabled: { type: Boolean, reflect: true },
  };

  static styles = css`
    :host {
      display: grid;
      gap: var(--pb-space-1);
      color: var(--pb-color-text-default);
      font: var(--pb-font-weight-regular) var(--pb-font-size-sm) / var(--pb-font-line-height-sm)
        var(--pb-font-family-body);
    }
    label {
      font-weight: var(--pb-font-weight-semibold);
    }
    input {
      box-sizing: border-box;
      width: 100%;
      height: var(--pb-size-control-md);
      padding: 0 var(--pb-space-3);
      border: var(--pb-border-width-default) solid var(--pb-color-border-strong);
      border-radius: var(--pb-radius-md);
      background: var(--pb-color-surface-default);
      color: inherit;
      font: var(--pb-font-weight-regular) var(--pb-font-size-md) / var(--pb-font-line-height-md)
        var(--pb-font-family-body);
    }
    input:focus-visible {
      outline: var(--pb-border-width-focus) solid var(--pb-color-border-focus);
      outline-offset: 2px;
    }
    input[aria-invalid='true'] {
      border-color: var(--pb-color-border-critical);
    }
    input:disabled {
      border-color: var(--pb-color-border-default);
      background: var(--pb-color-action-disabled-default);
      color: var(--pb-color-action-disabled-text);
      cursor: not-allowed;
    }
    p {
      margin: 0;
      color: var(--pb-color-text-muted);
      text-wrap: pretty;
    }
    p.error {
      color: var(--pb-color-text-critical);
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
     * Kind of text. Changes the keyboard on a phone.
     * @type {'text' | 'email' | 'tel' | 'url' | 'password'}
     */
    this.type = 'text';
    /** Blocks typing. */
    this.disabled = false;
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
    return html`
      <label for="input">${this.label}</label>
      <input
        id="input"
        type=${this.type}
        .value=${this.value}
        ?disabled=${this.disabled}
        aria-invalid=${this.error ? 'true' : 'false'}
        aria-describedby=${message ? 'message' : nothing}
        @input=${this.handleInput}
        @change=${this.handleChange}
        @keydown=${this.handleKeydown}
      />
      ${message ? html`<p id="message" class=${this.error ? 'error' : 'help'}>${message}</p>` : nothing}
    `;
  }
}

customElements.define('pb-text-field', PbTextField);
