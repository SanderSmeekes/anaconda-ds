import { LitElement, css, html } from 'lit';

/**
 * Keeps buttons that belong together in one place, with the same space between them.
 * Put the most important button first.
 *
 * @element ana-button-group
 * @slot - Two or more ana-button elements.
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
