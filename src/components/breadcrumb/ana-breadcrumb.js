import { LitElement, css, html } from 'lit';
import './ana-breadcrumb-item.js';
import { Language } from '../words.js';

/**
 * Shows where a page is in the site, and the way back up. The last item is the page you are on.
 * On a narrow screen, only the way back to the page above it stays.
 *
 * @element ana-breadcrumb
 * @slot - The pages, from the top of the site to this one. Each one is an `ana-breadcrumb-item`.
 * @rule It MUST be above the title of the page, and there MUST NOT be more than one.
 * @rule The last item MUST be this page, without an `href`. All others MUST have one.
 * @rule It MUST NOT be for steps that have an order, like paying. Use `ana-stepper` for that.
 * @rule It MUST NOT be on a page with an `ana-stepper`. Then there are two rows of names that both say where you are.
 * @rule It SHOULD NOT be on a page that is directly in the menu, because there is nothing above it.
 * @instead ana-stepper - It is a task with an order.
 * @keyboard Tab - Moves to the next link. The page you are on is not a link, so it is skipped.
 * @keyboard Enter - Opens the link.
 */
export class AnaBreadcrumb extends LitElement {
  static properties = {
    label: {},
  };

  static styles = css`
    :host {
      display: block;
      container-type: inline-size;
      color: var(--ana-color-text-muted);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
    div {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ana-space-1) var(--ana-space-2);
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** What a screen reader calls it. Without it, that is "Breadcrumb" in the language of the page. */
    this.label = '';
  }

  /** @private */
  place() {
    const items = [...this.querySelectorAll(':scope > ana-breadcrumb-item')];
    items.forEach((item, index) => {
      item.place = index === items.length - 1 ? 'here' : index === items.length - 2 ? 'above' : 'higher';
    });
  }

  render() {
    return html`<nav aria-label=${this.label || this.language.words.breadcrumb}><div role="list"><slot @slotchange=${this.place}></slot></div></nav>`;
  }
}

customElements.define('ana-breadcrumb', AnaBreadcrumb);
