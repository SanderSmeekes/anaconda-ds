import { RequiredController } from '../required.js';
import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { live } from 'lit/directives/live.js';
import { choiceCard, choiceStyles } from '../choice-styles.js';
import { Language } from '../words.js';

/**
 * Says yes or no to one thing, or chooses a few things from a list. It only counts when someone saves the form.
 * If the change works right away, use a switch.
 *
 * @element ana-checkbox
 * @slot start - A small picture before the text, only with `variant="card"`. It has an empty `alt`, because the name is next to it.
 * @fires change - When the checkbox is turned on or off. Read `checked`.
 * @rule The `label` MUST say what happens if it is on, like "Send me the newsletter". You MUST NOT write it with "not".
 * @rule It MUST NOT be on already if it costs money or shares something about someone.
 * @rule Two or more that answer one question MUST be in an `ana-checkbox-group`.
 * @rule The variant `card` MUST NOT be inside an `ana-card`, so there is never a card in a card. In an `ana-checkbox-group`, set the `variant` on the group.
 * @instead ana-switch - It works right away, without a button to save it.
 * @instead ana-radio-group - People can only choose one of them.
 * @never `required` inside an `ana-checkbox-group` - The group has `required`, and then one is enough.
 * @never `variant="card"` inside an `ana-card` - That is a card in a card.
 * @keyboard Tab - Moves to the checkbox. A disabled checkbox is skipped.
 * @keyboard Space - Turns the checkbox on or off.
 * @keyboard Enter - Sends the form that the checkbox is in.
 */
export class AnaCheckbox extends FormControl {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    help: {},
    end: {},
    error: { reflect: true },
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    name: { reflect: true },
    value: {},
    variant: { reflect: true },
  };

  static styles = [
    choiceStyles,
    choiceCard(css`[variant='card']`),
    css`
      :host {
        display: grid;
      }
      input {
        /* Never rounder than this, or it looks like a radio in the theme Bubble. */
        border-radius: min(var(--ana-radius-sm), 5px);
      }
      slot {
        display: none;
      }
      /* The box, the picture, the text and the price. */
      :host([variant='card']) label {
        grid-template-columns: auto auto 1fr auto;
      }
      :host([variant='card']) .text {
        grid-column: 3;
      }
      :host([variant='card']) .end {
        grid-column: 4;
      }
      :host([variant='card']) label .message {
        grid-column: 3;
      }
      :host([variant='card']) slot {
        display: block;
        grid-area: 1 / 2 / span 2;
        align-self: start;
      }
      /* Without a picture there is no space for it. */
      :host([variant='card']) slot[hidden] {
        display: none;
      }
      :host([variant='card']) label:not(:has(slot:not([hidden]))) {
        grid-template-columns: auto 1fr auto;
      }
      :host([variant='card']) label:not(:has(slot:not([hidden]))) :is(.text, .message) {
        grid-column: 2;
      }
      :host([variant='card']) label:not(:has(slot:not([hidden]))) .end {
        grid-column: 3;
      }
      ::slotted(img) {
        display: block;
        width: 72px;
        aspect-ratio: 16 / 9;
        border-radius: var(--ana-radius-sm);
        object-fit: cover;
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
      missing: () => !this.checked,
      message: () => this.language.words.check,
      anchor: () => this.renderRoot.querySelector('input'),
    });
    /** What someone says yes to. Always needed. */
    this.label = '';
    /** Extra help under the label. */
    this.help = '';
    /** A short text at the end of the card, like a price. You only see it with `variant="card"`. */
    this.end = '';
    /** What went wrong and how to fix it. Replaces the help text. */
    this.error = '';
    /** Whether it is on. */
    this.checked = false;
    /** Blocks the checkbox. */
    this.disabled = false;
    /** Key used when the form is sent. Give checkboxes in one list the same name. */
    this.name = '';
    /** What the form sends when it is on. */
    this.value = 'on';
    /** Someone must fill this in before the form is sent. If it is empty, the form stops and shows an error below it. */
    this.required = false;
    /**
     * Use `card` if the options are the main thing on the page and need a picture, a price or a line of help.
     * @type {'inline' | 'card'}
     */
    this.variant = 'inline';
    /** @ignore */
    this.hasStart = false;
  }

  /** @private */
  handleSlot(event) {
    this.hasStart = event.target.assignedElements().length > 0;
    this.requestUpdate();
  }

  firstUpdated() {
    /** @ignore */
    this.startChecked = this.checked;
  }

  updated() {
    this.internals.setFormValue(this.checked ? this.value : null);
  }

  /** @private */
  formResetCallback() {
    this.checked = this.startChecked;
  }

  /** @private */
  handleChange(event) {
    this.checked = event.target.checked;
    // The change of the input does not leave the shadow root by itself.
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /** @private */
  handleKeydown(event) {
    if (event.key === 'Enter') this.internals.form?.requestSubmit();
  }

  render() {
    const message = this.error || this.help;
    const end = this.variant === 'card' && this.end;
    return html`
      <label>
        <span class="control">
          <input
            type="checkbox"
            .checked=${live(this.checked)}
            ?disabled=${this.isDisabled}
            ?required=${this.required}
            aria-labelledby="label"
            aria-invalid=${this.error ? 'true' : 'false'}
            aria-describedby=${[end && 'end', message && 'message'].filter(Boolean).join(' ') || nothing}
            @change=${this.handleChange}
            @keydown=${this.handleKeydown}
          />
          <svg class="mark" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5.5 10.5 3 3 6-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
        <slot name="start" ?hidden=${!this.hasStart} @slotchange=${this.handleSlot}></slot>
        <span class="text" id="label">${this.label}</span>
        ${end ? html`<span id="end" class="end">${end}</span>` : nothing}
        ${message
          ? html`<span id="message" class=${this.error ? 'message error' : 'message'}>${message}</span>`
          : nothing}
      </label>
    `;
  }
}

customElements.define('ana-checkbox', AnaCheckbox);
