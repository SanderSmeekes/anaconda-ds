import { LitElement, css, html } from 'lit';

/**
 * Turns one setting on or off. The change works right away, without a save button.
 *
 * @element pb-switch
 * @fires change - When the switch is turned on or off. Read `checked`.
 */
export class PbSwitch extends LitElement {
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
      gap: var(--pb-space-3);
      min-height: var(--pb-size-control-md);
      padding: 0;
      border: 0;
      border-radius: var(--pb-radius-sm);
      background: transparent;
      color: var(--pb-color-text-default);
      font: var(--pb-font-weight-regular) var(--pb-font-size-md) / var(--pb-font-line-height-md)
        var(--pb-font-family-body);
      text-align: start;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible {
      outline: var(--pb-border-width-focus) solid var(--pb-color-border-focus);
      outline-offset: 2px;
    }
    .track {
      flex: none;
      box-sizing: border-box;
      width: 44px;
      height: 24px;
      padding: 3px;
      border: var(--pb-border-width-default) solid var(--pb-color-border-strong);
      border-radius: var(--pb-radius-full);
      background: var(--pb-color-surface-default);
    }
    .thumb {
      display: block;
      width: 16px;
      height: 16px;
      border-radius: var(--pb-radius-full);
      background: var(--pb-color-border-strong);
    }
    :host([checked]) .track {
      border-color: var(--pb-color-action-primary-default);
      background: var(--pb-color-action-primary-default);
    }
    :host([checked]) .thumb {
      background: var(--pb-color-action-primary-text);
      transform: translateX(20px);
    }
    :host([disabled]) button {
      color: var(--pb-color-action-disabled-text);
      cursor: not-allowed;
    }
    :host([disabled]) .track {
      border-color: var(--pb-color-border-default);
      background: var(--pb-color-action-disabled-default);
    }
    :host([disabled]) .thumb {
      background: var(--pb-color-action-disabled-text);
    }
    @media (prefers-reduced-motion: no-preference) {
      .thumb {
        transition: transform var(--pb-motion-duration-move) var(--pb-motion-easing-out);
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

customElements.define('pb-switch', PbSwitch);
