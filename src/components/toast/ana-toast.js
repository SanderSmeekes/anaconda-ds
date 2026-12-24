import { LitElement, css, html } from 'lit';
import { focusRing } from '../focus-styles.js';
import { darkGlass } from '../gloss-styles.js';
import '../icon/ana-icon.js';
import { Language } from '../words.js';

// Long enough to read two lines. With a button, someone also needs time to get there.
const SHORT = 6000;
const LONG = 10000;

/**
 * A short message at the bottom of the screen that something worked, like "Saved". It goes away by itself.
 * Put one on the page, change the text, and set `open`.
 *
 * @element ana-toast
 * @slot - The message, in one short sentence.
 * @slot actions - At most one button, like "Undo", with `variant="text"` and `size="sm"`.
 * @fires close - When it closes, in any way. `open` is false then.
 * @rule It MUST only say that something worked. Something that went wrong needs an `ana-banner` or an error on the field, because that has to stay.
 * @rule It MUST NOT be the only way to do something. Someone can miss it, so "Undo" also has to be possible in another way.
 * @rule There MUST be one on a page. A new message takes the place of the old one.
 * @rule The message SHOULD say what changed, like "Sam can now change everything", and not only "Success".
 * @instead ana-banner - It is about something that went wrong, or that has to stay.
 * @keyboard Tab - Moves to the button and the cross in it. While you are there, it stays open.
 * @keyboard Enter or Space, on the cross - Closes it.
 * @keyboard Escape - Closes it if you are in it. Focus goes back to where you were.
 */
export class AnaToast extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
  };

  static styles = css`
    :host {
      display: contents;
    }
    .toast {
      position: fixed;
      inset: auto 0 calc(var(--ana-space-4) + env(safe-area-inset-bottom));
      box-sizing: border-box;
      align-items: center;
      gap: var(--ana-space-4);
      width: fit-content;
      max-width: min(480px, calc(100vw - 2 * var(--ana-space-4)));
      margin: 0 auto;
      padding-block: var(--ana-space-2);
      padding-inline: var(--ana-space-4) var(--ana-space-2);
      border: 0;
      border-radius: var(--ana-radius-tall);
      background-color: var(--ana-color-surface-inverse);
      ${darkGlass}
      color: var(--ana-color-text-inverse);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
      /* The focus ring has to be visible on this background. */
      --ana-color-border-focus: var(--ana-color-text-inverse);
    }
    .toast:popover-open {
      display: flex;
    }
    .text {
      flex: 1;
      padding-block: var(--ana-space-1);
      text-wrap: pretty;
    }
    .actions {
      display: flex;
      flex: none;
      align-items: center;
      gap: var(--ana-space-2);
    }
    button {
      position: relative;
      display: grid;
      place-items: center;
      width: var(--ana-size-control-sm);
      height: var(--ana-size-control-sm);
      padding: 0;
      border: 0;
      border-radius: var(--ana-radius-sm);
      background: transparent;
      color: inherit;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    button:hover {
      background: color-mix(in srgb, currentColor 16%, transparent);
    }
    button:focus-visible {
      ${focusRing}
    }
    /* A finger needs more room than the button shows. */
    @media (pointer: coarse) {
      button::after {
        content: '';
        position: absolute;
        inset: calc(-1 * var(--ana-space-2));
      }
    }
    .hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
    @media (min-width: 600px) {
      .toast {
        inset-block-end: var(--ana-space-8);
      }
    }

    /* Comes up from the edge, and leaves faster than it came. */
    @media (prefers-reduced-motion: no-preference) {
      .toast {
        opacity: 0;
        transform: translateY(var(--ana-space-4));
        transition-property: opacity, transform, display, overlay;
        transition-duration: var(--ana-motion-duration-exit);
        transition-timing-function: var(--ana-motion-easing-out);
        transition-behavior: allow-discrete;
      }
      .toast:popover-open {
        opacity: 1;
        transform: none;
        transition-duration: var(--ana-motion-duration-enter);
      }
      @starting-style {
        .toast:popover-open {
          opacity: 0;
          transform: translateY(var(--ana-space-4));
        }
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** Whether you see it. It goes back to false by itself after a few seconds. */
    this.open = false;
    // A new message while the old one is still there gets the full time too.
    this.texts = new MutationObserver(() => this.open && this.start());
  }

  connectedCallback() {
    super.connectedCallback();
    this.texts.observe(this, { childList: true, characterData: true, subtree: true });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.texts.disconnect();
    clearTimeout(this.timer);
    this.open = false;
  }

  /** @private */
  get toast() {
    return this.renderRoot.querySelector('.toast');
  }

  updated() {
    if (!this.isConnected || this.open === this.toast.matches(':popover-open')) return;
    if (this.open) {
      this.from = document.activeElement;
      this.toast.showPopover();
      this.start();
    } else {
      this.close();
    }
  }

  /** @private */
  close() {
    clearTimeout(this.timer);
    // Focus on a button in it would get lost, so it goes back to where it was.
    const inside = this.matches(':focus-within') || this.renderRoot.activeElement;
    this.toast.hidePopover();
    if (inside && this.from?.isConnected) this.from.focus();
    this.renderRoot.querySelector('[role="status"]').textContent = '';
    this.dispatchEvent(new Event('close'));
  }

  /** @private */
  start() {
    clearTimeout(this.timer);
    const parts = (name) => this.renderRoot.querySelector(name).assignedNodes();
    // A screen reader only says a text that comes in a place that was already there.
    this.renderRoot.querySelector('[role="status"]').textContent = parts('slot:not([name])').map(({ textContent }) => textContent).join(' ').trim();
    this.timer = setTimeout(() => (this.open = false), parts('slot[name]').length ? LONG : SHORT);
  }

  /** @private */
  handleKeydown({ key }) {
    if (key === 'Escape') this.open = false;
  }

  render() {
    // While someone points at it or is in it, it waits.
    const wait = () => clearTimeout(this.timer);
    const goOn = () => this.open && this.start();
    return html`
      <div class="toast" popover="manual" @pointerenter=${wait} @pointerleave=${goOn} @focusin=${wait} @focusout=${goOn} @keydown=${this.handleKeydown}>
        <div class="text"><slot></slot></div>
        <div class="actions">
          <slot name="actions"></slot>
          <button type="button" aria-label=${this.language.words.close} @click=${() => (this.open = false)}><ana-icon icon="close" size="sm"></ana-icon></button>
        </div>
      </div>
      <div class="hidden" role="status"></div>
    `;
  }
}

customElements.define('ana-toast', AnaToast);
