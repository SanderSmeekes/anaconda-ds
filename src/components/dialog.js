import { finish } from './finish-styles.js';
import { css } from 'lit';

// What ana-modal and ana-drawer share: the look, the movement, and how they open and close.
// Both use the dialog element. The browser keeps the keyboard inside, closes it with Escape,
// and puts the focus back on the button that opened it.
export const dialogStyles = css`
  :host {
    display: contents;
  }
  dialog {
    box-sizing: border-box;
    padding: 0;
    border: 0;
    background: var(--ana-color-surface-raised);
    color: var(--ana-color-text-default);
    font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
      var(--ana-font-family-body);
    overscroll-behavior: contain;
  }
  dialog[open] {
    display: flex;
    flex-direction: column;
  }
  dialog::backdrop {
    background: var(--ana-color-surface-backdrop);
    opacity: var(--ana-opacity-backdrop);
  }
  .header {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: var(--ana-space-4);
    padding: var(--ana-space-6) var(--ana-space-6) var(--ana-space-4);
  }
  h2 {
    margin: 0;
    padding-block: calc((var(--ana-size-control-md) - var(--ana-font-line-height-xl)) / 2);
    text-wrap: balance;
    font: var(--ana-font-weight-semibold) var(--ana-font-size-xl) / var(--ana-font-line-height-xl)
      var(--ana-font-family-body);
    letter-spacing: var(--ana-font-letter-spacing-xl);
  }
  /* The cross lines up with the edge of the text. */
  .header ana-button {
    flex: none;
    margin-inline-end: calc(-1 * var(--ana-space-2));
  }
  .content {
    display: grid;
    align-content: start;
    gap: var(--ana-space-4);
    overflow: auto;
    padding: 0 var(--ana-space-6) var(--ana-space-6);
  }
  .content:focus-visible {
    outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
    outline-offset: calc(-1 * var(--ana-border-width-focus));
  }
  .content ::slotted(p) {
    margin: 0;
    text-wrap: pretty;
  }
  slot[name='actions'] {
    display: flex;
    flex: none;
    flex-wrap: wrap;
    gap: var(--ana-space-2);
    padding: 0 var(--ana-space-6) var(--ana-space-6);
  }
  @media (max-width: 599px) {
    slot[name='actions'] {
      ${finish}
    }
    ::slotted(ana-button[slot='actions']) {
      flex: 1 0 51%;
    }
  }
  /* If the text goes on behind the actions, a line shows that. */
  .content[tabindex] + slot[name='actions'] {
    padding-block-start: var(--ana-space-4);
    border-block-start: var(--ana-border-width-default) solid var(--ana-color-border-default);
  }
  [hidden] {
    display: none !important;
  }

  @media (forced-colors: active) {
    dialog {
      outline: var(--ana-border-width-default) solid;
    }
  }
  @media (prefers-reduced-motion: no-preference) {
    dialog,
    dialog::backdrop {
      opacity: 0;
      transition-property: opacity, transform, display, overlay;
      transition-duration: var(--ana-motion-duration-exit);
      transition-timing-function: var(--ana-motion-easing-out);
      transition-behavior: allow-discrete;
    }
    dialog[open] {
      opacity: 1;
      transform: none;
      transition-duration: var(--ana-motion-duration-enter);
    }
    dialog[open]::backdrop {
      opacity: var(--ana-opacity-backdrop);
      transition-duration: var(--ana-motion-duration-enter);
    }
    @starting-style {
      dialog[open],
      dialog[open]::backdrop {
        opacity: 0;
      }
    }
  }
`;

// The page behind a dialog does not scroll. Two dialogs can be open, so count them.
let openDialogs = 0;
let before = '';
const lockPage = () => {
  const { style } = document.documentElement;
  if (openDialogs++ === 0) {
    before = style.overflow;
    style.overflow = 'hidden';
  }
};
const unlockPage = () => {
  if (--openDialogs === 0) document.documentElement.style.overflow = before;
};

/** Opens and closes the dialog element of a component when its property `open` changes. */
export class DialogController {
  constructor(host) {
    this.host = host;
    host.addController(this);
  }

  get dialog() {
    return this.host.renderRoot.querySelector('dialog');
  }

  hostUpdated() {
    const { dialog, host } = this;
    if (host.open === dialog.open || !host.isConnected) return;
    if (!host.open) {
      dialog.close();
      return;
    }
    const cross = host.renderRoot.querySelector('ana-button');
    if (cross.hasUpdated) this.show();
    // Open from the start: the cross has to exist first, because it gets the focus.
    else cross.updateComplete.then(() => this.show());
  }

  show() {
    const { dialog, host } = this;
    if (!host.open || dialog.open || !host.isConnected) return;
    dialog.showModal();
    lockPage();
    this.locked = true;
    // The content can get longer while it is open, like when a field shows an error.
    const content = host.renderRoot.querySelector('.content');
    this.sizes = new ResizeObserver(() => {
      // Without a link or a button in it, the keyboard could not scroll a long text.
      if (content.scrollHeight > content.clientHeight) content.tabIndex = 0;
      else content.removeAttribute('tabindex');
    });
    for (const part of [content, ...content.querySelector('slot').assignedElements()]) this.sizes.observe(part);
  }

  hostDisconnected() {
    this.unlock();
    this.host.open = false;
  }

  unlock() {
    if (this.locked) unlockPage();
    this.sizes?.disconnect();
    this.locked = false;
  }

  handleClose = () => {
    this.unlock();
    this.host.open = false;
    this.host.dispatchEvent(new Event('close'));
  };

  // Only closes if you press and let go outside. Otherwise, selecting text could close it.
  handlePointerdown = (event) => {
    this.outside = this.isOutside(event);
  };

  handleClick = (event) => {
    if (this.outside && this.isOutside(event)) this.host.open = false;
  };

  isOutside({ target, clientX: x, clientY: y }) {
    if (target !== this.dialog) return false;
    const box = this.dialog.getBoundingClientRect();
    return x < box.left || x > box.right || y < box.top || y > box.bottom;
  }

  handleActions = (event) => {
    // Without actions, the row would still leave a gap.
    event.target.hidden = event.target.assignedElements().length === 0;
  };

  close = () => {
    this.host.open = false;
  };
}
