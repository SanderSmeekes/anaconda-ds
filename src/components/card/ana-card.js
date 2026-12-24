import { solidGlass, topLight } from '../gloss-styles.js';
import { LitElement, css, html } from 'lit';

/**
 * Groups content about one subject.
 *
 * @element ana-card
 * @slot - The content of the card.
 * @slot media - An image at the top, from edge to edge. It is always 16:9, so cards next to each other line up.
 * @slot media-end - A drawing or an image at the bottom, up to the edges. It is at least 16:9, and it gets higher if the card has more space, like in an `ana-bento`.
 * @slot heading - The title. Use a real heading element, like h2.
 * @slot end - One badge or one small button next to the title, at the end of the row.
 * @slot actions - Buttons at the bottom of the card.
 * @rule If the whole card goes somewhere, put one link in `heading`, with the classes `ana-link` and `ana-link-card`. Then the text of the card MUST NOT have other links.
 * @rule It MUST be `raised` on the soft background of a page. `plain` MAY only be used on a white surface, for a row of things to look through.
 * @rule On one page, cards MUST all be `raised` or all be `plain`.
 * @rule An image in `media` MUST have an `alt`. If it adds nothing to the text, use `alt=""`.
 * @rule A drawing in `media-end` MUST still make sense if a part of it is cut off, because its shape changes with the card. It MUST NOT hold something that people press.
 * @rule The slot `end` MUST have at most one thing. A button in it MUST have the size `sm`, and MUST NOT be primary. In an `ana-bento`, it MAY be the icon `next` on a card that is a link.
 * @rule A card MUST NOT get a red border or background for a dangerous action. Use a `critical` button, that asks first in a modal.
 * @rule A card fills the space it gets, so its place on the page MUST have a width.
 * @never `media` and `media-end` in one card - One picture is enough, so choose the top or the bottom.
 * @never An `ana-card` inside an `ana-card` - Use `ana-list` or `ana-divider` to separate the parts.
 * @keyboard none - A card is not a control, so the keyboard skips it. It only stops at the controls inside. A link over the whole card is one stop.
 */
export class AnaCard extends LitElement {
  static properties = {
    variant: { reflect: true },
  };

  static styles = css`
    :host {
      /* A link in the title can lie over the whole card. */
      position: relative;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      container-type: inline-size;
      border: var(--ana-border-width-default) solid var(--ana-color-border-default);
      border-radius: var(--ana-radius-lg);
      ${solidGlass}
      box-shadow:
        ${topLight},
        var(--ana-shadow-raised);
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    .card {
      --space: var(--ana-space-6);
      display: flex;
      flex: 1;
      flex-direction: column;
      gap: var(--ana-space-4);
      padding: var(--space);
    }
    /* On a phone, a card has less space inside. On a larger screen, three cards next to each other are just as narrow,
       but there the card needs its space. The border of 2 pixels does not count here. */
    @media (max-width: 599px) {
      @container (max-width: 397px) {
        .card {
          --space: var(--ana-space-4);
        }
      }
    }
    /* Fills the space inside the card, up to the border. */
    .media {
      overflow: hidden;
      margin: calc(-1 * var(--space)) calc(-1 * var(--space)) 0;
      border-radius: calc(var(--ana-radius-lg) - var(--ana-border-width-default))
        calc(var(--ana-radius-lg) - var(--ana-border-width-default)) 0 0;
    }
    ::slotted([slot='media']) {
      display: block;
      width: 100%;
      max-width: none;
      aspect-ratio: 16 / 9;
      object-fit: cover;
    }
    /* Takes all the space that is left, also in a card that is higher than its text. */
    .media-end {
      position: relative;
      flex: 1 0 auto;
      overflow: hidden;
      aspect-ratio: 16 / 9;
      margin: 0 calc(-1 * var(--space)) calc(-1 * var(--space));
      border-radius: 0 0 calc(var(--ana-radius-lg) - var(--ana-border-width-default))
        calc(var(--ana-radius-lg) - var(--ana-border-width-default));
    }
    ::slotted([slot='media-end']) {
      position: absolute;
      inset: 0;
      display: block;
      width: 100%;
      max-width: none;
      height: 100%;
      object-fit: cover;
    }
    /* No frame. The image and the space around it keep it together. */
    :host([variant='plain']) {
      border-color: transparent;
      border-width: 0;
      background: none;
      box-shadow: none;
    }
    :host([variant='plain']) .card {
      --space: 0px;
      /* The parts are closer together, because there is no frame to hold them. */
      gap: var(--ana-space-2);
    }
    :host([variant='plain']) .media {
      margin-block-end: var(--ana-space-2);
      border-radius: var(--ana-radius-lg);
    }
    :host([variant='plain']) .media-end {
      margin-block-start: var(--ana-space-2);
      border-radius: var(--ana-radius-lg);
    }
    .header {
      display: flex;
      align-items: start;
      justify-content: space-between;
      gap: var(--ana-space-3);
    }
    slot[name='end'] {
      display: flex;
      flex: none;
      align-items: center;
      /* As high as the first line of the title, so a long title does not move it. */
      height: var(--ana-font-line-height-xl);
    }
    ::slotted([slot='heading']) {
      min-width: 0;
      margin: 0;
      text-wrap: balance;
      font: var(--ana-font-weight-semibold) var(--ana-font-size-xl) / var(--ana-font-line-height-xl)
        var(--ana-font-family-body);
      letter-spacing: var(--ana-font-letter-spacing-xl);
    }
    ::slotted(p) {
      margin: 0;
      text-wrap: pretty;
    }
    slot[name='actions'] {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ana-space-2);
      /* In a row of cards, the buttons are on one line. */
      margin-block-start: auto;
      /* A bit more than between the parts of the content, because this is what you do after reading. */
      padding-block-start: var(--ana-space-2);
    }
    ::slotted(ana-button-group[slot='actions']) {
      flex: 1;
    }
    /* These stay above a link over the whole card. */
    slot:is([name='end'], [name='actions']) {
      position: relative;
      z-index: 1;
    }
    [hidden] {
      display: none !important;
    }
  `;

  constructor() {
    super();
    /**
     * `raised` has a frame and lies on the page. `plain` has no frame, for a row of things to look through on a white surface.
     * @type {'raised' | 'plain'}
     */
    this.variant = 'raised';
  }

  /** @private */
  handleSlot({ target }) {
    // An empty part would still leave a gap.
    target.hidden = target.assignedElements().length === 0;
    if (target.name !== 'actions') target.parentElement.hidden = [...target.parentElement.children].every((slot) => slot.hidden);
  }

  render() {
    return html`
      <div class="card">
        <div class="media" hidden>
          <slot name="media" @slotchange=${({ target }) => (target.parentElement.hidden = !target.assignedElements().length)}></slot>
        </div>
        <div class="header" hidden>
          <slot name="heading" hidden @slotchange=${this.handleSlot}></slot>
          <slot name="end" hidden @slotchange=${this.handleSlot}></slot>
        </div>
        <slot></slot>
        <slot name="actions" hidden @slotchange=${this.handleSlot}></slot>
        <div class="media-end" hidden>
          <slot name="media-end" @slotchange=${({ target }) => (target.parentElement.hidden = !target.assignedElements().length)}></slot>
        </div>
      </div>
    `;
  }
}

customElements.define('ana-card', AnaCard);
