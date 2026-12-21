import { LitElement, css, html, nothing } from 'lit';
import { live } from 'lit/directives/live.js';
import { choiceStyles } from '../choice-styles.js';
import { RequiredController } from '../required.js';
import './ana-radio.js';

/**
 * Chooses one option from a short list, where people see all options at once.
 * Use it for 2 to 6 options.
 *
 * @element ana-radio-group
 * @slot - Two or more `ana-radio` elements. Each one has a `label`, a `value`, and if you need them `help` and `disabled`.
 * @fires change - When someone chooses another option. Read `value`.
 * @keyboard Tab - Moves to the chosen option, or to the first one if nothing is chosen. The next Tab leaves the group.
 * @keyboard Arrow down or Arrow right - Chooses the next option.
 * @keyboard Arrow up or Arrow left - Chooses the previous option.
 * @keyboard Space - Chooses the option you are on.
 * @keyboard Enter - Sends the form that the group is in.
 */
export class AnaRadioGroup extends LitElement {
  /** @ignore */
  static formAssociated = true;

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
  }

  updated(changed) {
    if (changed.has('value')) this.internals.setFormValue(this.value || null);
  }

  /** @private */
  formResetCallback() {
    this.value = this.getAttribute('value') ?? '';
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
  renderOption({ label, help, value, disabled }, index) {
    return html`
      <label>
        <span class="control">
          <input
            type="radio"
            name="option"
            value=${value}
            .checked=${live(value === this.value)}
            ?disabled=${disabled}
            aria-labelledby="label-${index}"
            aria-describedby=${help ? `help-${index}` : nothing}
          />
          <svg class="mark" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="4" fill="currentColor" /></svg>
        </span>
        <span class="text" id="label-${index}">${label}</span>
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
        ?disabled=${this.disabled}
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
