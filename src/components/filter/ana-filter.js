import { LitElement, css, html, nothing } from 'lit';
import { live } from 'lit/directives/live.js';
import { focusRing } from '../focus-styles.js';
import { frost } from '../gloss-styles.js';
import '../button/ana-button.js';
import '../icon/ana-icon.js';
import './ana-filter-option.js';

/**
 * A row of small buttons that you turn on and off, to see fewer things in a list. More than one can be on.
 * Inside they are checkboxes, so a screen reader and a form already know what they are.
 *
 * @element ana-filter
 * @slot - Two or more `ana-filter-option` elements.
 * @fires change - When someone turns an option on or off. Read `value`, a list with the value of every option that is on.
 * @rule The list MUST change right away, without a button to apply it.
 * @rule Near the list, there MUST be a text with how many results there are, in an element with `role="status"`. Then a screen reader says it too.
 * @rule With two options on, people MUST see everything that fits one of them. With none on, they see all of it.
 * @rule It MUST NOT be for something that you save. Use `ana-checkbox` for that.
 * @rule It SHOULD have 2 to 8 options.
 * @keyboard Tab - Moves to the next option, and then to the button that shows all again.
 * @keyboard Space - Turns the option on or off.
 */
export class AnaFilter extends LitElement {
  /** @ignore */
  static formAssociated = true;

  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    name: { reflect: true },
    /** @ignore */
    value: { attribute: false },
  };

  static styles = css`
    :host {
      display: block;
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-semibold) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
    [role='group'] {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--ana-space-2);
    }
    label {
      --fill: var(--ana-color-action-secondary-default);
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: var(--ana-space-1);
      box-sizing: border-box;
      min-height: var(--ana-size-control-sm);
      padding: 0 var(--ana-space-3) 0 var(--ana-space-2);
      border-radius: var(--ana-radius-full);
      ${frost}
      cursor: pointer;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
    }
    label:hover {
      --fill: var(--ana-color-action-secondary-hover);
    }
    /* The same line as around an option card that is chosen. */
    label:has(:checked)::before {
      content: '';
      position: absolute;
      inset: 0;
      border: var(--ana-border-width-focus) solid var(--ana-color-selected-default);
      border-radius: inherit;
      pointer-events: none;
    }
    label:has(:focus-visible) {
      ${focusRing}
    }
    label ana-icon {
      color: var(--ana-color-text-muted);
    }
    label:has(:checked) ana-icon {
      color: var(--ana-color-selected-default);
    }
    /* You press the whole chip, so the checkbox lies over it. */
    input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
      cursor: inherit;
    }
    .count {
      font-weight: var(--ana-font-weight-regular);
      font-variant-numeric: tabular-nums;
    }
    slot {
      display: none;
    }
    /* A finger needs more room. */
    @media (pointer: coarse) {
      label {
        min-height: var(--ana-size-control-md);
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      label {
        transition: transform var(--ana-motion-duration-press) var(--ana-motion-easing-out);
      }
      label:active {
        transform: scale(var(--ana-motion-scale-press));
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.internals = this.attachInternals();
    /** What the options are about, like "Topics". Always needed. Only screen readers say it. */
    this.label = '';
    /** Key used when the form is sent. It is sent once for every option that is on. */
    this.name = '';
    /** @ignore */
    this.value = [];
  }

  updated(changed) {
    if (!changed.has('value') && !changed.has('name')) return;
    const data = new FormData();
    if (this.name) for (const value of this.value) data.append(this.name, value);
    this.internals.setFormValue(data);
  }

  /** @private */
  formResetCallback() {
    this.value = [];
  }

  /** @private */
  change(value) {
    this.value = value;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /** @private */
  handleChange({ target }) {
    // In the order of the options, and not in the order that someone pressed them.
    const on = (value) => (value === target.value ? target.checked : this.value.includes(value));
    this.change([...this.querySelectorAll('ana-filter-option')].map(({ value }) => value).filter(on));
  }

  /** @private */
  showAll() {
    // The button goes away, so the focus goes to the first option.
    this.renderRoot.querySelector('input').focus();
    this.change([]);
  }

  render() {
    const options = [...this.querySelectorAll('ana-filter-option')];
    return html`
      <div role="group" aria-label=${this.label || nothing}>
        ${options.map(({ label, value, count }) => {
          const on = this.value.includes(value);
          return html`
            <label>
              <ana-icon icon=${on ? 'check' : 'add'} size="sm"></ana-icon>
              <span>${label}</span>
              ${count === '' ? nothing : html`<span class="count">${count}</span>`}
              <input type="checkbox" value=${value} .checked=${live(on)} @change=${this.handleChange} />
            </label>
          `;
        })}
        ${this.value.length ? html`<ana-button variant="ghost" size="sm" @click=${this.showAll}>Show all</ana-button>` : nothing}
      </div>
      <slot @slotchange=${() => this.requestUpdate()}></slot>
    `;
  }
}

customElements.define('ana-filter', AnaFilter);
