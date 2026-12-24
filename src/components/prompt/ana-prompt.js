import { LitElement, css, html } from 'lit';
import { FormControl } from '../form-control.js';
import { focusRing } from '../focus-styles.js';
import { well } from '../gloss-styles.js';
import { Language } from '../words.js';
import '../button/ana-button.js';
import '../tooltip/ana-tooltip.js';

// A phone or a tablet. Its keyboard has no Shift and Enter together, so there Enter starts a new line.
const touch = matchMedia('(hover: none) and (pointer: coarse)');

/**
 * Where someone types a message and sends it right away, like a question for an assistant or a comment. It starts with one line and grows with the text, up to eight lines.
 * Put it in a `<form>` and listen to `submit` on that form. While `loading` is on, the button to send is a button to stop, in the same place.
 *
 * @element ana-prompt
 * @fires input - On every change of the text. Read `value`.
 * @fires cancel - When someone wants to stop what is running, with the button or with Escape. Only while `loading` is on.
 * @rule It MUST be in a `<form>`, because sending is the `submit` of that form. Without text, nothing is sent.
 * @rule The page MUST make `value` empty when it has the text. If sending goes wrong, the text MUST stay or come back.
 * @rule Use `loading` only if someone can stop it. On `cancel`, the page MUST stop at once and turn `loading` off.
 * @rule The page MUST tell a screen reader that it is busy, and when the answer is there. This part only knows what someone types.
 * @rule The `label` MUST say what someone can type here, like "Ask about your parcels".
 * @rule It MUST NOT be a field between other fields. Use `ana-text-area` for that.
 * @instead ana-text-area - It is one of the fields in a form, with its own button to save.
 * @keyboard Tab - Moves to the text, and then to the button. If it is disabled, both are skipped.
 * @keyboard Enter - Sends the text. While it is busy, nothing happens and the text stays. On a phone or a tablet, it starts a new line.
 * @keyboard Shift + Enter - Starts a new line.
 * @keyboard Escape - Stops what is running, and the focus stays where it is.
 * @keyboard Enter or Space on the button - Sends the text, or stops what is running.
 */
export class AnaPrompt extends FormControl {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    value: {},
    name: { reflect: true },
    loading: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  static styles = css`
    :host {
      display: block;
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    .box {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: end;
      gap: var(--ana-space-1);
      padding: var(--ana-space-1);
      border: var(--ana-border-width-default) solid var(--ana-color-border-strong);
      border-radius: var(--ana-radius-tall);
      --fill: var(--ana-color-surface-default);
      ${well}
      cursor: text;
    }
    /* The ring is around everything while someone types. The button has its own. */
    .box:has(textarea:focus-visible) {
      ${focusRing}
    }
    textarea {
      display: block;
      box-sizing: border-box;
      width: 100%;
      /* One line is as high as the button next to it. */
      --above: calc((var(--ana-size-control-md) - var(--ana-font-line-height-md)) / 2);
      min-height: var(--ana-size-control-md);
      max-height: calc(8 * var(--ana-font-line-height-md) + 2 * var(--above));
      margin: 0;
      padding: var(--above) var(--ana-space-2);
      border: 0;
      outline: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      resize: none;
      field-sizing: content;
    }
    /* This browser does not let it grow, so people make it larger with the corner. */
    @supports not (field-sizing: content) {
      textarea {
        resize: vertical;
      }
    }
    textarea::placeholder {
      color: var(--ana-color-text-muted);
      opacity: 1;
    }
    /* A rounded box inside another one. */
    ana-button {
      --ana-radius-md: max(0px, calc(var(--ana-radius-tall) - var(--ana-space-1)));
      /* The glow is for what has the focus, and not for the button in it. */
      --halo: initial;
    }

    :host(:disabled) .box {
      border-color: var(--ana-color-border-default);
      background: var(--ana-color-action-disabled-default);
      box-shadow: none;
      cursor: not-allowed;
    }
    :host(:disabled) textarea {
      color: var(--ana-color-action-disabled-text);
      cursor: not-allowed;
    }
    :host(:disabled) textarea::placeholder {
      color: var(--ana-color-action-disabled-text);
    }
    @media (forced-colors: active) {
      :host(:disabled) .box {
        border-color: GrayText;
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** @ignore */
    this.internals = this.attachInternals();
    /** What someone can type here, like "Ask about your parcels". You see it as long as there is no text. */
    this.label = '';
    /** The text that someone typed. Make it empty when the page has it. */
    this.value = '';
    /** Key used when the form is sent. */
    this.name = '';
    /** Something is running that someone can stop. The button is Stop, and people can type their next message but not send it yet. */
    this.loading = false;
    /** Blocks typing and sending. */
    this.disabled = false;
  }

  connectedCallback() {
    super.connectedCallback();
    touch.addEventListener('change', this.handleTouch);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    touch.removeEventListener('change', this.handleTouch);
  }

  updated(changed) {
    if (changed.has('value')) this.internals.setFormValue(this.value);
  }

  /** @private */
  formResetCallback() {
    this.value = this.getAttribute('value') ?? '';
  }

  /** A tablet can get a real keyboard, and lose it again.
   * @private */
  handleTouch = () => this.requestUpdate();

  /** @private */
  handleInput(event) {
    this.value = event.target.value;
  }

  /** @private */
  handleKey(event) {
    // While someone writes Japanese or Chinese, these keys are for choosing a word. Safari only says so with 229.
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'Escape' && this.loading) {
      // Around it can be a modal or a drawer, and that stays open.
      event.preventDefault();
      this.stop();
    }
    if (event.key !== 'Enter' || event.shiftKey || touch.matches || event.target.localName !== 'textarea') return;
    event.preventDefault();
    if (!this.loading) this.send();
  }

  /** @private */
  handleClick(event) {
    // The second press of a double click is not for Stop, because that button was not there yet.
    if (event.detail > 1) return;
    if (this.loading) this.stop();
    else this.send();
  }

  /** @private */
  send() {
    if (this.value.trim()) this.internals.form?.requestSubmit();
    else this.renderRoot.querySelector('textarea').focus();
  }

  /** @private */
  stop() {
    // It does not bubble, the same as in the browser. A modal around it would think that it has to close.
    this.dispatchEvent(new Event('cancel'));
  }

  render() {
    const word = this.loading ? this.language.words.stop : this.language.words.send;
    return html`
      <div class="box" @keydown=${this.handleKey}>
        <textarea
          rows="1"
          aria-label=${this.label}
          placeholder=${this.label}
          enterkeyhint=${touch.matches ? 'enter' : 'send'}
          .value=${this.value}
          ?disabled=${this.isDisabled}
          @input=${this.handleInput}
        ></textarea>
        <ana-tooltip text=${word}>
          <ana-button
            icon=${this.loading ? 'stop' : 'send'}
            icon-only
            ?disabled=${this.isDisabled}
            @mousedown=${(event) => event.preventDefault()}
            @click=${this.handleClick}
            >${word}</ana-button
          >
        </ana-tooltip>
      </div>
    `;
  }
}

customElements.define('ana-prompt', AnaPrompt);
