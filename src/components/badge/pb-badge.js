import { LitElement, css, html } from 'lit';

/**
 * Shows a short status. It is not interactive.
 *
 * @element pb-badge
 * @slot - The status, in one or two words.
 */
export class PbBadge extends LitElement {
  static properties = {
    tone: { reflect: true },
  };

  static styles = css`
    :host {
      display: inline-block;
      padding: 2px var(--pb-space-2);
      border-radius: var(--pb-radius-sm);
      background: var(--pb-color-feedback-neutral-background);
      color: var(--pb-color-feedback-neutral-text);
      font: var(--pb-font-weight-semibold) var(--pb-font-size-sm) / var(--pb-font-line-height-sm)
        var(--pb-font-family-body);
    }
    :host([tone='info']) {
      background: var(--pb-color-feedback-info-background);
      color: var(--pb-color-feedback-info-text);
    }
    :host([tone='positive']) {
      background: var(--pb-color-feedback-positive-background);
      color: var(--pb-color-feedback-positive-text);
    }
    :host([tone='critical']) {
      background: var(--pb-color-feedback-critical-background);
      color: var(--pb-color-feedback-critical-text);
    }
  `;

  constructor() {
    super();
    /**
     * The meaning of the status. The text must say it too, not only the colour.
     * @type {'neutral' | 'info' | 'positive' | 'critical'}
     */
    this.tone = 'neutral';
  }

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define('pb-badge', PbBadge);
