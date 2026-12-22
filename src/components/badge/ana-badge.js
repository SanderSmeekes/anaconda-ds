import { tint } from '../gloss-styles.js';
import { LitElement, css, html } from 'lit';

/**
 * Shows a short status. It is not interactive.
 *
 * @element ana-badge
 * @slot - The status, in one or two words.
 * @keyboard none - A badge is not a control, so the keyboard skips it.
 */
export class AnaBadge extends LitElement {
  static properties = {
    tone: { reflect: true },
  };

  static styles = css`
    :host {
      display: inline-block;
      padding: 2px var(--ana-space-2);
      border-radius: var(--ana-radius-sm);
      background-color: var(--ana-color-feedback-neutral-background);
      color: var(--ana-color-feedback-neutral-text);
      ${tint}
      font: var(--ana-font-weight-semibold) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
    :host([hidden]) {
      display: none;
    }
    :host([tone='info']) {
      background-color: var(--ana-color-feedback-info-background);
      color: var(--ana-color-feedback-info-text);
    }
    :host([tone='positive']) {
      background-color: var(--ana-color-feedback-positive-background);
      color: var(--ana-color-feedback-positive-text);
    }
    :host([tone='warning']) {
      background-color: var(--ana-color-feedback-warning-background);
      color: var(--ana-color-feedback-warning-text);
    }
    :host([tone='critical']) {
      background-color: var(--ana-color-feedback-critical-background);
      color: var(--ana-color-feedback-critical-text);
    }
  `;

  constructor() {
    super();
    /**
     * The meaning of the status. The text must say it too, not only the colour.
     * @type {'neutral' | 'info' | 'positive' | 'warning' | 'critical'}
     */
    this.tone = 'neutral';
  }

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define('ana-badge', AnaBadge);
