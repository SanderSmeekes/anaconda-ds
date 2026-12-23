import { LitElement, html } from 'lit';

/**
 * One name with its fact, in `ana-facts`. It does nothing on its own.
 *
 * @element ana-fact
 * @slot - The fact, like a time or an amount.
 * @keyboard none - It is only something to read.
 */
export class AnaFact extends LitElement {
  static properties = {
    label: {},
    total: { type: Boolean, reflect: true },
  };

  constructor() {
    super();
    /** The name of the fact, like "Open". Always needed. */
    this.label = '';
    /** The last row, that adds up the others, like what someone pays. */
    this.total = false;
  }

  updated() {
    // The list draws the names, because a name and its fact have to be in the same place for a screen reader.
    this.closest('ana-facts')?.requestUpdate();
  }

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define('ana-fact', AnaFact);
