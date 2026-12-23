import { LitElement, css, html } from 'lit';
import { finish } from '../finish-styles.js';

/**
 * Holds the button that finishes what someone is doing, like "Add to cart" or "Send", with what belongs to it next to it, like "Cancel".
 * On a phone, every button in it fills the line and is higher. Put the most important button first.
 *
 * @element ana-button-group
 * @slot - One or more ana-button elements. An ana-quantity can come before the button, and stays on the same line.
 * @rule The button that finishes a form or a task MUST be in it, also if it is only one button. In an ana-modal or ana-drawer, the slot `actions` does the same.
 * @rule A button that only starts something, like "Create project", MUST NOT be in it, because it stays small on a phone.
 * @rule You MUST NOT make a button wider with your own styles.
 * @keyboard Tab - Moves to the next button in the group.
 * @keyboard Shift + Tab - Moves to the previous button in the group.
 */
export class AnaButtonGroup extends LitElement {
  static properties = {
    label: {},
    orientation: { reflect: true },
  };

  static styles = css`
    :host {
      display: block;
    }
    div {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ana-space-2);
    }
    /* Below each other, all buttons get the same width. */
    :host([orientation='vertical']) div {
      display: grid;
    }
    ::slotted(ana-quantity) {
      margin-inline-end: var(--ana-space-2);
    }
    @media (max-width: 599px) {
      div {
        ${finish}
      }
      /* More than half, so two buttons are never on one line, but a quantity and a button are. */
      ::slotted(ana-button) {
        flex: 1 0 51%;
      }
    }
  `;

  constructor() {
    super();
    /** What the buttons are for. Only screen readers use it. */
    this.label = '';
    /**
     * Direction of the buttons. Next to each other, they wrap if there is no room.
     * @type {'horizontal' | 'vertical'}
     */
    this.orientation = 'horizontal';
  }

  render() {
    return html`<div role="group" aria-label=${this.label}><slot></slot></div>`;
  }
}

customElements.define('ana-button-group', AnaButtonGroup);
