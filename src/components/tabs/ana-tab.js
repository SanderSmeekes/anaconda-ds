import { LitElement, css, html } from 'lit';

/**
 * One view in `ana-tabs`. The `label` is what you see in the row, and the content is what you see when it is open.
 *
 * @element ana-tab
 * @slot - The content of this view.
 * @rule The `label` MUST be one or two words, or a short date.
 * @keyboard Tab - Goes to the controls in the open view. The keys for the row are on `ana-tabs`.
 */
export class AnaTab extends LitElement {
  static properties = {
    label: {},
    open: { type: Boolean, reflect: true },
  };

  static styles = css`
    :host {
      display: block;
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    :host(:not([open])) {
      display: none;
    }
    ::slotted(p) {
      margin: 0;
      text-wrap: pretty;
    }
  `;

  constructor() {
    super();
    /** The name of the view, in the row of tabs. */
    this.label = '';
    /** Whether you see this view. Opening one closes the others. */
    this.open = false;
    /** @ignore */
    this.internals = this.attachInternals();
    this.internals.role = 'tabpanel';
  }

  updated(changed) {
    if (changed.has('label')) this.internals.ariaLabel = this.label;
    this.closest('ana-tabs')?.tabChanged(this, changed);
  }

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define('ana-tab', AnaTab);
