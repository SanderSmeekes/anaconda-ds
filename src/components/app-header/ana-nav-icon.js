import { LitElement, css, html, nothing } from 'lit';
import { focusRing } from '../focus-styles.js';
import { lessMotion, movement } from '../motion.js';
import '../icon/ana-icon.js';

/**
 * A button or a link with only an icon, in the slot `actions` of `ana-app-header`. It can have a number, like the products in a cart or the new messages.
 *
 * @element ana-nav-icon
 * @rule The `label` MUST say what it is, like "Cart". A screen reader reads the number after it.
 * @rule The number MUST be about something that waits for this person. It MUST NOT be there to get attention.
 * @rule There SHOULD be at most three in a header, with the avatar counted.
 * @keyboard Tab - Moves to it.
 * @keyboard Enter - Opens the page or does the action.
 * @keyboard Space - Does the action, if it is not a link.
 */
export class AnaNavIcon extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    icon: {},
    href: {},
    count: {},
  };

  static styles = css`
    :host {
      display: inline-block;
      flex: none;
    }
    :is(a, button) {
      position: relative;
      display: grid;
      place-items: center;
      box-sizing: border-box;
      width: var(--ana-size-control-md);
      height: var(--ana-size-control-md);
      padding: 0;
      border: 0;
      border-radius: var(--ana-radius-full);
      background: transparent;
      color: var(--ana-color-text-default);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    :is(a, button):hover {
      background: var(--ana-color-action-secondary-default);
    }
    :is(a, button):focus-visible {
      ${focusRing}
      box-shadow: var(--halo, none);
    }
    /* On the corner of the icon. A longer number grows to the outside, so the icon stays visible. */
    .count {
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 50%;
      box-sizing: border-box;
      min-width: var(--ana-size-icon-sm);
      height: var(--ana-size-icon-sm);
      padding-inline: var(--ana-space-1);
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-action-primary-default);
      color: var(--ana-color-action-primary-text);
      font: var(--ana-font-weight-semibold) var(--ana-font-size-xs) / var(--ana-font-line-height-xs)
        var(--ana-font-family-body);
      font-variant-numeric: tabular-nums;
      text-align: center;
    }
    @media (prefers-reduced-motion: no-preference) {
      :is(a, button) {
        transition: transform var(--ana-motion-duration-press) var(--ana-motion-easing-out);
      }
      :is(a, button):active {
        transform: scale(var(--ana-motion-scale-press));
      }
    }
    @media (forced-colors: active) {
      .count {
        forced-color-adjust: none;
        background: Highlight;
        color: HighlightText;
      }
    }
  `;

  constructor() {
    super();
    /** What it is. You do not see it, but screen readers say it. */
    this.label = '';
    /** The icon. The names are on the page of `ana-icon`. */
    this.icon = '';
    /** Address of the page. Leave it out for a button, and listen to `click`. */
    this.href = '';
    /** A number on the icon. With 0 or without a number, you see nothing. Above 99, it says 99+. */
    this.count = '';
  }

  updated(changed) {
    // The number moves for a moment when it goes up, so people see that something came in.
    const more = changed.has('count') && changed.get('count') !== undefined && Number(this.count) > Number(changed.get('count'));
    if (!more || lessMotion.matches) return;
    this.renderRoot.querySelector('.count')?.animate({ translate: ['0 50%', '0 0'] }, movement(this, true));
  }

  render() {
    const count = Number(this.count) || 0;
    const shown = count > 99 ? '99+' : count;
    const name = count ? `${this.label}, ${shown}` : this.label;
    const content = html`<ana-icon icon=${this.icon}></ana-icon>${count ? html`<span class="count" aria-hidden="true">${shown}</span>` : nothing}`;
    return this.href
      ? html`<a href=${this.href} aria-label=${name}>${content}</a>`
      : html`<button type="button" aria-label=${name}>${content}</button>`;
  }
}

customElements.define('ana-nav-icon', AnaNavIcon);
