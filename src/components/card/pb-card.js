import { LitElement, css, html } from 'lit';

/**
 * Groups content about one subject.
 *
 * @element pb-card
 * @slot - The content of the card.
 * @slot heading - The title. Use a real heading element, like h2.
 * @slot actions - Buttons at the bottom of the card.
 */
export class PbCard extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--pb-space-4);
      box-sizing: border-box;
      padding: var(--pb-space-6);
      border: var(--pb-border-width-default) solid var(--pb-color-border-default);
      border-radius: var(--pb-radius-lg);
      background: var(--pb-color-surface-raised);
      color: var(--pb-color-text-default);
      font: var(--pb-font-weight-regular) var(--pb-font-size-md) / var(--pb-font-line-height-md)
        var(--pb-font-family-body);
    }
    ::slotted([slot='heading']) {
      margin: 0;
      text-wrap: balance;
      font: var(--pb-font-weight-semibold) var(--pb-font-size-lg) / var(--pb-font-line-height-lg)
        var(--pb-font-family-body);
    }
    ::slotted(p) {
      margin: 0;
      text-wrap: pretty;
    }
    slot[name='actions'] {
      display: flex;
      flex-wrap: wrap;
      gap: var(--pb-space-2);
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

customElements.define('pb-card', PbCard);
