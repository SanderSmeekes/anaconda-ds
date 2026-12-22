import { LitElement } from 'lit';

/**
 * What every part of a form shares. A page can turn off one part with `disabled`, or many at once with `<fieldset disabled>`.
 * In the styles, use `:host(:disabled)`. That is true for both.
 */
export class FormControl extends LitElement {
  /** @ignore */
  static formAssociated = true;

  static properties = {
    /** @ignore */
    blocked: { state: true },
  };

  constructor() {
    super();
    /** Turned off by a fieldset around it.
     * @ignore */
    this.blocked = false;
  }

  /** @private */
  formDisabledCallback(isDisabled) {
    this.blocked = isDisabled;
  }

  /** @private */
  get isDisabled() {
    return Boolean(this.disabled || this.blocked);
  }
}
