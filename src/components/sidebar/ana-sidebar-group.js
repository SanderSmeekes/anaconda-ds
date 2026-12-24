import { LitElement, css, html } from 'lit';

/**
 * A few links in an `ana-sidebar` that belong together, with a name above them.
 *
 * @element ana-sidebar-group
 * @slot - Two or more `ana-sidebar-item` elements.
 * @rule The `label` MUST say what the links have in common, in one to three words.
 * @rule It MUST NOT be in another group. If a site needs that, a page SHOULD show the deeper links.
 * @keyboard none - The name is only text. The keyboard goes to the links in the group.
 */
export class AnaSidebarGroup extends LitElement {
  static properties = {
    label: {},
  };

  static styles = css`
    :host {
      display: block;
    }
    :host(:not(:first-child)) {
      margin-block-start: var(--ana-space-4);
    }
    .label {
      padding: var(--ana-space-2) var(--ana-space-3);
      color: var(--ana-color-text-muted);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
    .links {
      display: grid;
      gap: var(--ana-space-1);
    }
  `;

  constructor() {
    super();
    /** The name above the links, like "Drawings". */
    this.label = '';
    /** @ignore */
    this.internals = this.attachInternals();
    this.internals.role = 'listitem';
  }

  render() {
    return html`
      <div class="label" id="label">${this.label}</div>
      <div class="links" role="list" aria-labelledby="label"><slot></slot></div>
    `;
  }
}

customElements.define('ana-sidebar-group', AnaSidebarGroup);
