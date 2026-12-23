import { lift, shine, well } from '../gloss-styles.js';
import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { focusRing } from '../focus-styles.js';

/**
 * Turns one setting on or off. The change works right away.
 *
 * @element ana-switch
 * @fires change - When the switch is turned on or off. Read `checked`.
 * @rule It MUST NOT be in a form with a save button.
 * @rule A page with switches MUST NOT have one save button for the whole page.
 * @rule An explanation SHOULD be in `help`, not in loose text next to it.
 * @rule In a list of settings, it SHOULD have `placement="end"`.
 * @instead ana-checkbox - It only counts after someone saves the form.
 * @instead ana-button - It does something once.
 * @keyboard Tab - Moves to the switch. A disabled switch is skipped.
 * @keyboard Space - Turns the switch on or off.
 * @keyboard Enter - Turns the switch on or off.
 */
export class AnaSwitch extends FormControl {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    help: {},
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    placement: { reflect: true },
    name: { reflect: true },
  };

  static styles = css`
    :host {
      --side: 1;
      display: inline-block;
    }
    :host(:dir(rtl)) {
      --side: -1;
    }
    button {
      display: inline-grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      column-gap: var(--ana-space-3);
      min-height: var(--ana-size-control-md);
      /* Keeps the first line in the middle, also when there is help under it. */
      padding: calc((var(--ana-size-control-md) - var(--ana-font-line-height-md)) / 2) 0;
      border: 0;
      border-radius: var(--ana-radius-sm);
      background: transparent;
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
      text-align: start;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible {
      ${focusRing}
    }
    .help {
      grid-column: 2;
      color: var(--ana-color-text-muted);
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
    }
    .track {
      box-sizing: border-box;
      width: 44px;
      height: 24px;
      padding: 3px;
      border: var(--ana-border-width-default) solid var(--ana-color-border-strong);
      border-radius: var(--ana-radius-full);
      --fill: var(--ana-color-surface-default);
      ${well}
    }
    /* For a list of settings, so all switches are below each other on the right. */
    :host([placement='end']) {
      display: block;
    }
    :host([placement='end']) button {
      display: grid;
      grid-template-columns: 1fr auto;
      width: 100%;
    }
    :host([placement='end']) .track {
      grid-area: 1 / 2 / span 2;
    }
    :host([placement='end']) .help {
      grid-column: 1;
    }
    .thumb {
      display: block;
      width: 16px;
      height: 16px;
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-border-strong);
      box-shadow: ${lift};
    }
    :host([checked]) .track {
      border-color: var(--ana-color-selected-default);
      --fill: var(--ana-color-selected-default);
      ${shine}
    }
    :host([checked]) .thumb {
      background: var(--ana-color-selected-mark);
      transform: translateX(calc(var(--side) * 20px));
    }
    /* The thumb gets longer while you hold it, to the side where it goes. */
    button:active:not(:disabled) .thumb {
      width: 20px;
    }
    :host([checked]) button:active:not(:disabled) .thumb {
      transform: translateX(calc(var(--side) * 16px));
    }
    :host(:disabled) button {
      color: var(--ana-color-action-disabled-text);
      cursor: not-allowed;
    }
    :host(:disabled) .track {
      border-color: var(--ana-color-border-default);
      background: var(--ana-color-action-disabled-default);
      box-shadow: none;
    }
    :host(:disabled) .thumb {
      background: var(--ana-color-action-disabled-text);
    }
    @media (prefers-reduced-motion: no-preference) {
      .thumb {
        transition-property: transform, width;
        transition-duration: var(--ana-motion-duration-move);
        transition-timing-function: var(--ana-motion-easing-out);
      }
    }
    /* High contrast: the browser takes our colours away, so what is on gets a colour of the system. */
    @media (forced-colors: active) {
      .thumb {
        background: CanvasText;
      }
      :host([checked]) .track {
        border-color: Highlight;
        background: Highlight;
      }
      :host([checked]) .thumb {
        background: HighlightText;
      }
      :host(:disabled) .track {
        border-color: GrayText;
        background: Canvas;
      }
      :host(:disabled) .thumb {
        background: GrayText;
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.internals = this.attachInternals();
    /** Name of the setting. Say what is on, like "Email updates". */
    this.label = '';
    /** Extra help under the label, like when it happens. */
    this.help = '';
    /** Whether the setting is on. */
    this.checked = false;
    /** Blocks the switch. */
    this.disabled = false;
    /**
     * Side of the switch: before the label, or at the end of the row. Use `end` for a list of settings in a card.
     * @type {'start' | 'end'}
     */
    this.placement = 'start';
    /** Key used when the form is sent. */
    this.name = '';
  }

  firstUpdated() {
    /** @ignore */
    this.startChecked = this.checked;
  }

  updated(changed) {
    if (changed.has('checked')) this.internals.setFormValue(this.checked ? 'on' : null);
  }

  /** @private */
  formResetCallback() {
    this.checked = this.startChecked;
  }

  /** @private */
  handleClick() {
    this.checked = !this.checked;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  render() {
    return html`
      <button
        type="button"
        role="switch"
        aria-labelledby="label"
        aria-describedby=${this.help ? 'help' : nothing}
        aria-checked=${this.checked ? 'true' : 'false'}
        ?disabled=${this.isDisabled}
        @click=${this.handleClick}
      >
        <span class="track"><span class="thumb"></span></span>
        <span id="label">${this.label}</span>
        ${this.help ? html`<span id="help" class="help">${this.help}</span>` : nothing}
      </button>
    `;
  }
}

customElements.define('ana-switch', AnaSwitch);
