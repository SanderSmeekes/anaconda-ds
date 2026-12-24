import { LitElement, css, html } from 'lit';
import '../button/ana-button.js';
import { DialogController, dialogStyles } from '../dialog.js';
import { Language } from '../words.js';

/**
 * Opens on the side of the page, for details or a task that belongs to the page behind it, like filters.
 * On a phone it comes from the bottom.
 * If someone needs it all the time, put it on the page.
 *
 * @element ana-drawer
 * @slot - The content. It scrolls if it is long, and the actions stay in view.
 * @slot actions - Buttons at the bottom. The most important one comes first.
 * @fires close - When it closes, in any way. `open` is false then.
 * @rule A form in it SHOULD have at most three fields. A longer form goes on its own page.
 * @instead ana-modal - It is one question that needs an answer first.
 * @keyboard Tab - Moves to the next control inside. It does not leave the drawer.
 * @keyboard Shift + Tab - Moves to the previous control inside.
 * @keyboard Escape - Closes the drawer. Focus goes back to the button that opened it.
 */
export class AnaDrawer extends LitElement {
  static properties = {
    heading: {},
    open: { type: Boolean, reflect: true },
    placement: { reflect: true },
  };

  static styles = [
    dialogStyles,
    css`
      /* On a phone it comes from the bottom, and it is only as high as it needs to be. */
      :host {
        --away: translateY(100%);
      }
      dialog {
        width: 100%;
        max-width: none;
        max-height: calc(100dvh - var(--ana-space-12));
        margin: auto 0 0;
        border-block-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
        border-radius: var(--ana-radius-lg) var(--ana-radius-lg) 0 0;
        /* Keeps the buttons above the line at the bottom of an iPhone. */
        padding-block-end: env(safe-area-inset-bottom);
      }
      .content {
        flex: 1;
      }
      slot[name='actions'] {
        padding-block-start: var(--ana-space-4);
        border-block-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
      }
      @media (min-width: 600px) {
        /* On a larger screen it comes from the side. In a language from right to left, the sides are the other way around. */
        :host,
        :host([placement='start']:dir(rtl)) {
          --away: translateX(100%);
        }
        :host([placement='start']),
        :host(:dir(rtl)) {
          --away: translateX(-100%);
        }
        dialog {
          width: 420px;
          height: 100dvh;
          max-height: none;
          margin: 0;
          margin-inline-start: auto;
          border-block-start: 0;
          border-inline-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
          border-radius: 0;
        }
        :host([placement='start']) dialog {
          margin-inline: 0 auto;
          border-inline-start: 0;
          border-inline-end: var(--ana-border-width-default) solid var(--ana-color-border-default);
        }
      }
      @media (prefers-reduced-motion: no-preference) {
        /* It slides and does not fade, because it comes from outside the page. */
        dialog {
          opacity: 1;
          transform: var(--away);
        }
        dialog[open],
        dialog[open]::backdrop {
          transition-duration: var(--ana-motion-duration-move);
        }
        @starting-style {
          dialog[open] {
            opacity: 1;
            transform: var(--away);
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
    /**
     * Side of the page. Use `end` for details and tasks, and `start` for a menu. On a phone it always comes from the bottom.
     * @type {'start' | 'end'}
     */
    this.placement = 'end';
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

customElements.define('ana-drawer', AnaDrawer);
