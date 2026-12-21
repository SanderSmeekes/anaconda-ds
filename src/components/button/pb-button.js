import { LitElement, css, html } from 'lit';

// Safari on iPhone only shows the pressed state when something listens for touches.
const allowPress = { handleEvent() {}, passive: true };

/**
 * Starts an action. Use one primary button per section.
 *
 * @element pb-button
 * @slot - The label. Start with a verb, like "Save changes".
 */
export class PbButton extends LitElement {
  /** @ignore */
  static formAssociated = true;

  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    variant: { reflect: true },
    size: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    type: {},
  };

  static styles = css`
    :host {
      display: inline-block;
    }
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      width: 100%;
      min-height: var(--pb-size-control-md);
      padding: 0 var(--pb-space-4);
      border: 0;
      border-radius: var(--pb-radius-md);
      background: var(--pb-color-action-primary-default);
      color: var(--pb-color-action-primary-text);
      font: var(--pb-font-weight-semibold) var(--pb-font-size-md) / var(--pb-font-line-height-md)
        var(--pb-font-family-body);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    button:hover {
      background: var(--pb-color-action-primary-hover);
    }
    button:focus-visible {
      outline: var(--pb-border-width-focus) solid var(--pb-color-border-focus);
      outline-offset: 2px;
    }

    :host([variant='secondary']) button {
      background: var(--pb-color-action-secondary-default);
      color: var(--pb-color-action-secondary-text);
    }
    :host([variant='secondary']) button:hover {
      background: var(--pb-color-action-secondary-hover);
    }

    :host([variant='ghost']) button {
      background: transparent;
      color: var(--pb-color-text-default);
    }
    :host([variant='ghost']) button:hover {
      background: var(--pb-color-action-secondary-default);
    }

    :host([size='sm']) button {
      min-height: var(--pb-size-control-sm);
      padding: 0 var(--pb-space-3);
      font-size: var(--pb-font-size-sm);
      line-height: var(--pb-font-line-height-sm);
    }

    :host([disabled]) button:disabled {
      background: var(--pb-color-action-disabled-default);
      color: var(--pb-color-action-disabled-text);
      cursor: not-allowed;
    }
    :host([variant='ghost']) button:disabled {
      background: transparent;
    }

    /* Only the press moves. Hover stays instant. */
    @media (prefers-reduced-motion: no-preference) {
      button {
        transition: transform var(--pb-motion-duration-press) var(--pb-motion-easing-out);
      }
      button:active:not(:disabled) {
        transform: scale(var(--pb-motion-scale-press));
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.internals = this.attachInternals();
    /**
     * How much attention the button asks for.
     * @type {'primary' | 'secondary' | 'ghost'}
     */
    this.variant = 'primary';
    /**
     * Height of the button.
     * @type {'sm' | 'md'}
     */
    this.size = 'md';
    /** Blocks the action. */
    this.disabled = false;
    /**
     * What the button does inside a form.
     * @type {'button' | 'submit' | 'reset'}
     */
    this.type = 'button';
  }

  /** @private */
  handleClick() {
    // A button in a shadow root cannot reach the form by itself.
    if (this.type === 'submit') this.internals.form?.requestSubmit();
    if (this.type === 'reset') this.internals.form?.reset();
  }

  render() {
    return html`
      <button type="button" ?disabled=${this.disabled} @click=${this.handleClick} @touchstart=${allowPress}>
        <slot></slot>
      </button>
    `;
  }
}

customElements.define('pb-button', PbButton);
