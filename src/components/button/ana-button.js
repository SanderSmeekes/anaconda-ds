import { frost, pressed, shine } from '../gloss-styles.js';
import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { focusRing } from '../focus-styles.js';
import { ring, turn } from '../spinner-styles.js';
import '../icon/ana-icon.js';

// Safari on iPhone only shows the pressed state when something listens for touches.
const allowPress = { handleEvent() {}, passive: true };

/**
 * Starts an action, like saving, sending or deleting. Use it when someone does something, and not when they go to another page.
 *
 * @element ana-button
 * @slot - The label. Start with a verb, like "Save changes".
 * @rule A page SHOULD have only one primary button. Other cards use `secondary`. An open modal or drawer has its own.
 * @rule `critical` MUST only be for deleting something, or for an action you cannot undo.
 * @rule Deleting or ending something, like a subscription, MUST ask first in an ana-modal, also if it is something small. After that, you MAY also offer Undo.
 * @rule It MUST NOT be `disabled` because a form is not complete. Let people press it, and show what is missing.
 * @rule The text of a `critical` button MUST say exactly what happens, like "Delete account".
 * @rule A `critical` button MUST NOT be next to a primary button.
 * @rule It MUST start an action. To go to another page, use a link: `<a class="ana-link" href="…">`. The next or the last step of one task is not another page, so that is a button.
 * @rule A `text` button MUST NOT be the only button of a form or a card, because people do not see it well enough.
 * @rule A button with `icon-only` MUST still have a text. It SHOULD be in an ana-tooltip.
 * @rule If the action takes time, the button SHOULD use `loading`.
 * @rule After something is saved and people stay on the page, the button MUST say so with `done`. If something changed in another place, a message in that card MAY come with it.
 * @instead .ana-link - It goes to another page.
 * @instead ana-switch - It turns something on or off, and stays like that.
 * @never `icon-only` without a text in the button - The text is the name for a screen reader.
 * @never `icon-only` without `icon` - Then the button is empty.
 * @never `done` without `done-label` - Then nobody sees that it worked.
 * @never `type="submit"` outside an `ana-button-group` - On a phone it does not fill the line.
 * @keyboard Tab - Moves to the button. A disabled button is skipped.
 * @keyboard Enter - Starts the action.
 * @keyboard Space - Starts the action.
 */
