import { LitElement } from 'lit';

/**
 * One option in an `ana-filter`. It does nothing on its own.
 *
 * @element ana-filter-option
 * @rule The `label` MUST be one or two words.
 * @keyboard none - The keys belong to the filter.
 */
export class AnaFilterOption extends LitElement {
  static properties = {
    label: {},
    value: {},
    count: {},
  };

  constructor() {
    super();
    /** Name of the option. Always needed. */
    this.label = '';
    /** What you find in the `value` of the filter when this option is on. */
    this.value = '';
    /** How many results it has. Leave it out if you do not know. */
    this.count = '';
  }

  updated() {
    this.closest('ana-filter')?.requestUpdate();
  }
}

customElements.define('ana-filter-option', AnaFilterOption);
