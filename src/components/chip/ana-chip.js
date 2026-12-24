import { LitElement, css, html, nothing } from 'lit';
import { focusRing } from '../focus-styles.js';
import '../icon/ana-icon.js';
import { Language } from '../words.js';

/**
 * Something that someone chose, like a person, with a cross to take it out again. The page takes it out, after `close`.
 *
 * @element ana-chip
 * @slot start - Something small before the name, like an `ana-avatar` with `size="sm"`.
 * @fires close - When someone presses the cross. Take the chip out of the page.
 * @rule It MUST be for something that someone chose. To see fewer things in a list, use `ana-filter`. For a status, use `ana-badge`.
 * @rule After `close`, the page MUST move the focus to the next chip, or to the place where people choose.
 * @rule It MUST be possible to choose the same thing again, so the page does not have to ask first.
 * @instead ana-badge - It is a status, and nobody can take it out.
 * @instead ana-filter - It makes a list shorter.
 * @keyboard Tab - Moves to the cross.
 * @keyboard Enter or Space - Takes it out.
 */
export class AnaChip extends LitElement {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
  };

  static styles = css`
    :host {
      display: inline-flex;
      max-width: 100%;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: var(--ana-space-2);
      min-width: 0;
      min-height: var(--ana-size-control-md);
      box-sizing: border-box;
      padding-inline: var(--ana-space-3) var(--ana-space-1);
      border-radius: var(--ana-radius-full);
      /* Flat, with only a line around it, because the chip itself is not a button. */
      border: var(--ana-border-width-default) solid var(--ana-color-border-default);
      background: var(--ana-color-surface-raised);
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-semibold) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
    /* A round avatar follows the round end. */
    .chip.with-start {
      padding-inline-start: var(--ana-space-1);
    }
    .label {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    slot {
      display: flex;
      flex: none;
    }
    slot[hidden] {
      display: none;
    }
    button {
      position: relative;
      display: grid;
      flex: none;
      place-items: center;
      width: var(--ana-size-control-sm);
      height: var(--ana-size-control-sm);
      padding: 0;
      border: 0;
      border-radius: var(--ana-radius-full);
      background: transparent;
      color: inherit;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    button:hover {
      background: var(--ana-color-action-secondary-hover);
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
    @media (prefers-reduced-motion: no-preference) {
      button {
        transition: transform var(--ana-motion-duration-press) var(--ana-motion-easing-out);
      }
      button:active {
        transform: scale(var(--ana-motion-scale-press));
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** What someone chose, like the name of a person. Always needed. */
    this.label = '';
  }

  /** @private */
  handleSlot({ target }) {
    // An empty slot would still leave a gap before the name.
    target.hidden = target.assignedElements().length === 0;
    target.parentElement.classList.toggle('with-start', !target.hidden);
  }

  render() {
    return html`
      <span class="chip">
        <slot name="start" hidden @slotchange=${this.handleSlot}></slot>
        <span class="label" title=${this.label || nothing}>${this.label}</span>
        <button type="button" aria-label=${this.language.words.takeOut(this.label)} @click=${() => this.dispatchEvent(new Event('close'))}>
          <ana-icon icon="close" size="sm"></ana-icon>
        </button>
      </span>
    `;
  }
}

customElements.define('ana-chip', AnaChip);
