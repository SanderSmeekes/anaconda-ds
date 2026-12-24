import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import '../button/ana-button.js';
import { lessMotion, movement } from '../motion.js';
import { Language } from '../words.js';

/**
 * Chooses how many of something, one at a time, like two notebooks. For a number that is not exact, like a limit, use ana-slider.
 *
 * @element ana-quantity
 * @fires change - When the number changes. Read `value`.
 * @fires remove - When someone presses the bin, with `removable`. The page takes the thing out.
 * @rule It MUST be for a small number, up to about 20. Let people type a larger one in an `ana-text-field`.
 * @rule The `label` MUST say what it is about, like "How many: Notebook", because there can be more than one on a page.
 * @rule With `removable`, the page MUST offer a way to take it back, like Undo.
 * @instead ana-slider - The number is big, and it does not have to be exact.
 * @instead ana-text-field - People type the number.
 * @keyboard Tab - Moves to one less, and then to one more. Something disabled is skipped.
 * @keyboard Enter or Space - Makes the number lower or higher.
 */
export class AnaQuantity extends FormControl {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    value: { type: Number },
    min: { type: Number },
    max: { type: Number },
    removable: { type: Boolean, reflect: true },
    size: { reflect: true },
    name: { reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  static styles = css`
    :host {
      display: inline-block;
      color: var(--ana-color-text-default);
    }
    :host(:disabled) {
      color: var(--ana-color-action-disabled-text);
    }
    .row {
      display: flex;
      align-items: center;
      gap: var(--ana-space-1);
    }
    /* Always the same width, so the buttons stay below your finger. */
    .number {
      display: grid;
      place-items: center;
      overflow: hidden;
      min-width: 3ch;
      font: var(--ana-font-weight-semibold) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
      font-variant-numeric: tabular-nums;
    }
    :host([size='sm']) .number {
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
    }
    .number > * {
      grid-area: 1 / 1;
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** @ignore */
    this.internals = this.attachInternals();
    /** What the number is about, like "How many: Notebook". Only screen readers say it. Always needed. */
    this.label = '';
    /** The number. */
    this.value = 1;
    /** The lowest number. */
    this.min = 1;
    /** The highest number. */
    this.max = 9;
    /** At the lowest number, the button for one less becomes a bin. For a list where you can also take something out, like a cart. */
    this.removable = false;
    /**
     * Height of the buttons.
     * @type {'sm' | 'md'}
     */
    this.size = 'md';
    /** Key used when the form is sent. */
    this.name = '';
    /** Blocks both buttons. */
    this.disabled = false;
  }

  firstUpdated() {
    /** @ignore */
    this.startValue = this.value;
  }

  updated(changed) {
    if (!changed.has('value')) return;
    this.internals.setFormValue(String(this.value));
    const before = changed.get('value');
    if (before !== undefined) this.roll(before);
  }

  /** @private */
  formResetCallback() {
    this.value = this.startValue;
  }

  /** The numbers roll like in an old counter: up for more, and down for less.
   * @private */
  roll(before) {
    if (lessMotion.matches) return;
    const box = this.renderRoot.querySelector('.number');
    const up = this.value > before ? 1 : -1;
    // Someone can press faster than it moves, so there is never more than one old number.
    box.querySelector('.old')?.remove();
    const old = Object.assign(document.createElement('span'), { className: 'old', ariaHidden: 'true', textContent: before });
    box.append(old);
    old.animate({ translate: ['0', `0 ${-up * 100}%`], opacity: [1, 0] }, movement(this)).finished.finally(() => old.remove());
    box.firstElementChild.animate({ translate: [`0 ${up * 100}%`, '0'], opacity: [0, 1] }, movement(this));
  }

  /** @private */
  async change(by) {
    this.value = Math.min(this.max, Math.max(this.min, this.value + by));
    this.dispatchEvent(new Event('change', { bubbles: true }));
    await this.updateComplete;
    // A button that you cannot press anymore loses the focus, so it goes to the other one.
    const stuck = by > 0 ? this.value >= this.max : this.value <= this.min && !this.removable;
    if (stuck && this.isConnected) this.renderRoot.querySelector(by > 0 ? '.less' : '.more').focus();
  }

  render() {
    const last = this.value <= this.min;
    const bin = last && this.removable;
    return html`
      <div class="row" role="group" aria-label=${this.label || nothing}>
        <ana-button
          class="less"
          variant="secondary"
          size=${this.size}
          icon=${bin ? 'delete' : 'less'}
          icon-only
          ?disabled=${this.isDisabled || (last && !this.removable)}
          @click=${() => (bin ? this.dispatchEvent(new Event('remove', { bubbles: true })) : this.change(-1))}
          >${bin ? this.language.words.takeItOut : this.language.words.less}</ana-button
        >
        <div class="number" role="status"><span>${this.value}</span></div>
        <ana-button class="more" variant="secondary" size=${this.size} icon="add" icon-only ?disabled=${this.isDisabled || this.value >= this.max} @click=${() => this.change(1)}
          >${this.language.words.add}</ana-button
        >
      </div>
    `;
  }
}

customElements.define('ana-quantity', AnaQuantity);
