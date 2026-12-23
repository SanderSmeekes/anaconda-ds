import { RequiredController } from '../required.js';
import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { live } from 'lit/directives/live.js';
import { choiceStyles } from '../choice-styles.js';

/**
 * Says yes or no to one thing, or chooses a few things from a list. It only counts when someone saves the form.
 * If the change works right away, use a switch.
 *
 * @element ana-checkbox
 * @fires change - When the checkbox is turned on or off. Read `checked`.
 * @rule The `label` MUST say what happens if it is on, like "Send me the newsletter". You MUST NOT write it with "not".
 * @rule It MUST NOT be on already if it costs money or shares something about someone.
 * @rule Two or more that answer one question MUST be in an `ana-checkbox-group`.
 * @instead ana-switch - It works right away, without a button to save it.
 * @instead ana-radio-group - People can only choose one of them.
 * @never `required` inside an `ana-checkbox-group` - The group has `required`, and then one is enough.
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
    error: { reflect: true },
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    name: { reflect: true },
    value: {},
  };

  static styles = [
    choiceStyles,
    css`
      :host {
        display: grid;
      }
      input {
        /* Never rounder than this, or it looks like a radio in the theme Bubble. */
        border-radius: min(var(--ana-radius-sm), 5px);
      }
    `,
  ];

  constructor() {
    super();
    /** @ignore */
    this.internals = this.attachInternals();
    /** @ignore */
    this.check = new RequiredController(this, {
      missing: () => !this.checked,
      message: 'Check this box to go on.',
      anchor: () => this.renderRoot.querySelector('input'),
    });
    /** What someone says yes to. Always needed. */
    this.label = '';
    /** Extra help under the label. */
    this.help = '';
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
            aria-describedby=${message ? 'message' : nothing}
            @change=${this.handleChange}
            @keydown=${this.handleKeydown}
          />
          <svg class="mark" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5.5 10.5 3 3 6-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
        <span class="text" id="label">${this.label}</span>
        ${message
          ? html`<span id="message" class=${this.error ? 'message error' : 'message'}>${message}</span>`
          : nothing}
      </label>
    `;
  }
}

customElements.define('ana-checkbox', AnaCheckbox);
