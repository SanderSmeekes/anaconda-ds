import { LitElement, css, html, nothing } from 'lit';
import './ana-table-sort.js';
import { Language } from '../words.js';

const roles = { TABLE: 'table', THEAD: 'rowgroup', TBODY: 'rowgroup', TR: 'row', TD: 'cell' };

/**
 * Rows with the same facts about each thing, so people can compare them. Put a normal `table` in it.
 * On a phone, every row becomes a small block.
 *
 * @element ana-table
 * @slot - One `table`, with a `thead` and a `tbody`. The first cell of a row is a `th` with `scope="row"`.
 * @rule It MUST be for facts that people compare or look up. For a few people or settings with one button each, use `ana-list`.
 * @rule It MUST NOT be in an `ana-card`, because it already has a line around it.
 * @rule The first cell of every row MUST say what the row is about.
 * @rule A cell with a number MUST have the class `ana-table-number`. The cell with the buttons MUST be the last one, with `ana-table-actions`.
 * @rule It SHOULD have at most one button and one `ana-menu` in a row.
 * @rule It SHOULD have 3 to 6 columns. Leave out what nobody asks for.
 * @instead ana-list - Each row has one main thing, and people do not compare.
 * @instead ana-facts - It is about one thing.
 * @keyboard Tab - Moves to the titles you can sort by, and to the buttons in the rows. If the table is wider than its place, Tab also stops at the table.
 * @keyboard Arrow left or Arrow right - Scrolls a table that is wider than its place.
 */
export class AnaTable extends LitElement {
  static properties = {
    label: {},
    narrow: { reflect: true },
    /** @ignore */
    wide: { state: true },
  };

  static styles = css`
    :host {
      display: block;
      container: ana-table / inline-size;
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    /* One look for every table: a line around it, a grey row with the names, and lines between the rows and the columns. */
    .scroll {
      overflow: clip;
      border: var(--ana-border-width-default) solid var(--ana-color-border-default);
      border-radius: var(--ana-radius-lg);
      background: var(--ana-color-surface-default);
    }
    .scroll[tabindex] {
      overflow-x: auto;
    }
    .scroll:focus-visible {
      outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
      outline-offset: var(--ana-size-focus-gap);
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** What is in the table, like "People in this team". Always needed, because screen readers read it. */
    this.label = '';
    /**
     * What happens if there is no room, like on a phone. `stack` makes a block of every row. `scroll` keeps the columns, for numbers that people compare.
     * @type {'stack' | 'scroll'}
     */
    this.narrow = 'stack';
    /** @ignore */
    this.wide = false;
    this.rows = new MutationObserver(() => this.prepare());
    this.sizes = new ResizeObserver(() => this.measure());
  }

  connectedCallback() {
    super.connectedCallback();
    this.rows.observe(this, { childList: true, characterData: true, subtree: true });
    this.sizes.observe(this);
    this.prepare();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.rows.disconnect();
    this.sizes.disconnect();
  }

  updated(changed) {
    if (changed.has('label')) this.querySelector('table')?.setAttribute('aria-label', this.label);
    this.nameSort();
  }

  /** On a phone, this is above the buttons that sort.
   * @private */
  nameSort() {
    this.querySelector('thead tr')?.setAttribute('data-label', this.language.words.sortBy);
  }

  /** @private */
  measure() {
    const table = this.querySelector('table');
    // Without the line around it.
    this.wide = !!table && table.scrollWidth > this.clientWidth - 1;
  }

  /** @private */
  prepare() {
    const table = this.querySelector('table');
    if (!table) return;
    // As a block, a row stops being a row for a screen reader. With a role, it stays one.
    for (const part of [table, ...table.querySelectorAll('thead, tbody, tr, td')]) part.setAttribute('role', roles[part.tagName]);
    table.setAttribute('aria-label', this.label);
    const titles = [...table.querySelectorAll('thead th')];
    for (const title of titles) title.setAttribute('role', 'columnheader');
    this.nameSort();
    const names = titles.map((title) => title.querySelector('ana-table-sort')?.label || title.textContent.trim());
    for (const row of table.querySelectorAll('tbody tr')) {
      [...row.children].forEach((cell, index) => {
        if (cell.tagName === 'TH') cell.setAttribute('role', 'rowheader');
        if (cell.dataset.label !== names[index]) cell.dataset.label = names[index] ?? '';
      });
    }
    this.measure();
  }

  /** @private */
  handleChange({ target }) {
    // You can only sort by one thing.
    if (target.localName !== 'ana-table-sort') return;
    for (const other of this.querySelectorAll('ana-table-sort')) if (other !== target) other.direction = 'none';
  }

  render() {
    return html`
      <div class="scroll" role=${this.wide ? 'group' : nothing} aria-label=${(this.wide && this.label) || nothing} tabindex=${this.wide ? 0 : nothing} @change=${this.handleChange}>
        <slot></slot>
      </div>
    `;
  }
}

customElements.define('ana-table', AnaTable);