export class AnaButton extends FormControl {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    variant: { reflect: true },
    size: { reflect: true },
    icon: {},
    iconOnly: { type: Boolean, reflect: true, attribute: 'icon-only' },
    disabled: { type: Boolean, reflect: true },
    loading: { type: Boolean, reflect: true },
    done: { type: Boolean, reflect: true },
    doneLabel: { attribute: 'done-label' },
    description: {},
    type: {},
  };

  static styles = css`
    :host {
      --side: 1;
      display: inline-block;
    }
    :host(:dir(rtl)) {
      --side: -1;
    }
    button {
      position: relative;
      display: grid;
      place-items: center;
      box-sizing: border-box;
      width: 100%;
      /* On a phone, the button that finishes a task is higher. See finish-styles.js. */
      min-height: var(--finish-height, var(--ana-size-control-md));
      padding: 0 var(--ana-space-3);
      border: 0;
      border-radius: var(--ana-radius-md);
      --fill: var(--ana-color-action-primary-default);
      ${shine}
      color: var(--ana-color-action-primary-text);
      font: var(--ana-font-weight-semibold) var(--finish-text, var(--ana-font-size-sm)) / var(--finish-line, var(--ana-font-line-height-sm))
        var(--ana-font-family-body);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    /* A finger needs more room than the button shows. */
    @media (pointer: coarse) {
      button::after {
        content: '';
        position: absolute;
        inset: calc(-1 * var(--ana-space-1)) 0;
      }
    }
    button:hover {
      --fill: var(--ana-color-action-primary-hover);
    }
    button:focus-visible {
      ${focusRing}
    }

    /* The label keeps its place while loading, so the width does not jump. */
    .label,
    .done,
    .spinner {
      grid-area: 1 / 1;
    }
    .label,
    .done {
      display: inline-flex;
      align-items: center;
      gap: var(--ana-space-2);
    }
    /* Cuts off the space above the capitals and below the baseline, so the text is in the real middle. */
    .text {
      text-box: trim-both cap alphabetic;
    }
    /* A square. The text is still there for screen readers. */
    :host([icon-only]) button {
      width: var(--finish-height, var(--ana-size-control-md));
      padding: 0;
    }
    :host([icon-only][size='sm']) button {
      width: var(--ana-size-control-sm);
    }
    :host([icon-only]) .text,
    .said {
      position: absolute;
      overflow: hidden;
      width: 1px;
      height: 1px;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    .spinner::before {
      --ring: 1.25em;
      ${ring}
    }
    :host(:not([loading])) .spinner,
    :host([loading]) :is(.label, .done),
    :host(:not([done])) .done,
    :host([done]) .label {
      opacity: 0;
    }
    :host([loading]) button {
      cursor: progress;
    }
    :host([loading]) .spinner::before {
      ${turn}
    }
    @keyframes spin {
      to {
        transform: rotate(1turn);
      }
    }

    :host([variant='secondary']) button {
      --fill: var(--ana-color-action-secondary-default);
      ${frost}
      color: var(--ana-color-action-secondary-text);
    }
    :host([variant='secondary']) button:hover {
      --fill: var(--ana-color-action-secondary-hover);
    }

    :host([variant='critical']) button {
      --fill: var(--ana-color-action-critical-default);
      color: var(--ana-color-action-critical-text);
    }
    :host([variant='critical']) button:hover {
      --fill: var(--ana-color-action-critical-hover);
    }

    :host(:is([variant='ghost'], [variant='text'])) button {
      box-shadow: var(--halo, none);
    }
    :host([variant='ghost']) button {
      background: transparent;
      color: var(--ana-color-text-default);
    }
    :host([variant='ghost']) button:hover {
      background: var(--ana-color-action-secondary-default);
    }

    /* Takes the colour of the text around it, so it fits on every background. */
    :host([variant='text']) button,
    :host([variant='text']) button:hover {
      background: transparent;
      color: inherit;
    }
    :host([variant='text']) .text {
      text-decoration: underline;
      text-decoration-color: color-mix(in srgb, currentColor 55%, transparent);
      text-decoration-thickness: 1px;
      text-underline-offset: 0.25em;
    }
    :host([variant='text']) button:hover .text {
      text-decoration-color: currentColor;
    }

    :host([size='sm']) button {
      min-height: var(--ana-size-control-sm);
    }
    /* Not with only an icon. That is a square, and space at the sides pushes the icon out of the middle. */
    :host([size='sm']:where(:not([icon-only]))) button {
      padding: 0 var(--ana-space-2);
    }

    /* No fill, so no space for it either. The text lines up with the text above and below it. */
    :host([variant='text']) button {
      padding: 0;
      border-radius: var(--ana-radius-sm);
    }

    :host(:disabled) button:disabled {
      background: var(--ana-color-action-disabled-default);
      box-shadow: none;
      color: var(--ana-color-action-disabled-text);
      cursor: not-allowed;
    }
    :host(:is([variant='ghost'], [variant='text'])) button:disabled {
      background: transparent;
    }

    :host(:not([variant='text'], :disabled, [loading])) button:active {
      ${pressed}
    }

    /* Press and loading move. Hover stays instant. */
    @media (prefers-reduced-motion: no-preference) {
      button {
        transition-property: transform, box-shadow;
        transition-duration: var(--ana-motion-duration-press);
        transition-timing-function: var(--ana-motion-easing-out);
      }
      button:active:not(:disabled, [aria-disabled='true']) {
        transform: scale(var(--ana-motion-scale-press));
      }
      /* An arrow goes a bit to where the button takes you. */
      ana-icon {
        transition: translate var(--ana-motion-duration-move) var(--ana-motion-easing-out);
      }
      @media (hover: hover) {
        button:hover:not(:disabled) ana-icon:is([icon='next'], [icon='external']) {
          translate: calc(var(--side) * 2px) 0;
        }
        button:hover:not(:disabled) ana-icon[icon='back'] {
          translate: calc(var(--side) * -2px) 0;
        }
      }
      :host([variant='text']) .text {
        transition: text-decoration-color var(--ana-motion-duration-move) var(--ana-motion-easing-out);
      }
      .label,
      .done,
      .spinner {
        transition-property: opacity, transform, filter;
        transition-duration: var(--ana-motion-duration-move);
        transition-timing-function: var(--ana-motion-easing-out);
      }
      :host(:not([loading])) .spinner,
      :host([loading]) :is(.label, .done),
      :host(:not([done])) .done,
      :host([done]) .label {
        transform: scale(var(--ana-motion-scale-enter));
        filter: blur(var(--ana-motion-blur-swap));
      }
    }
    /* High contrast: without a background, a line shows where the button is. */
    @media (forced-colors: active) {
      :host(:not([variant='text'])) button {
        border: var(--ana-border-width-default) solid ButtonBorder;
      }
      :host(:is(:not([variant]), [variant='primary']):not(:disabled)) button {
        outline: var(--ana-border-width-default) solid ButtonBorder;
      }
      button:focus-visible {
        outline: var(--ana-border-width-focus) solid Highlight;
      }
      :host(:disabled) button {
        border-color: GrayText;
        color: GrayText;
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.internals = this.attachInternals();
    /**
     * How much attention the button asks for. Use `critical` only to delete something or for an action you cannot undo.
     * Use `text` for an action that belongs to a message. It takes the colour of the text around it.
     * @type {'primary' | 'secondary' | 'ghost' | 'text' | 'critical'}
     */
    this.variant = 'primary';
    /**
     * Height of the button.
     * @type {'sm' | 'md'}
     */
    this.size = 'md';
    /** Name of an icon before the text, like `add`. See ana-icon for the names. */
    this.icon = '';
    /** Shows only the icon. Still write the text, because screen readers need it, and put the button in an ana-tooltip. */
    this.iconOnly = false;
    /** Blocks the action. */
    this.disabled = false;
    /** Shows that the action is running and ignores new clicks. The button keeps focus. */
    this.loading = false;
    /** Shows `done-label` for three seconds, and then the button is as before. Turn it on when the action worked. */
    this.done = false;
    /** What the button says when the action worked, like "Saved". The button already has room for it, so it never gets wider. */
    this.doneLabel = '';
    /** Extra text for screen readers. ana-tooltip fills this in. */
    this.description = '';
    /**
     * What the button does inside a form.
     * @type {'button' | 'submit' | 'reset'}
     */
    this.type = 'button';
  }

  updated(changed) {
    if (!changed.has('done')) return;
    clearTimeout(this.wait);
    /** @ignore */
    if (this.done) this.wait = setTimeout(() => (this.done = false), 3000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this.wait);
    this.done = false;
  }

  /** @private */
  handleClick(event) {
    if (this.loading) {
      event.stopPropagation();
      return;
    }
    // A button in a shadow root cannot reach the form by itself.
    if (this.type === 'submit') this.internals.form?.requestSubmit();
    if (this.type === 'reset') this.internals.form?.reset();
  }

  render() {
    return html`
      <button
        type="button"
        ?disabled=${this.isDisabled}
        aria-disabled=${this.loading ? 'true' : nothing}
        aria-busy=${this.loading ? 'true' : nothing}
        aria-description=${this.description || nothing}
        @click=${this.handleClick}
        @touchstart=${allowPress}
      >
        <span class="label"
          >${this.icon ? html`<ana-icon icon=${this.icon} size="sm"></ana-icon>` : nothing}<span class="text"><slot></slot></span
        ></span>
        ${this.doneLabel ? html`<span class="done" aria-hidden="true"><ana-icon icon="check" size="sm"></ana-icon><span class="text">${this.doneLabel}</span></span>` : nothing}
        <span class="spinner"></span>
      </button>
      ${this.doneLabel ? html`<span class="said" role="status">${this.done ? this.doneLabel : ''}</span>` : nothing}
    `;
  }
}

customElements.define('ana-button', AnaButton);
