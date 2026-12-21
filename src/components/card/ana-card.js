import { LitElement, css, html } from 'lit';

/**
 * Groups content about one subject.
 *
 * @element ana-card
 * @slot - The content of the card.
 * @slot heading - The title. Use a real heading element, like h2.
 * @slot actions - Buttons at the bottom of the card.
 * @keyboard none - A card is not a control, so the keyboard skips it. It only stops at the controls inside.
 */
export class AnaCard extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--ana-space-4);
      box-sizing: border-box;
      padding: var(--ana-space-6);
      border: var(--ana-border-width-default) solid var(--ana-color-border-default);
      border-radius: var(--ana-radius-lg);
      background: var(--ana-color-surface-raised);
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    ::slotted([slot='heading']) {
      margin: 0;
      text-wrap: balance;
      font: var(--ana-font-weight-semibold) var(--ana-font-size-lg) / var(--ana-font-line-height-lg)
        var(--ana-font-family-body);
    }
    ::slotted(p) {
      margin: 0;
      text-wrap: pretty;
    }
    slot[name='actions'] {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ana-space-2);
    }
    [hidden] {
      display: none !important;
    }
  `;

  /** @private */
  handleActions(event) {
    // Without actions, the row would still leave a gap.
    event.target.hidden = event.target.assignedElements().length === 0;
  }

  render() {
    return html`
      <slot name="heading"></slot>
      <slot></slot>
      <slot name="actions" hidden @slotchange=${this.handleActions}></slot>
    `;
  }
}

customElements.define('ana-card', AnaCard);
