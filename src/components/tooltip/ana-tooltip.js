import { LitElement, html } from 'lit';
import { placeTip, tipStyles } from '../tip-styles.js';

// Only one tooltip is open at a time. If one is open, the next one skips the wait.
let current = null;

/**
 * Shows a short hint about a control on hover and on keyboard focus.
 *
 * @element ana-tooltip
 * @slot - The control that the hint is about, like an ana-button.
 * @rule A button with only an icon SHOULD have one with its name, because not everyone knows what an icon means.
 * @rule It MUST NOT hold something people need, because it does not open on touch.
 * @instead ana-toggletip - It is an explanation, or people on a phone need it too.
 * @never A tooltip with a link or a button in the hint - Nobody can reach it. Use `ana-toggletip`.
 * @keyboard Tab - Moves to the control and opens the hint at once. The hint closes when you leave.
 * @keyboard Escape - Closes the hint. Focus stays on the control.
 */
export class AnaTooltip extends LitElement {
  static properties = {
    text: {},
    placement: { reflect: true },
  };

  static styles = tipStyles;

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
    placeTip(this.tip, this, this.placement);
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
  describe() {
    // Screen readers cannot follow an id into a shadow root, so pass the text itself.
    const [control] = this.renderRoot.querySelector('slot').assignedElements();
    if (!control) return;
    // The hint is often the name of a button with only an icon. Then a screen reader would say it twice.
    const isName = [control.label, control.textContent.trim()].includes(this.text);
    if (control.localName === 'ana-button') control.description = isName ? '' : this.text;
    else control.ariaDescription = isName ? null : this.text;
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
