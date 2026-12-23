import { LitElement, css, html, nothing } from 'lit';
import { focusRing } from '../focus-styles.js';
import { solidGlass, topLight } from '../gloss-styles.js';
import '../icon/ana-icon.js';
import './ana-menu-item.js';

const GAP = 8;

/**
 * A button that opens a short list of links and buttons. Use it for the account of someone in the header,
 * or for the things you can do with one row or card. It opens on top of the page and closes when you choose something.
 *
 * @element ana-menu
 * @slot - The rows, each an `ana-menu-item`.
 * @slot button - What you see in the button, like an `ana-avatar`. It MUST NOT be a control itself. Without it, you see three dots.
 * @fires toggle - When it opens or closes. Read `open`.
 * @rule If you see letters in the button, like the initials in an avatar, the `label` MUST start with them. Someone who talks to the computer says what they see.
 * @rule It SHOULD have 2 to 7 rows. For more, make a page.
 * @rule It MUST NOT hide the most important thing on a page. Give that its own button.
 * @rule It MUST NOT be used to choose a value in a form. Use `ana-select` for that.
 * @instead ana-select - People choose a value in a form.
 * @instead ana-tabs - People go back and forth between views of the same thing.
 * @keyboard Tab - Moves to the button. If it is open, the next Tab goes to the first row. After the last row, it closes.
 * @keyboard Enter or Space - Opens or closes it.
 * @keyboard Arrow down or Arrow up - Opens it, and goes to the next or the previous row.
 * @keyboard Home or End - Goes to the first or the last row.
 * @keyboard Escape - Closes it. Focus goes back to the button.
 */
