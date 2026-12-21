import { LitElement, css, html, nothing } from 'lit';
import { icons } from './icons.js';

const SVG = 'http://www.w3.org/2000/svg';

/**
 * A small drawing that helps people find something faster. It takes the colour of the text around it.
 * Next to text it is decoration, so screen readers skip it. Give it a label if there is no text.
 *
 * @element ana-icon
 * @keyboard none - An icon is not a control, so the keyboard skips it. For an icon you can press, use ana-button with `icon-only`.
 */
export class AnaIcon extends LitElement {
  static properties = {
    name: { reflect: true },
    size: { reflect: true },
    label: {},
  };

  static styles = css`
    :host {
      display: inline-block;
      flex: none;
      width: var(--ana-size-icon-md);
      height: var(--ana-size-icon-md);
      vertical-align: middle;
    }
    :host([size='sm']) {
      width: var(--ana-size-icon-sm);
      height: var(--ana-size-icon-sm);
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `;

  constructor() {
    super();
    /**
     * Which icon. Choose it by what it means, not by how it looks.
     * @type {'add' | 'check' | 'close' | 'delete' | 'edit' | 'external' | 'hide' | 'info' | 'notifications' | 'open' | 'search' | 'settings' | 'show' | 'user' | 'warning'}
     */
    this.name = '';
    /**
     * Size. Use `sm` next to text of 14 or smaller.
     * @type {'sm' | 'md'}
     */
    this.size = 'md';
    /** What the icon says, only if there is no text next to it. */
    this.label = '';
  }

  render() {
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    for (const [tag, attributes] of icons[this.name] ?? []) {
      const part = document.createElementNS(SVG, tag);
      for (const [key, value] of Object.entries(attributes)) part.setAttribute(key, value);
      svg.append(part);
    }
    return html`<span
      role=${this.label ? 'img' : nothing}
      aria-label=${this.label || nothing}
      aria-hidden=${this.label ? nothing : 'true'}
      >${svg}</span
    >`;
  }
}

customElements.define('ana-icon', AnaIcon);
