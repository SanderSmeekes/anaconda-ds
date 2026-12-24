import { LitElement, css, html } from 'lit';
import { layoutFor } from './layouts.js';

/**
 * A grid of cards in different sizes, for the first look at a site or a subject. You choose where the large card is, and the grid gives every card its size.
 * It looks at the space that it has and not at the screen, so it also works next to a sidebar.
 *
 * @element ana-bento
 * @slot - The tiles. Each one is an `ana-card`.
 * @rule It SHOULD have three to eight tiles. More tiles go below the layout, in lines that are full.
 * @rule Every tile MUST show its own subject, like one number, a quote, a short list or a drawing that is made for it. If all tiles are a picture with a title, use cards of the same size.
 * @rule The most important tile SHOULD be the large one. In `start` that is the first tile. In `middle` it is the second, and in `end` the third, or the second if there are three tiles.
 * @rule If only some of the tiles go somewhere, those MUST have `<ana-icon slot="end" icon="next">`, because all tiles look the same.
 * @rule A tile MUST NOT get its own width, height or place in the grid. To give a tile another size, change the order or the `layout`.
 * @rule A big number in a tile SHOULD have the class `ana-text-4xl-semibold`, and MUST NOT be longer than five characters, or it does not fit in a small tile. A word after it, like "week", SHOULD have `ana-text-3xl-semibold`.
 * @rule A drawing in a tile SHOULD go in the slot `media-end` of the card, because that fills the tile in every size.
 * @rule It MUST NOT be for things that people compare or look for, like products or search results. Those need the same size.
 * @instead ana-list - The things are of the same kind, and people look for one of them.
 * @never An `ana-bento` in an `ana-card` - The tiles are cards already.
 * @keyboard none - It is not a control. The keyboard goes through the tiles in the order that you see.
 */
export class AnaBento extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, slotAssignment: 'manual' };

  static properties = {
    layout: { reflect: true },
  };

  static styles = css`
    :host {
      display: block;
      container-type: inline-size;
    }
    .grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--ana-space-4);
    }
    /* The card fills its place. */
    .tile {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
    }
    /* A line gets higher if the text needs it, so nothing is cut off. */
    @container (min-width: 540px) {
      .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        grid-auto-rows: minmax(208px, auto);
        gap: var(--ana-space-6);
      }
      .two-w,
      .two-l,
      .two-f {
        grid-column: span 2;
      }
      .two-t,
      .two-l {
        grid-row: span 2;
      }
    }
    @container (min-width: 900px) {
      .grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
      .tile {
        grid-area: auto;
      }
      .four-w,
      .four-l {
        grid-column: span 2;
      }
      .four-t,
      .four-l {
        grid-row: span 2;
      }
      .four-f {
        grid-column: span 4;
      }
    }
  `;

  constructor() {
    super();
    /**
     * Where the large tile is. The other tiles go around it, in the order of the page.
     * @type {'start' | 'middle' | 'end'}
     */
    this.layout = 'start';
  }

  connectedCallback() {
    super.connectedCallback();
    /** @ignore */
    this.watch ??= new MutationObserver(() => this.requestUpdate());
    this.watch.observe(this, { childList: true });
    this.requestUpdate();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.watch.disconnect();
  }

  updated() {
    this.renderRoot.querySelectorAll('slot').forEach((slot, index) => slot.assign(this.children[index]));
  }

  render() {
    const { four, two } = layoutFor(this.layout, this.children.length);
    return html`<div class="grid">${[...four].map((shape, index) => html`<div class="tile four-${shape} two-${two[index]}"><slot></slot></div>`)}</div>`;
  }
}

customElements.define('ana-bento', AnaBento);
