import { LitElement, css, html } from 'lit';

// Only one tooltip is open at a time. If one is open, the next one skips the wait.
let current = null;

const GAP = 8;

/**
 * Shows a short hint about a control on hover and on keyboard focus.
 * Never put something in it that people need, because it does not open on touch.
 *
 * @element ana-tooltip
 * @slot - The control that the hint is about, like an ana-button.
 * @keyboard Tab - Moves to the control and opens the hint at once. The hint closes when you leave.
 * @keyboard Escape - Closes the hint. Focus stays on the control.
 */
export class AnaTooltip extends LitElement {
  static properties = {
    text: {},
    placement: { reflect: true },
  };

  static styles = css`
    :host {
      display: inline-block;
    }
    .tip {
      position: fixed;
      inset: auto;
      box-sizing: border-box;
      width: max-content;
      max-width: min(240px, calc(100vw - var(--ana-space-4)));
      margin: 0;
      padding: var(--ana-space-1) var(--ana-space-2);
      border: 0;
      border-radius: var(--ana-radius-sm);
      background: var(--ana-color-surface-inverse);
      color: var(--ana-color-text-inverse);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
      text-wrap: balance;
    }

    /* Grows from the control, never from nothing. Leaves faster than it came. */
    @media (prefers-reduced-motion: no-preference) {
      .tip {
        opacity: 0;
        transform: scale(var(--ana-motion-scale-enter));
        transition-property: opacity, transform, display, overlay;
        transition-duration: var(--ana-motion-duration-exit);
        transition-timing-function: var(--ana-motion-easing-out);
        transition-behavior: allow-discrete;
      }
      .tip:popover-open {
        opacity: 1;
        transform: none;
        transition-duration: var(--ana-motion-duration-enter);
      }
      @starting-style {
        .tip:popover-open {
          opacity: 0;
          transform: scale(var(--ana-motion-scale-enter));
        }
      }
      .tip[data-instant] {
        transition: none;
      }
    }
  `;

  constructor() {
    super();
    /** The hint, in a few words. */
    this.text = '';
    /**
     * Side where the hint opens. It moves to the other side if there is no room.
     * @type {'top' | 'bottom'}
     */
    this.placement = 'top';

    this.addEventListener('pointerenter', this.handleEnter);
    this.addEventListener('pointerleave', this.handleLeave);
    this.addEventListener('pointerdown', this.handlePress);
    this.addEventListener('focusin', this.handleFocus);
    this.addEventListener('focusout', () => this.close());
  }

  /** @private */
  get tip() {
    return this.renderRoot.querySelector('.tip');
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.close();
  }

  /** @private */
  wait(token) {
    const value = getComputedStyle(this).getPropertyValue(token);
    return parseFloat(value) * (value.trim().endsWith('ms') ? 1 : 1000);
  }

  /** @private */
  handleEnter(event) {
    if (event.pointerType === 'touch') return;
    clearTimeout(this.timer);
    if (current) this.open();
    else this.timer = setTimeout(() => this.open(), this.wait('--ana-motion-delay-open'));
  }

  /** @private */
  handleLeave() {
    // Leaves time to move the pointer onto the hint itself, or to the next control.
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.close(), this.wait('--ana-motion-delay-close'));
  }

  /** @private */
  handlePress() {
    this.pressed = true;
    this.close();
    setTimeout(() => (this.pressed = false));
  }

  /** @private */
  handleFocus() {
    if (!this.pressed) this.open();
  }

  /** @private */
  open() {
    clearTimeout(this.timer);
    if (current === this || !this.text || !this.isConnected) return;
    const instant = Boolean(current);
    current?.close(true);
    current = this;
    this.tip.toggleAttribute('data-instant', instant);
    this.tip.showPopover();
    this.position();
    this.closeOn = new AbortController();
    const { signal } = this.closeOn;
    document.addEventListener('keydown', (event) => event.key === 'Escape' && this.close(), { signal });
    document.addEventListener('scroll', () => this.close(true), { signal, capture: true, passive: true });
  }

  /** @private */
  close(instant = false) {
    clearTimeout(this.timer);
    if (current !== this) return;
    current = null;
    this.closeOn.abort();
    this.tip.toggleAttribute('data-instant', instant);
    if (this.tip.matches(':popover-open')) this.tip.hidePopover();
  }

  /** @private */
  position() {
    const { tip } = this;
    const control = this.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = tip;
    const above = control.top - GAP - height;
    const below = control.bottom + GAP;
    const fits = this.placement === 'top' ? above >= 0 : below + height > innerHeight && above >= 0;
    const center = control.left + control.width / 2;
    const left = Math.max(GAP, Math.min(center - width / 2, document.documentElement.clientWidth - width - GAP));
    tip.style.left = `${left}px`;
    tip.style.top = `${fits ? above : below}px`;
    tip.style.transformOrigin = `${center - left}px ${fits ? height + GAP : -GAP}px`;
  }

  /** @private */
  describe() {
    // Screen readers cannot follow an id into a shadow root, so pass the text itself.
    const [control] = this.renderRoot.querySelector('slot').assignedElements();
    if (!control) return;
    if (control.localName === 'ana-button') control.description = this.text;
    else control.ariaDescription = this.text;
  }

  updated() {
    this.describe();
  }

  render() {
    return html`
      <slot @slotchange=${this.describe}></slot>
      <div class="tip" popover="manual" role="tooltip">${this.text}</div>
    `;
  }
}

customElements.define('ana-tooltip', AnaTooltip);
