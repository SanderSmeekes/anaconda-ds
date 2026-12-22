import { LitElement, css, html, nothing } from 'lit';
import '../icon/ana-icon.js';

/**
 * One item in an `ana-accordion`: a title that is always there, and content that opens below it.
 *
 * @element ana-accordion-item
 * @slot heading - The title. Use a real heading element with the right level, like h3.
 * @slot start - Something small before the title, like an `ana-icon` or an `ana-avatar`.
 * @slot end - A badge, a number or both, at the end of the row. You also see it when the item is closed.
 * @slot - What you see when it is open.
 * @fires toggle - When it opens or closes. Read `open`.
 * @rule The title MUST say what is inside, so people know it before they open it.
 * @rule The title, `start` and `end` MUST NOT hold a link or a button, because the whole title is already something you press.
 * @keyboard Tab - Moves to the title. If the item is open, the next Tab goes to the controls in it.
 * @keyboard Enter or Space - Opens or closes the item. Focus stays on the title.
 */
export class AnaAccordionItem extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    help: {},
    open: { type: Boolean, reflect: true },
  };

  static styles = css`
    :host {
      display: block;
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    summary {
      display: flex;
      align-items: center;
      gap: var(--ana-space-3);
      padding: var(--item-space-block) var(--item-space);
      border-radius: var(--item-radius);
      list-style: none;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    summary::-webkit-details-marker {
      display: none;
    }
    summary:focus-visible {
      outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
      outline-offset: var(--item-ring);
    }
    .text {
      flex: 1;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    slot:is([name='start'], [name='end']) {
      display: flex;
      flex: none;
      align-items: center;
      gap: var(--ana-space-2);
    }
    slot[hidden] {
      display: none;
    }
    ::slotted([slot='heading']) {
      margin: 0;
      text-wrap: balance;
      font: var(--ana-font-weight-semibold) var(--item-heading-size) / var(--item-heading-line)
        var(--ana-font-family-body);
      letter-spacing: var(--item-heading-spacing);
    }
    .help {
      margin: 0;
      color: var(--ana-color-text-muted);
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
      text-wrap: pretty;
    }
    .icon {
      display: grid;
      flex: none;
      place-items: center;
      width: var(--ana-size-control-sm);
      height: var(--ana-size-control-sm);
      border-radius: var(--ana-radius-full);
      color: var(--ana-color-text-muted);
    }
    summary:hover .icon {
      background: var(--ana-color-action-secondary-default);
      color: var(--ana-color-action-secondary-text);
    }
    .content {
      display: flex;
      flex-direction: column;
      gap: var(--ana-space-4);
      padding: 0 var(--item-space) var(--item-space-end);
    }
    ::slotted(p) {
      margin: 0;
      text-wrap: pretty;
    }
    @media (prefers-reduced-motion: no-preference) {
      :host {
        interpolate-size: allow-keywords;
      }
      details::details-content {
        block-size: 0;
        overflow: clip;
        /* Room for the focus ring of a control at the edge. */
        overflow-clip-margin: var(--ana-space-1);
        opacity: 0;
        transition-property: block-size, opacity, content-visibility;
        transition-duration: var(--ana-motion-duration-exit);
        transition-timing-function: var(--ana-motion-easing-out);
        transition-behavior: allow-discrete;
      }
      details[open]::details-content {
        block-size: auto;
        opacity: 1;
        transition-duration: var(--ana-motion-duration-enter);
      }
      /* The text comes down with the panel. */
      .content {
        transform: translateY(calc(-1 * var(--ana-space-2)));
        transition: transform var(--ana-motion-duration-move) var(--ana-motion-easing-out);
      }
      details[open] .content {
        transform: none;
      }
    }
  `;

  constructor() {
    super();
    /** One short line below the title, like a date. You also see it when the item is closed. */
    this.help = '';
    /** Whether it is open. */
    this.open = false;
  }

  /** @private */
  handleSlot({ target }) {
    // An empty slot would still leave a gap before or after the title.
    target.hidden = target.assignedElements().length === 0;
  }

  /** @private */
  handleClick(event) {
    // The browser waits a moment before it says that it is open. Here, `open` is right at once.
    event.preventDefault();
    this.open = !this.open;
  }

  /** @private */
  handleToggle({ target }) {
    // The browser can also open it by itself, for example when someone searches on the page.
    this.open = target.open;
    this.dispatchEvent(new Event('toggle'));
  }

  render() {
    return html`
      <details ?open=${this.open} @toggle=${this.handleToggle}>
        <summary @click=${this.handleClick}>
          <slot name="start" hidden @slotchange=${this.handleSlot}></slot>
          <div class="text">
            <slot name="heading"></slot>
            ${this.help ? html`<p class="help">${this.help}</p>` : nothing}
          </div>
          <slot name="end" hidden @slotchange=${this.handleSlot}></slot>
          <span class="icon"><ana-icon icon=${this.open ? 'collapse' : 'open'}></ana-icon></span>
        </summary>
        <div class="content"><slot></slot></div>
      </details>
    `;
  }
}

customElements.define('ana-accordion-item', AnaAccordionItem);
