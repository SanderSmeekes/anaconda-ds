import { LitElement, css, html } from 'lit';

/**
 * One row in an `ana-list`: something at the start, the text, and something at the end.
 *
 * @element ana-list-item
 * @slot start - Something small before the text, like an `ana-avatar` or an `ana-icon`.
 * @slot - The text. Most of the time one line, or two with the second line in `ana-text-sm-regular`.
 * @slot end - A button, a link, a badge or a number, after the text.
 * @rule The whole row MUST NOT be something you can press. Put a button or a link in `end`.
 * @rule It SHOULD have at most one button in `end`.
 * @rule More than two lines MUST be about the same thing, like what someone chose or how many are in the cart. Then the picture stays at the top.
 * @keyboard none - A row is not a control. The keyboard only stops at the controls in it.
 */
export class AnaListItem extends LitElement {
  static styles = css`
    :host {
      display: flex;
      align-items: center;
      gap: var(--ana-space-3);
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    .text {
      flex: 1;
      min-width: 0;
      /* A long email address breaks, so it never pushes the end of the row off the card. */
      overflow-wrap: anywhere;
    }
    ::slotted(*) {
      margin: 0;
    }
    slot[name] {
      display: flex;
      flex: none;
      align-items: center;
      gap: var(--ana-space-2);
    }
    /* In the middle of a low row, and next to the first two lines of a high one. */
    slot[name='start'] {
      align-self: stretch;
      min-height: min-content;
      max-height: calc(var(--ana-font-line-height-md) + var(--ana-font-line-height-sm));
    }
    slot[name][hidden] {
      display: none;
    }
  `;

  /** @private */
  handleSlot(event) {
    // An empty slot would still leave a gap before or after the text.
    event.target.hidden = event.target.assignedElements().length === 0;
  }

  render() {
    return html`
      <slot name="start" hidden @slotchange=${this.handleSlot}></slot>
      <div class="text"><slot></slot></div>
      <slot name="end" hidden @slotchange=${this.handleSlot}></slot>
    `;
  }
}

customElements.define('ana-list-item', AnaListItem);
