import { LitElement, css, html } from 'lit';
import '../button/ana-button.js';
import { DialogController, dialogStyles } from '../dialog.js';

/**
 * Opens on the side of the page, for details or a task that belongs to the page behind it, like filters.
 * If someone needs it all the time, put it on the page.
 *
 * @element ana-drawer
 * @slot - The content. It scrolls if it is long, and the actions stay in view.
 * @slot actions - Buttons at the bottom. The most important one comes first.
 * @fires close - When it closes, in any way. `open` is false then.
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
      /* It moves over the whole width, so it also slides the right way in a language from right to left. */
      :host {
        --away: 100%;
      }
      :host([placement='start']),
      :host(:dir(rtl)) {
        --away: -100%;
      }
      :host([placement='start']:dir(rtl)) {
        --away: 100%;
      }
      dialog {
        width: min(420px, calc(100vw - var(--ana-space-12)));
        height: 100dvh;
        max-height: none;
        margin-block: 0;
        margin-inline: auto 0;
        border-inline-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
      }
      :host([placement='start']) dialog {
        margin-inline: 0 auto;
        border-inline-start: 0;
        border-inline-end: var(--ana-border-width-default) solid var(--ana-color-border-default);
      }
      .content {
        flex: 1;
      }
      slot[name='actions'] {
        padding-block-start: var(--ana-space-4);
        border-block-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
      }
      @media (prefers-reduced-motion: no-preference) {
        /* It slides and does not fade, because it comes from outside the page. */
        dialog {
          opacity: 1;
          transform: translateX(var(--away));
        }
        dialog[open],
        dialog[open]::backdrop {
          transition-duration: var(--ana-motion-duration-move);
        }
        @starting-style {
          dialog[open] {
            opacity: 1;
            transform: translateX(var(--away));
          }
        }
      }
    `,
  ];

  constructor() {
    super();
    /** @ignore */
    this.dialog = new DialogController(this);
    /** The title. Always needed. */
    this.heading = '';
    /** Whether it is open. Set it to true to open it. */
    this.open = false;
    /**
     * Side of the page. Use `end` for details and tasks, and `start` for a menu.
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
        <header>
          <h2 id="heading">${this.heading}</h2>
          <ana-button variant="ghost" icon="close" icon-only @click=${dialog.close}>Close</ana-button>
        </header>
        <div class="content"><slot></slot></div>
        <slot name="actions" hidden @slotchange=${dialog.handleActions}></slot>
      </dialog>
    `;
  }
}

customElements.define('ana-drawer', AnaDrawer);
