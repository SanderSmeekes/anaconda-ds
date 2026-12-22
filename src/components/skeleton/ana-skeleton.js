import { LitElement, css, html } from 'lit';

/**
 * Grey shapes in the place of a list that is on its way. The page already has the right height, so nothing jumps when the list is there.
 *
 * @element ana-skeleton
 * @rule It MUST only be there while something loads. If there is nothing, or if it went wrong, say that in words.
 * @rule It SHOULD have about as many `rows` as the list will have.
 * @rule It MUST NOT be for an action of someone, like saving. Use `loading` on the button.
 * @keyboard none - There is nothing to press yet, so the keyboard skips it.
 */
export class AnaSkeleton extends LitElement {
  static properties = {
    label: {},
    rows: { type: Number },
  };

  static styles = css`
    :host {
      display: block;
    }
    .row {
      display: flex;
      align-items: center;
      gap: var(--ana-space-3);
      padding-block: var(--ana-space-3);
    }
    .row:not(:first-child) {
      border-block-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
    }
    .shape {
      height: var(--ana-space-3);
      border-radius: var(--ana-radius-sm);
      background: var(--ana-color-action-secondary-default);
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
    .hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  `;

  constructor() {
    super();
    /** What is on its way, like "Your activity is loading". You do not see it, but a screen reader says it. Always needed. */
    this.label = '';
    /** How many rows you see. */
    this.rows = 3;
  }

  render() {
    return html`
      <div class="hidden" role="status">${this.label}</div>
      <div aria-hidden="true">
        ${Array.from(
          { length: Math.max(0, this.rows) },
          () => html`
            <div class="row">
              <div class="shape round"></div>
              <div class="text"><div class="shape title"></div><div class="shape more"></div></div>
              <div class="shape end"></div>
            </div>
          `,
        )}
      </div>
    `;
  }
}

customElements.define('ana-skeleton', AnaSkeleton);
