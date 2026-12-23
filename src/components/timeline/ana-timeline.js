import { LitElement, css, html, nothing } from 'lit';
import './ana-timeline-item.js';

/**
 * Things that happened one after the other, like short news or what changed in a project. A line connects them.
 *
 * @element ana-timeline
 * @slot - The moments, each an `ana-timeline-item`.
 * @rule It MUST have one order: the newest first for news, or the oldest first for a history.
 * @rule It MUST NOT be for steps that someone still has to do. Use a vertical `ana-stepper` for that.
 * @rule It SHOULD have 3 to 8 items. For more, link to a page with all of them.
 * @instead ana-stepper - Someone still has to do it, in one order.
 * @keyboard none - A timeline is not a control. The keyboard only stops at the links in it.
 */
export class AnaTimeline extends LitElement {
  static properties = {
    label: {},
  };

  static styles = css`
    :host {
      display: block;
    }
  `;

  constructor() {
    super();
    /** What it is about, like "Short news". Only screen readers say it. You do not need it if there is a heading above it. */
    this.label = '';
  }

  render() {
    return html`<div role="list" aria-label=${this.label || nothing}><slot></slot></div>`;
  }
}

customElements.define('ana-timeline', AnaTimeline);
