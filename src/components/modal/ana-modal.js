import { solidGlass } from '../gloss-styles.js';
import { LitElement, css, html } from 'lit';
import '../button/ana-button.js';
import { DialogController, dialogStyles } from '../dialog.js';
import { Language } from '../words.js';

/**
 * Asks for one answer or one short task before someone goes on. The rest of the page waits.
 * Only use it if the page really has to wait. For something longer, use a drawer or a page.
 *
 * @element ana-modal
 * @slot - The content. Keep it short.
 * @slot actions - Buttons at the bottom. The most important one comes first.
 * @fires close - When it closes, in any way. `open` is false then.
 * @rule A form in it SHOULD have at most three fields. A longer form goes on its own page.
 * @rule It MUST NOT open from another modal.
 * @rule It MUST NOT open by itself when a page loads.
 * @instead ana-drawer - People still want to see the page, or it is longer.
 * @instead ana-banner - People can go on without an answer.
 * @never A modal that opens from a modal - Put the question in the first one, or use a page.
 * @keyboard Tab - Moves to the next control inside. It does not leave the modal.
 * @keyboard Shift + Tab - Moves to the previous control inside.
 * @keyboard Escape - Closes the modal. Focus goes back to the button that opened it.
 */
export class AnaModal extends LitElement {
  static properties = {
    heading: {},
    open: { type: Boolean, reflect: true },
  };

  static styles = [
    dialogStyles,
    css`
      dialog {
        width: min(440px, calc(100vw - 2 * var(--ana-space-4)));
        max-height: calc(100dvh - 2 * var(--ana-space-4));
        margin: auto;
        border: var(--ana-border-width-default) solid;
        ${solidGlass}
        border-radius: var(--ana-radius-lg);
      }
      @media (prefers-reduced-motion: no-preference) {
        dialog {
          transform: scale(var(--ana-motion-scale-enter));
        }
        @starting-style {
          dialog[open] {
            transform: scale(var(--ana-motion-scale-enter));
          }
        }
      }
    `,
  ];

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** @ignore */
    this.dialog = new DialogController(this);
    /** The title. Always needed. */
    this.heading = '';
    /** Whether it is open. Set it to true to open it. */
    this.open = false;
  }

  render() {
    const { dialog } = this;
    return html`
      <dialog
        aria-labelledby="heading"
        @close=${dialog.handleClose}
        @pointerdown=${dialog.handlePointerdown}
        @click=${dialog.handleClick}
      >
        <div class="header">
          <h2 id="heading">${this.heading}</h2>
          <ana-button variant="ghost" icon="close" icon-only @click=${dialog.close}>${this.language.words.close}</ana-button>
        </div>
        <div class="content"><slot></slot></div>
        <slot name="actions" hidden @slotchange=${dialog.handleActions}></slot>
      </dialog>
    `;
  }
}

customElements.define('ana-modal', AnaModal);
