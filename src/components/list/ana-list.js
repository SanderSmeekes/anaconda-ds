import { LitElement, css, html } from 'lit';
import './ana-list-item.js';

/**
 * Rows of the same kind, with a line between them. A row is an `ana-list-item`, or a control like `ana-switch`.
 *
 * @element ana-list
 * @slot - The rows.
 * @rule It SHOULD hold rows of the same kind, like settings or people.
 * @rule It MUST NOT get your own lines or space between the rows. To separate two parts that are not rows, use `<hr class="ana-divider">`.
 * @instead ana-table - People compare the rows, or each row has three or more facts.
 * @instead ana-bento - It is the first look at a site, and every part shows something else.
 * @instead ana-facts - It is about one thing, with a name and a fact in each row.
 * @keyboard none - A list is not a control. The keyboard only stops at the controls in the rows.
 */
export class AnaList extends LitElement {
  static styles = css`
    :host {
      display: grid;
    }
    ::slotted(*) {
      padding-block: var(--ana-space-4);
    }
    ::slotted(:first-child) {
      padding-block-start: 0;
    }
    ::slotted(:last-child) {
      padding-block-end: 0;
    }
    ::slotted(:not(:first-child)) {
      border-block-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define('ana-list', AnaList);
