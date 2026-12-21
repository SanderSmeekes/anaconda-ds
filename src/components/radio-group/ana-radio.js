import { LitElement } from 'lit';

/**
 * One option in an ana-radio-group. It does nothing on its own.
 *
 * @element ana-radio
 * @keyboard none - The keys belong to the group. A disabled option is skipped.
 */
export class AnaRadio extends LitElement {
  static properties = {
    label: {},
    help: {},
    value: {},
    disabled: { type: Boolean, reflect: true },
  };

  constructor() {
    super();
    /** Name of the option. Always needed. */
    this.label = '';
    /** Extra help under the label. */
    this.help = '';
    /** What the form sends when this option is chosen. */
    this.value = '';
    /** Blocks only this option. */
    this.disabled = false;
  }

  updated() {
    // The group draws the options, because browsers only connect radios that are in the same place.
    this.closest('ana-radio-group')?.requestUpdate();
  }
}

customElements.define('ana-radio', AnaRadio);
