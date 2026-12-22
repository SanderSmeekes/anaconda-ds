import { LitElement, css, html } from 'lit';
import { focusRing } from '../focus-styles.js';
import '../icon/ana-icon.js';

/**
 * The title of a column that you can sort by. Put it in a `th` of an `ana-table`. The page sorts the rows.
 *
 * @element ana-table-sort
 * @fires change - When someone chooses another order. Read `direction`, and sort the rows.
 * @rule Only a column that people want to sort by SHOULD have it, like a name, a date or a price.
 * @keyboard Tab - Moves to it.
 * @keyboard Enter or Space - Sorts by this column. Again turns the order around.
 */
export class AnaTableSort extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    direction: { reflect: true },
  };

  static styles = css`
    :host {
      display: inline-block;
    }
    button {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: var(--ana-space-1);
      padding: 0;
      border: 0;
      border-radius: var(--ana-radius-sm);
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    button:hover,
    :host(:not([direction='none'])) button {
      color: var(--ana-color-text-default);
    }
    button:focus-visible {
      ${focusRing}
      box-shadow: var(--halo, none);
    }
    /* A finger needs more room than the text shows. */
    @media (pointer: coarse) {
      button::after {
        content: '';
        position: absolute;
        inset: calc(-1 * var(--ana-space-3)) calc(-1 * var(--ana-space-2));
      }
    }
  `;

  constructor() {
    super();
    /** The name of the column. */
    this.label = '';
    /**
     * The order the rows have now. The title gets the same value in `aria-sort`, so a screen reader says it.
     * @type {'none' | 'ascending' | 'descending'}
     */
    this.direction = 'none';
  }

  updated() {
    this.closest('th')?.setAttribute('aria-sort', this.direction);
  }

  /** @private */
  handleClick() {
    this.direction = this.direction === 'ascending' ? 'descending' : 'ascending';
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  render() {
    const icon = { ascending: 'collapse', descending: 'open' }[this.direction] ?? 'sort';
    return html`<button type="button" @click=${this.handleClick}>${this.label}<ana-icon icon=${icon} size="sm"></ana-icon></button>`;
  }
}

customElements.define('ana-table-sort', AnaTableSort);
