import { LitElement, css, html } from 'lit';
import '../icon/ana-icon.js';

/**
 * One page in an `ana-breadcrumb`.
 *
 * @element ana-breadcrumb-item
 * @rule The `label` MUST be the same as the title of that page. It MAY be shorter if the title is long.
 * @keyboard Enter - Opens the page. The last item is not a link.
 */
export class AnaBreadcrumbItem extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    href: {},
    /** @ignore */
    place: { reflect: true },
  };

  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--ana-space-2);
      min-width: 0;
    }
    a {
      display: inline-flex;
      align-items: center;
      gap: var(--ana-space-1);
      border-radius: var(--ana-radius-sm);
      color: inherit;
      text-decoration: underline;
      text-decoration-color: transparent;
      text-decoration-thickness: 1px;
      text-underline-offset: 0.25em;
      -webkit-tap-highlight-color: transparent;
    }
    a:hover {
      color: var(--ana-color-text-default);
      text-decoration-color: currentColor;
    }
    a:focus-visible {
      outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
      outline-offset: 2px;
    }
    /* A finger needs more room than the text shows. */
    @media (pointer: coarse) {
      a {
        padding-block: var(--ana-space-2);
        margin-block: calc(-1 * var(--ana-space-2));
      }
    }
    span {
      color: var(--ana-color-text-default);
    }
    .back {
      display: none;
    }
    :host([place='here']) .next {
      display: none;
    }
    /* No room for all of it. The way back is what people need most. */
    @container (max-width: 479px) {
      :host(:not([place='above'])),
      .next {
        display: none;
      }
      .back {
        display: inline-block;
      }
      a {
        color: var(--ana-color-text-default);
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      a {
        transition-property: color, text-decoration-color;
        transition-duration: var(--ana-motion-duration-move);
        transition-timing-function: var(--ana-motion-easing-out);
      }
    }
  `;

  constructor() {
    super();
    /** The name of the page. */
    this.label = '';
    /** Address of the page. Leave it out for the page you are on. */
    this.href = '';
    /** @ignore */
    this.place = '';
    /** @ignore */
    this.internals = this.attachInternals();
    this.internals.role = 'listitem';
  }

  render() {
    return this.href
      ? html`<a href=${this.href}><ana-icon class="back" icon="back" size="sm"></ana-icon>${this.label}</a
          ><ana-icon class="next" icon="next" size="sm"></ana-icon>`
      : html`<span aria-current="page">${this.label}</span>`;
  }
}

customElements.define('ana-breadcrumb-item', AnaBreadcrumbItem);
