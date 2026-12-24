import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { live } from 'lit/directives/live.js';
import { focusRing } from '../focus-styles.js';
import './ana-filter-option.js';
import { Language } from '../words.js';

/**
 * A row of words that you turn on and off, to see fewer things in a list. More than one can be on. The first one shows everything.
 * On a phone they stay on one line. You push the line aside, and it fades out where there is more.
 * Inside they are checkboxes, so a screen reader and a form already know what they are.
 *
 * @element ana-filter
 * @slot - Two or more `ana-filter-option` elements.
 * @fires change - When someone turns an option on or off. Read `value`, a list with the value of every option that is on.
 * @rule The list MUST change right away, without a button to apply it.
 * @rule Near the list, there MUST be a text with how many results there are, in an element with `role="status"`. Then a screen reader says it too.
 * @rule With two options on, people MUST see everything that fits one of them. With none on, they see all of it.
 * @rule It MUST NOT be for something that you save. Use `ana-checkbox` for that.
 * @rule It SHOULD have 2 to 8 options. With more than 6, a phone MUST show one button instead, that says how many are on. It opens an `ana-drawer` with an `ana-checkbox-group`.
 * @instead ana-tabs - Only one view can be open, and it is not a list that gets shorter.
 * @instead ana-checkbox-group - The answer gets saved or sent.
 * @instead ana-select - There are many options, and people choose one.
 * @instead ana-chip - Someone chose it, and can take it out again.
 * @keyboard Tab - Moves to the next option.
 * @keyboard Space - Turns the option on or off. On the first one, it turns all the others off.
 */
export class AnaFilter extends FormControl {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    all: {},
    name: { reflect: true },
    /** @ignore */
    value: { attribute: false },
  };

  static styles = css`
    :host {
      --to: to right;
      display: block;
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-semibold) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
    :host(:dir(rtl)) {
      --to: to left;
    }
    [role='group'] {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--ana-space-2);
    }
    @media (max-width: 599px) {
      /* As wide as its place, and never as wide as all the words together. */
      :host {
        width: 100%;
        contain: inline-size;
      }
      [role='group'] {
        --before: 0px;
        --after: 0px;
        flex-wrap: nowrap;
        overflow-x: auto;
        overscroll-behavior-x: contain;
        scrollbar-width: none;
        /* Room for the focus ring, because a line that you push aside cuts off everything around it. */
        margin: calc(-1 * var(--ana-space-1));
        padding: var(--ana-space-1);
        scroll-padding-inline: var(--ana-space-12);
        mask-image: linear-gradient(var(--to), transparent, black var(--before), black calc(100% - var(--after)), transparent);
      }
      [data-before] {
        --before: var(--ana-space-12);
      }
      [data-after] {
        --after: var(--ana-space-12);
      }
      label {
        flex: none;
      }
    }
    label {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: var(--ana-space-2);
      box-sizing: border-box;
      min-height: var(--ana-size-control-md);
      padding: 0 var(--ana-space-4);
      border: var(--ana-border-width-default) solid var(--ana-color-border-default);
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-surface-raised);
      cursor: pointer;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
    }
    label:hover {
      background: var(--ana-color-action-secondary-default);
    }
    /* Dark on light, and light on dark. Not blue, because then it looks like the main button of the page. */
    label:has(:checked) {
      border-color: var(--ana-color-surface-inverse);
      background: var(--ana-color-surface-inverse);
      color: var(--ana-color-text-inverse);
    }
    label:has(:focus-visible) {
      ${focusRing}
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
    :host(:disabled) label {
      background: var(--ana-color-action-disabled-default);
      color: var(--ana-color-action-disabled-text);
      cursor: not-allowed;
    }
    .count {
      font-weight: var(--ana-font-weight-regular);
      font-variant-numeric: tabular-nums;
    }
    slot {
      display: none;
    }
    @media (prefers-reduced-motion: no-preference) {
      label {
        transition: transform var(--ana-motion-duration-press) var(--ana-motion-easing-out);
      }
      label:active {
        transform: scale(var(--ana-motion-scale-press));
      }
    }
    /* High contrast: the browser takes our colours away, so what is on gets a colour of the system. */
    @media (forced-colors: active) {
      label:has(:checked) {
        forced-color-adjust: none;
        border-color: Highlight;
        background: Highlight;
        color: HighlightText;
      }
      :host(:disabled) label {
        border-color: GrayText;
        color: GrayText;
      }
      :host(:disabled) label:has(:checked) {
        background: Canvas;
        /* The line around it is thicker, so you still see what is on. */
        outline: var(--ana-border-width-default) solid GrayText;
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** @ignore */
    this.internals = this.attachInternals();
    /** What the options are about, like "Topics". Always needed. Only screen readers say it. */
    this.label = '';
    /** The first option, that shows everything. Without it, the filter says "All" in the language of the page. It is on as long as nothing else is. */
    this.all = '';
    /** Key used when the form is sent. It is sent once for every option that is on. */
    this.name = '';
    /** @ignore */
    this.value = [];
  }

  connectedCallback() {
    super.connectedCallback();
    /** @ignore */
    this.resize ??= new ResizeObserver(() => this.follow());
    this.resize.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.resize.disconnect();
  }

  /** @private */
  follow() {
    const row = this.renderRoot.querySelector('[role="group"]');
    if (!row) return;
    const place = Math.abs(row.scrollLeft);
    row.toggleAttribute('data-before', place > 1);
    row.toggleAttribute('data-after', place < row.scrollWidth - row.clientWidth - 1);
  }

  updated(changed) {
    this.follow();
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
  showAll({ target }) {
    // It can only go off by choosing something else.
    if (this.value.length) this.change([]);
    else target.checked = true;
  }

  render() {
    const options = [...this.querySelectorAll('ana-filter-option')];
    return html`
      <div role="group" aria-label=${this.label || nothing} @scroll=${this.follow}>
        <label>
          <span>${this.all || this.language.words.all}</span>
          <input type="checkbox" value="" .checked=${live(!this.value.length)} ?disabled=${this.isDisabled} @change=${this.showAll} />
        </label>
        ${options.map(
          ({ label, value, count }) => html`
            <label>
              <span>${label}</span>
              ${count === '' ? nothing : html`<span class="count">${count}</span>`}
              <input type="checkbox" value=${value} .checked=${live(this.value.includes(value))} ?disabled=${this.isDisabled} @change=${this.handleChange} />
            </label>
          `,
        )}
      </div>
      <slot @slotchange=${() => this.requestUpdate()}></slot>
    `;
  }
}

customElements.define('ana-filter', AnaFilter);
