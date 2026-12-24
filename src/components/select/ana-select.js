import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { live } from 'lit/directives/live.js';
import { fieldStyles, labelText } from '../field-styles.js';
import '../icon/ana-icon.js';
import { RequiredController } from '../required.js';
import { Language } from '../words.js';

/**
 * Chooses one option from a long list, like a language or a time zone. It is the select of the browser, so it works well on a phone.
 *
 * @element ana-select
 * @slot - The options, as `option` elements with a `value`. To start without a choice, make the first one `<option value="">Choose a language</option>`.
 * @fires change - When someone chooses another option. Read `value`.
 * @rule It SHOULD have 7 or more options. For fewer, use ana-radio-group, so people see all options at once.
 * @rule It MUST NOT open another page or start an action when someone chooses an option.
 * @rule In a form, a field that people can skip MUST have `optional`. A field that they must fill in MUST NOT get a star or another mark.
 * @instead ana-menu - Every option starts an action or opens a page.
 * @instead ana-radio-group - There are fewer than 7 options, or people want to compare them.
 * @instead ana-filter - It makes a list on the page shorter.
 * @never `required` and `optional` - A field is one or the other.
 * @keyboard Tab - Moves to the select. A disabled select is skipped.
 * @keyboard Space or Alt + Arrow down - Opens the list.
 * @keyboard Arrow up or Arrow down - Moves to another option. In the open list, Enter chooses it.
 * @keyboard Escape - Closes the list without a change.
 */
export class AnaSelect extends FormControl {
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
      .box {
        position: relative;
      }
      select {
        appearance: none;
        padding-inline-end: calc(var(--ana-space-3) + var(--ana-size-icon-md) + var(--ana-space-2));
        cursor: pointer;
        /* The open list of the browser follows light or dark. */
        color-scheme: inherit;
      }
      select:disabled {
        cursor: not-allowed;
      }
      ana-icon {
        position: absolute;
        inset-block-start: calc((var(--ana-size-control-md) - var(--ana-size-icon-md)) / 2);
        inset-inline-end: var(--ana-space-3);
        color: var(--ana-color-text-muted);
        pointer-events: none;
      }
      select:disabled + ana-icon {
        color: var(--ana-color-action-disabled-text);
      }
      slot {
        display: none;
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
      missing: () => !this.value,
      message: () => this.language.words.chooseOne,
      anchor: () => this.renderRoot.querySelector('select'),
    });
    /** Name of the select. Always needed. */
    this.label = '';
    /** Extra help under the select. */
    this.help = '';
    /** What went wrong and how to fix it. Replaces the help text. */
    this.error = '';
    /** Value of the option that is chosen. Empty means the first option. */
    this.value = '';
    /** Key used when the form is sent. */
    this.name = '';
    /** Blocks the select. */
    this.disabled = false;
    /** Someone must choose an option before the form is sent. If it is empty, the form stops and shows an error below it. */
    this.required = false;
    /** Says "Optional" above the field, for a field that people can skip. */
    this.optional = false;
  }

  get options() {
    return [...this.querySelectorAll(':scope > option')];
  }

  updated(changed) {
    // Without a value, the browser shows the first option. Then that is the value.
    const select = this.renderRoot.querySelector('select');
    if (select.value !== this.value && !this.options.some((option) => option.value === this.value)) this.value = select.value;
    if (changed.has('value')) this.internals.setFormValue(this.value);
  }

  /** @private */
  formResetCallback() {
    this.value = this.getAttribute('value') ?? '';
  }

  /** @private */
  handleChange(event) {
    this.value = event.target.value;
    // The change of the select does not leave the shadow root by itself.
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  render() {
    const message = this.error || this.help;
    return html`
      <label for="select">${labelText(this)}</label>
      <div class="box">
        <select
          id="select"
          ?disabled=${this.isDisabled}
          ?required=${this.required}
          aria-invalid=${this.error ? 'true' : 'false'}
          aria-describedby=${message ? 'message' : nothing}
          @change=${this.handleChange}
        >
          ${this.options.map(
            ({ value, disabled, textContent }) =>
              html`<option value=${value} ?disabled=${disabled} .selected=${live(value === this.value)}>${textContent}</option>`,
          )}
        </select>
        <ana-icon icon="open"></ana-icon>
      </div>
      ${message ? html`<p id="message" class=${this.error ? 'error' : 'help'}>${message}</p>` : nothing}
      <slot @slotchange=${() => this.requestUpdate()}></slot>
    `;
  }
}

customElements.define('ana-select', AnaSelect);