export class AnaMenu extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    heading: {},
    help: {},
    placement: { reflect: true },
    /** @ignore */
    open: { state: true },
  };

  static styles = css`
    :host {
      display: inline-block;
      vertical-align: middle;
    }
    button {
      position: relative;
      display: grid;
      place-items: center;
      min-width: var(--ana-size-control-md);
      height: var(--ana-size-control-md);
      padding: 0 var(--ana-space-1);
      border: 0;
      border-radius: var(--ana-radius-full);
      background: transparent;
      color: var(--ana-color-text-default);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    button:hover,
    button[data-open] {
      background: var(--ana-color-action-secondary-hover);
    }
    button:focus-visible {
      ${focusRing}
      box-shadow: var(--halo, none);
    }
    /* A finger needs more room than the button shows. */
    @media (pointer: coarse) {
      button::after {
        content: '';
        position: absolute;
        inset: calc(-1 * var(--ana-space-1));
      }
    }

    .panel {
      position: fixed;
      inset: auto;
      box-sizing: border-box;
      width: max-content;
      min-width: min(200px, calc(100vw - 2 * var(--ana-space-2)));
      max-width: min(320px, calc(100vw - 2 * var(--ana-space-2)));
      max-height: calc(100dvh - 2 * var(--ana-space-2));
      margin: 0;
      padding: var(--ana-space-2);
      border: var(--ana-border-width-default) solid var(--ana-color-border-default);
      border-radius: var(--ana-radius-lg);
      ${solidGlass}
      color: var(--ana-color-text-default);
      box-shadow:
        ${topLight},
        var(--ana-shadow-floating);
      overscroll-behavior: contain;
    }
    .title {
      margin: 0 0 var(--ana-space-2);
      padding: var(--ana-space-2) var(--ana-space-2) var(--ana-space-3);
      border-block-end: var(--ana-border-width-default) solid var(--ana-color-border-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
      overflow-wrap: anywhere;
    }
    .heading {
      display: block;
      font-weight: var(--ana-font-weight-semibold);
    }
    .help {
      color: var(--ana-color-text-muted);
    }

    /* Grows from the button. Leaves faster than it came. */
    @media (prefers-reduced-motion: no-preference) {
      button {
        transition: transform var(--ana-motion-duration-press) var(--ana-motion-easing-out);
      }
      button:active {
        transform: scale(var(--ana-motion-scale-press));
      }
      .panel {
        opacity: 0;
        transform: scale(var(--ana-motion-scale-enter));
        transition-property: opacity, transform, display, overlay;
        transition-duration: var(--ana-motion-duration-exit);
        transition-timing-function: var(--ana-motion-easing-out);
        transition-behavior: allow-discrete;
      }
      .panel:popover-open {
        opacity: 1;
        transform: none;
        transition-duration: var(--ana-motion-duration-enter);
      }
      @starting-style {
        .panel:popover-open {
          opacity: 0;
          transform: scale(var(--ana-motion-scale-enter));
        }
      }
    }
  `;

  constructor() {
    super();
    /** Name of the button, like "Your account, Mia Chen". Always needed, because screen readers read it. */
    this.label = '';
    /** A line above the rows, like the name of the person. Leave it empty to hide it. */
    this.heading = '';
    /** A second line below the heading, like an email address. */
    this.help = '';
    /**
     * Side of the button that the list lines up with. It moves if there is no room.
     * @type {'start' | 'end'}
     */
    this.placement = 'end';
    /** @ignore */
    this.open = false;
    this.addEventListener('focusout', this.handleFocusOut);
    this.addEventListener('keydown', this.handleKeydown);
    this.addEventListener('click', this.handleClick);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.moves?.abort();
    this.open = false;
  }

  /** @private */
  get button() {
    return this.renderRoot.querySelector('button');
  }

  /** @private */
  get panel() {
    return this.renderRoot.querySelector('.panel');
  }

  /** @private */
  handleFocusOut({ relatedTarget }) {
    // The focus went to something else on the page. Without a target, someone went to another window, and it stays open.
    if (this.open && relatedTarget && !this.contains(relatedTarget)) this.panel.hidePopover();
  }

  /** @private */
  handleClick({ target }) {
    if (this.open && target.closest('ana-menu-item')) this.panel.hidePopover();
  }

  /** @private */
  handleKeydown(event) {
    const { key } = event;
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) return;
    if (!this.open && ['Home', 'End'].includes(key)) return;
    event.preventDefault();
    if (!this.open) this.panel.showPopover();
    const rows = [...this.querySelectorAll('ana-menu-item')];
    const now = rows.indexOf(document.activeElement);
    const next = { ArrowDown: now + 1, ArrowUp: now < 0 ? -1 : now - 1, Home: 0, End: -1 }[key];
    rows.at(next % rows.length)?.focus();
  }

  /** @private */
  handleBeforeToggle({ newState }) {
    this.open = newState === 'open';
    // Nobody sees it before it has the right place, but the keyboard can already go to a row.
    if (this.open) this.panel.style.opacity = 0;
    // Focus on a row would get lost, so it goes back to the button.
    else if (this !== document.activeElement && this.contains(document.activeElement)) this.button.focus();
  }

  /** @private */
  handleToggle() {
    this.moves?.abort();
    if (this.open) {
      this.place();
      this.moves = new AbortController();
      const { signal } = this.moves;
      const place = () => this.place();
      document.addEventListener('scroll', place, { signal, capture: true, passive: true });
      window.addEventListener('resize', place, { signal });
    }
    this.dispatchEvent(new Event('toggle'));
  }

  /** @private */
  place() {
    const { panel } = this;
    const button = this.button.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = panel;
    const { clientWidth } = document.documentElement;
    const toLeft = (this.placement === 'end') === (getComputedStyle(this).direction === 'ltr');
    const wanted = toLeft ? button.right - width : button.left;
    const left = Math.max(GAP, Math.min(wanted, clientWidth - width - GAP));
    const above = button.bottom + GAP + height > innerHeight && button.top - GAP - height >= 0;
    // A menu that fits nowhere stays inside the screen.
    const top = above ? button.top - GAP - height : Math.max(GAP, Math.min(button.bottom + GAP, innerHeight - height - GAP));
    panel.style.left = `${left}px`;
    panel.style.top = `${top}px`;
    panel.style.transformOrigin = `${button.left + button.width / 2 - left}px ${above ? '100%' : '0'}`;
    panel.style.opacity = '';
  }

  render() {
    return html`
      <button type="button" popovertarget="panel" aria-label=${this.label} ?data-open=${this.open}>
        <slot name="button"><ana-icon icon="more"></ana-icon></slot>
      </button>
      <div class="panel" id="panel" popover @beforetoggle=${this.handleBeforeToggle} @toggle=${this.handleToggle}>
        ${this.heading
          ? html`<p class="title">
              <span class="heading">${this.heading}</span>${this.help ? html`<span class="help">${this.help}</span>` : nothing}
            </p>`
          : nothing}
        <div role="list"><slot></slot></div>
      </div>
    `;
  }
}

customElements.define('ana-menu', AnaMenu);
