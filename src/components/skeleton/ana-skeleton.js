import { LitElement, css, html } from 'lit';
import { solidGlass, topLight } from '../gloss-styles.js';

/**
 * Grey shapes in the place of something that is on its way. The page already has the right height, so nothing jumps when it is there.
 * A soft light goes over them, so people see that the page is still working.
 *
 * @element ana-skeleton
 * @rule It MUST only be there while something loads. If there is nothing, or if it went wrong, say that in words.
 * @rule A list that is on its way MUST have one. A title alone, or one line of text, looks like there is nothing.
 * @rule It MUST look like what is coming. Choose the `variant`, and about as many `rows` as there will be.
 * @rule What the page already knows, like a title, MUST be there right away and not be a grey shape.
 * @rule It MUST NOT be for an action of someone, like saving. Use `loading` on the button.
 * @instead ana-spinner - You do not know what is coming.
 * @keyboard none - There is nothing to press yet, so the keyboard skips it.
 */
export class AnaSkeleton extends LitElement {
  static properties = {
    label: {},
    variant: { reflect: true },
    rows: { type: Number },
  };

  static styles = css`
    :host {
      display: block;
    }
    .shapes {
      display: grid;
    }
    .shape {
      height: var(--ana-space-3);
      border-radius: var(--ana-radius-sm);
      background-color: var(--ana-color-action-secondary-default);
    }

    /* Rows, as high as in an ana-list. */
    .row {
      display: flex;
      align-items: center;
      gap: var(--ana-space-3);
      padding-block: var(--ana-space-3);
    }
    .row:not(:first-child) {
      border-block-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
    }
    .round {
      flex: none;
      width: var(--ana-size-control-md);
      height: var(--ana-size-control-md);
      border-radius: var(--ana-radius-full);
    }
    /* As high as two lines of text. */
    .text {
      display: grid;
      flex: 1;
      align-content: center;
      gap: var(--ana-space-2);
      height: calc(var(--ana-font-line-height-md) + var(--ana-font-line-height-sm));
    }
    .title {
      width: 60%;
    }
    .row:nth-child(even) .title {
      width: 45%;
    }
    .more {
      width: 30%;
    }
    .end {
      width: var(--ana-space-16);
    }

    /* Lines of a text. The space makes every line as high as a real one. */
    .line {
      margin-block: calc((var(--ana-font-line-height-md) - var(--ana-space-3)) / 2);
    }
    .line:nth-child(even) {
      width: 92%;
    }
    .line:last-child:not(:first-child) {
      width: 55%;
    }

    /* The same edge, corners and space as an ana-card with a picture. */
    .card {
      overflow: hidden;
      border: var(--ana-border-width-default) solid var(--ana-color-border-default);
      border-radius: var(--ana-radius-lg);
      ${solidGlass}
      box-shadow:
        ${topLight},
        var(--ana-shadow-raised);
    }
    .picture {
      height: auto;
      aspect-ratio: 16 / 9;
      border-radius: 0;
    }
    .inside {
      display: grid;
      gap: var(--ana-space-4);
      padding: var(--ana-space-6);
    }
    .heading {
      width: 70%;
      height: var(--ana-space-4);
      margin-block: calc((var(--ana-font-line-height-xl) - var(--ana-space-4)) / 2);
    }

    .hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }

    @media (prefers-reduced-motion: no-preference) {
      /* One light for all shapes together, because it is fixed to the window and not to a shape. */
      .shape {
        background-image: linear-gradient(
          100deg,
          transparent 35%,
          color-mix(in srgb, var(--ana-color-text-default) 8%, transparent) 50%,
          transparent 65%
        );
        background-attachment: fixed;
        background-size: 200% 100%;
        /* The same beat as a spinner, only calmer: one light in three turns. */
        animation: light calc(3 * var(--ana-motion-duration-spin)) linear infinite;
      }
      @keyframes light {
        from {
          background-position: 150% 0;
        }
        to {
          background-position: -50% 0;
        }
      }
      /* If it is there very fast, you see almost nothing of the grey shapes. */
      .shapes {
        transition: opacity var(--ana-motion-duration-spring) var(--ana-motion-easing-out);
        @starting-style {
          opacity: 0;
        }
      }
    }
    @media (forced-colors: active) {
      .shape {
        box-sizing: border-box;
        border: var(--ana-border-width-default) solid GrayText;
      }
    }
  `;

  constructor() {
    super();
    /** What is on its way, like "Your activity is loading". You do not see it, but a screen reader says it. Always needed. */
    this.label = '';
    /**
     * What is coming: rows of an `ana-list`, lines of a text, or one `ana-card` with a picture. Use one for every card.
     * @type {'list' | 'text' | 'card'}
     */
    this.variant = 'list';
    /** How many rows or lines you see. In a card, these are the lines below the title. */
    this.rows = 3;
  }

  render() {
    const many = (shape) => Array.from({ length: Math.max(0, this.rows) }, shape);
    const lines = () => html`<div>${many(() => html`<div class="shape line"></div>`)}</div>`;
    const shapes = {
      list: () =>
        many(
          () => html`
            <div class="row">
              <div class="shape round"></div>
              <div class="text"><div class="shape title"></div><div class="shape more"></div></div>
              <div class="shape end"></div>
            </div>
          `,
        ),
      text: lines,
      card: () => html`
        <div class="card">
          <div class="shape picture"></div>
          <div class="inside"><div class="shape heading"></div>${lines()}</div>
        </div>
      `,
    };
    return html`
      <div class="hidden" role="status">${this.label}</div>
      <div class="shapes" aria-hidden="true">${(shapes[this.variant] ?? shapes.list)()}</div>
    `;
  }
}

customElements.define('ana-skeleton', AnaSkeleton);
