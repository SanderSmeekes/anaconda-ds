import { LitElement, css, html } from 'lit';
import { focusRing } from '../focus-styles.js';
import '../icon/ana-icon.js';
import { placeTip, tipStyles } from '../tip-styles.js';

/**
 * A small button that opens a short explanation when you press it. It works with a mouse, a finger and a keyboard.
 * Use it for something that only some people want to know.
 *
 * @element ana-toggletip
 * @slot - The explanation, in one to three sentences. It can have a link.
 * @fires toggle - When it opens or closes. Read `open`.
 * @rule It MUST NOT hold something people need. Put that on the page.
 * @instead ana-tooltip - It is only the name of a button, or one short hint about it.
 * @instead ana-accordion - There is more to say, or there are more questions.
 * @keyboard Tab - Moves to the button. If it is open, the next Tab goes to a link in the text.
 * @keyboard Enter or Space - Opens or closes the text.
 * @keyboard Escape - Closes the text. Focus stays on the button.
 */
export class AnaToggletip extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    icon: { reflect: true },
    placement: { reflect: true },
    /** @ignore */
    open: { state: true },
  };

  static styles = [
    tipStyles,
    css`
      :host {
        vertical-align: middle;
      }
      button {
        position: relative;
        display: grid;
        place-items: center;
        width: var(--ana-size-control-sm);
        height: var(--ana-size-control-sm);
        padding: 0;
        border: 0;
        border-radius: var(--ana-radius-full);
        background: transparent;
        color: var(--ana-color-text-muted);
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      button:hover,
      button[data-open] {
        background: var(--ana-color-action-secondary-default);
        color: var(--ana-color-action-secondary-text);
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
      .tip {
        /* The focus ring of a link has to be visible on this background. */
        --ana-color-border-focus: var(--ana-color-text-inverse);
        max-width: min(280px, calc(100vw - var(--ana-space-4)));
        padding: var(--ana-space-2) var(--ana-space-3);
        text-wrap: pretty;
      }
      ::slotted(a) {
        color: inherit;
      }
      @media (prefers-reduced-motion: no-preference) {
        button {
          transition: transform var(--ana-motion-duration-press) var(--ana-motion-easing-out);
        }
        button:active {
          transform: scale(var(--ana-motion-scale-press));
        }
      }
    `,
  ];

  constructor() {
    super();
    /** What the text is about, like "About storage". Always needed, because screen readers read it as the name of the button. */
    this.label = '';
    /**
     * What the button looks like. `add` changes into a cross when it is open. `info` stays the same and gets a background.
     * Use one of the two in the whole product.
     * @type {'add' | 'info'}
     */
    this.icon = 'add';
    /**
     * Side where the text opens. It moves to the other side if there is no room.
     * @type {'top' | 'bottom'}
     */
    this.placement = 'top';
    /** @ignore */
    this.open = false;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.moves?.abort();
    this.open = false;
  }

  /** @private */
  handleBeforeToggle({ target: tip, newState }) {
    this.open = newState === 'open';
    // Nobody sees it before it has the right place, but the keyboard can already go to a link in it.
    if (this.open) tip.style.opacity = 0;
    // Focus on a link in the text would get lost, so it goes back to the button.
    else if (this !== document.activeElement && this.contains(document.activeElement)) this.renderRoot.querySelector('button').focus();
  }

  /** @private */
  handleToggle({ target: tip }) {
    this.moves?.abort();
    if (this.open) {
      const place = () => placeTip(tip, this.renderRoot.querySelector('button'), this.placement);
      place();
      tip.style.opacity = '';
      this.moves = new AbortController();
      const { signal } = this.moves;
      document.addEventListener('scroll', place, { signal, capture: true, passive: true });
      window.addEventListener('resize', place, { signal });
    }
    this.dispatchEvent(new Event('toggle'));
  }

  render() {
    return html`
      <button type="button" popovertarget="tip" aria-label=${this.label} ?data-open=${this.open}>
        <ana-icon icon=${this.open && this.icon === 'add' ? 'close' : this.icon} size="sm"></ana-icon>
      </button>
      <div class="tip" id="tip" popover @beforetoggle=${this.handleBeforeToggle} @toggle=${this.handleToggle}><slot></slot></div>
    `;
  }
}

customElements.define('ana-toggletip', AnaToggletip);
