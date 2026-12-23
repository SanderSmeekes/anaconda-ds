import { LitElement, css, html } from 'lit';
import './ana-fact.js';

/**
 * A few facts about one thing, with the name on the left and the fact on the right, like an address, a date or what someone pays.
 * A screen reader says the name and the fact together.
 *
 * @element ana-facts
 * @slot - The facts. Each one is an `ana-fact`.
 * @rule It MUST be about one thing. To compare more things, use `ana-table`.
 * @rule The `label` of a fact SHOULD be one to three words. The fact itself SHOULD fit on one or two lines.
 * @rule A fact MUST NOT have a button or a link in it. For rows that someone can change, use `ana-list` with a link in `end`.
 * @rule `total` MUST only be on the last fact.
 * @instead ana-table - You compare more things.
 * @instead ana-list - The rows have a link or a button.
 * @never `total` on more than one `ana-fact` - Only the last row adds up the others.
 * @keyboard none - It is only something to read.
 */
export class AnaFacts extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, slotAssignment: 'manual' };

  static styles = css`
    :host {
      display: block;
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    dl,
    dd {
      margin: 0;
    }
    .row {
      display: flex;
      justify-content: space-between;
      gap: var(--ana-space-4);
      padding-block: var(--ana-space-3);
    }
    .row:first-child {
      padding-block-start: 0;
    }
    .row:last-child {
      padding-block-end: 0;
    }
    .row:not(:first-child) {
      border-block-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
    }
    dt {
      color: var(--ana-color-text-muted);
    }
    /* A long fact goes over more lines, and leaves room for its name. */
    dd {
      max-width: 65%;
      text-align: end;
      text-wrap: balance;
      overflow-wrap: anywhere;
      font-variant-numeric: tabular-nums;
    }
    .total :is(dt, dd) {
      color: inherit;
      font-weight: var(--ana-font-weight-semibold);
    }
  `;

  /** @private */
  get facts() {
    return [...this.children].filter(({ localName }) => localName === 'ana-fact');
  }

  connectedCallback() {
    super.connectedCallback();
    /** @ignore */
    this.watch ??= new MutationObserver(() => this.requestUpdate());
    this.watch.observe(this, { childList: true });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.watch.disconnect();
  }

  updated() {
    const { facts } = this;
    this.renderRoot.querySelectorAll('slot').forEach((slot, index) => slot.assign(facts[index]));
  }

  render() {
    return html`
      <dl>
        ${this.facts.map(({ label, total }) => html`<div class=${total ? 'row total' : 'row'}><dt>${label}</dt><dd><slot></slot></dd></div>`)}
      </dl>
    `;
  }
}

customElements.define('ana-facts', AnaFacts);
