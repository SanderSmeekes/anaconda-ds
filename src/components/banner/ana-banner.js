import { tint } from '../gloss-styles.js';
import { LitElement, css, html } from 'lit';

/**
 * Tells something about the whole page or section, like an offer or a problem. It stays until the page changes.
 *
 * @element ana-banner
 * @slot - The message, in one or two short sentences.
 * @slot actions - At most one or two buttons or links that belong to the message.
 * @instead ana-toast - It says that something worked, and it can go away by itself.
 * @instead ana-modal - Someone has to answer before they can go on.
 * @instead ana-badge - One or two words are enough.
 * @never A button in it with another variant than `text` - The colours do not fit.
 * @keyboard none - A banner is not a control, so the keyboard skips it. It only stops at the buttons in `actions`.
 * @rule The text MUST say what it means, not only the colour.
 * @rule It MUST NOT ask for an answer before someone can go on. Use ana-modal for that.
 * @rule A button in it MUST be `variant="text"`, because another one does not fit with the colour of the message. To go to another page, use a link.
 * @rule A message about one card SHOULD be in that card. A message about the whole page goes at the top.
 */
export class AnaBanner extends LitElement {
  static properties = {
    tone: { reflect: true },
  };

  static styles = css`
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--ana-space-1) var(--ana-space-4);
      box-sizing: border-box;
      padding: var(--ana-space-4);
      /* On a phone the text takes a few lines, so it is never a pill. */
      border-radius: var(--ana-radius-tall);
      background-color: var(--ana-color-feedback-neutral-background);
      color: var(--ana-color-feedback-neutral-text);
      ${tint}
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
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
    .message {
      /* On a phone, the action goes below the text. */
      flex: 1 1 260px;
      text-wrap: pretty;
    }
    ::slotted(p) {
      margin: 0;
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

  constructor() {
    super();
    /**
     * The meaning of the message. The text must say it too, not only the colour.
     * @type {'neutral' | 'info' | 'positive' | 'warning' | 'critical'}
     */
    this.tone = 'neutral';
  }

  /** @private */
  handleActions(event) {
    // Without actions, the row would still leave a gap.
    event.target.hidden = event.target.assignedElements().length === 0;
  }

  render() {
    return html`
      <div class="message"><slot></slot></div>
      <slot name="actions" hidden @slotchange=${this.handleActions}></slot>
    `;
  }
}

customElements.define('ana-banner', AnaBanner);
