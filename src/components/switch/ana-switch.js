import { LitElement, css, html } from 'lit';

/**
 * Turns one setting on or off. The change works right away, without a save button.
 *
 * @element ana-switch
 * @fires change - When the switch is turned on or off. Read `checked`.
 * @keyboard Tab - Moves to the switch. A disabled switch is skipped.
 * @keyboard Space - Turns the switch on or off.
 * @keyboard Enter - Turns the switch on or off.
 */
export class AnaSwitch extends LitElement {
  /** @ignore */
  static formAssociated = true;

  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    name: { reflect: true },
  };

  static styles = css`
    :host {
      display: inline-block;
    }
    button {
      display: inline-flex;
      align-items: center;
      gap: var(--ana-space-3);
      min-height: var(--ana-size-control-md);
      padding: 0;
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
      outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
      outline-offset: 2px;
    }
    .track {
      flex: none;
      box-sizing: border-box;
      width: 44px;
      height: 24px;
      padding: 3px;
      border: var(--ana-border-width-default) solid var(--ana-color-border-strong);
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-surface-default);
    }
    .thumb {
      display: block;
      width: 16px;
      height: 16px;
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-border-strong);
    }
    :host([checked]) .track {
      border-color: var(--ana-color-action-primary-default);
      background: var(--ana-color-action-primary-default);
    }
    :host([checked]) .thumb {
      background: var(--ana-color-action-primary-text);
      transform: translateX(20px);
    }
    :host([disabled]) button {
      color: var(--ana-color-action-disabled-text);
      cursor: not-allowed;
    }
    :host([disabled]) .track {
      border-color: var(--ana-color-border-default);
      background: var(--ana-color-action-disabled-default);
    }
    :host([disabled]) .thumb {
      background: var(--ana-color-action-disabled-text);
    }
    @media (prefers-reduced-motion: no-preference) {
      .thumb {
        transition: transform var(--ana-motion-duration-move) var(--ana-motion-easing-out);
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.internals = this.attachInternals();
    /** Name of the setting. Say what is on, like "Email updates". */
    this.label = '';
    /** Whether the setting is on. */
    this.checked = false;
    /** Blocks the switch. */
    this.disabled = false;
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
        aria-checked=${this.checked ? 'true' : 'false'}
        ?disabled=${this.disabled}
        @click=${this.handleClick}
      >
        <span class="track"><span class="thumb"></span></span>
        <span>${this.label}</span>
      </button>
    `;
  }
}

customElements.define('ana-switch', AnaSwitch);
