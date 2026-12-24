import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { RequiredController } from '../required.js';
import '../checkbox/ana-checkbox.js';
import { Language } from '../words.js';

/**
 * Asks one question where people can choose more than one answer. Every answer is an `ana-checkbox`.
 * With `variant="card"` every answer is a card, for things with a picture or a price, like what goes back to a shop.
 *
 * @element ana-checkbox-group
 * @slot - Two or more `ana-checkbox` elements with the same `name`, and each with its own `value`.
 * @fires change - When someone turns one of the checkboxes on or off. It comes from the checkbox itself.
 * @rule It MUST be for answers to one question. A checkbox that says yes to something else, like the conditions, MUST be outside it.
 * @rule The checkboxes in it MUST NOT have `required`. The group has it, and then one is enough.
 * @rule It SHOULD have at most 10 checkboxes.
 * @rule The variant `card` MUST NOT be inside an `ana-card`, so there is never a card in a card.
 * @rule A question about one of the answers MUST be below the group, and name that answer, like "Why do you send back the print?". You MUST NOT put it between the checkboxes. See the pattern "Choose a few things".
 * @instead ana-radio-group - People can only choose one.
 * @instead ana-filter - It makes a list shorter right away, and nothing is saved.
 * @never `variant="card"` inside an `ana-card` - That is a card in a card.
 * @keyboard Tab - Moves to the next checkbox. Every checkbox is its own stop.
 * @keyboard Space - Turns the checkbox on or off.
 * @keyboard Enter - Sends the form that the group is in.
 */
export class AnaCheckboxGroup extends FormControl {
  static properties = {
    label: {},
    help: {},
    error: { reflect: true },
    required: { type: Boolean, reflect: true },
    variant: { reflect: true },
  };

  static styles = css`
    :host {
      display: block;
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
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
    :host([variant='card']) fieldset {
      gap: var(--ana-space-2);
    }
    :host([variant='card']) legend {
      margin-block-end: var(--ana-space-2);
    }
    .message {
      color: var(--ana-color-text-muted);
      text-wrap: pretty;
    }
    .error {
      color: var(--ana-color-text-critical);
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** @ignore */
    this.internals = this.attachInternals();
    /** @ignore */
    this.check = new RequiredController(this, {
      missing: () => !this.boxes.some(({ checked }) => checked),
      message: () => this.language.words.chooseSome,
      anchor: () => this.boxes[0],
    });
    /** The question. Always needed. */
    this.label = '';
    /** Extra help under the checkboxes. */
    this.help = '';
    /** What went wrong and how to fix it. Replaces the help text. */
    this.error = '';
    /** Someone must choose at least one before the form is sent. If nothing is chosen, the form stops and shows an error below it. */
    this.required = false;
    /**
     * Use `card` if the answers are the main thing on the page and need a picture, a price or a line of help.
     * @type {'inline' | 'card'}
     */
    this.variant = 'inline';
    // A checkbox changes itself, so the group only has to look again if one is chosen.
    this.addEventListener('change', () => this.requestUpdate());
  }

  /** @private */
  get boxes() {
    return [...this.querySelectorAll('ana-checkbox')];
  }

  /** Moves to the first checkbox. */
  focus(options) {
    this.boxes.find(({ disabled }) => !disabled)?.focus(options);
  }

  /** @private */
  async formResetCallback() {
    await Promise.all(this.boxes.map(({ updateComplete }) => updateComplete));
    this.requestUpdate();
  }

  // Every checkbox gets the look of the group, so nobody has to write it on each one.
  updated() {
    for (const box of this.boxes) box.variant = this.variant;
  }

  render() {
    const message = this.error || this.help;
    return html`
      <fieldset aria-describedby=${message ? 'message' : nothing}>
        <legend>${this.label}</legend>
        <slot @slotchange=${() => this.requestUpdate()}></slot>
        ${message ? html`<span id="message" class=${this.error ? 'message error' : 'message'}>${message}</span>` : nothing}
      </fieldset>
    `;
  }
}

customElements.define('ana-checkbox-group', AnaCheckboxGroup);
