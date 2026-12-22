import { LitElement, css, html, nothing } from 'lit';
import { icons, pairs } from './icons.js';

const SVG = 'http://www.w3.org/2000/svg';

const isPair = (a, b) => pairs.some((pair) => pair.includes(a) && pair.includes(b));
const lessMotion = matchMedia('(prefers-reduced-motion: reduce)');

// A build can write the time of a token in seconds, to make it shorter.
const milliseconds = (time) => parseFloat(time) * (time.trim().endsWith('ms') ? 1 : 1000);

const draw = (tag, attributes) => {
  const part = document.createElementNS(SVG, tag);
  for (const [key, value] of Object.entries(attributes)) part.setAttribute(key, value);
  return part;
};

/**
 * A small drawing that helps people find something faster. It takes the colour of the text around it.
 * A few icons change shape into each other when you change `icon`, like `show` and `hide`. You do not have to do anything for that.
 * Next to text it is decoration, so screen readers skip it. Give it a label if there is no text.
 *
 * @element ana-icon
 * @rule An icon without text next to it MUST have a `label`.
 * @rule It SHOULD only be there if it helps people find something faster.
 * @rule It MUST NOT be on every button or in front of every title.
 * @keyboard none - An icon is not a control, so the keyboard skips it. For an icon you can press, use ana-button with `icon-only`.
 */
export class AnaIcon extends LitElement {
  static properties = {
    icon: { reflect: true },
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
    /** @ignore */
    this.svg = draw('svg', { viewBox: '0 0 24 24' });
    /**
     * Which icon. Choose it by what it means, not by how it looks.
     * @type {'add' | 'back' | 'check' | 'close' | 'collapse' | 'delete' | 'edit' | 'external' | 'hide' | 'info' | 'less' | 'next' | 'notifications' | 'open' | 'search' | 'settings' | 'show' | 'user' | 'warning'}
     */
    this.icon = '';
    /**
     * Size. Use `sm` next to text of 14 or smaller.
     * @type {'sm' | 'md'}
     */
    this.size = 'md';
    /** What the icon says, only if there is no text next to it. */
    this.label = '';
  }

  willUpdate(changed) {
    if (!changed.has('icon')) return;
    const before = changed.get('icon');
    if (this.createMorph && isPair(before, this.icon) && !lessMotion.matches) this.changeShape(before);
    else this.show();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.motion) this.show();
  }

  /** @private */
  async show() {
    this.motion?.cancel();
    this.motion = null;
    this.morph?.destroy();
    this.morph = null;
    this.svg.replaceChildren(...(icons[this.icon] ?? []).map(([tag, attributes]) => draw(tag, attributes)));
    // Only an icon that can change loads the code for it.
    if (!this.createMorph && pairs.flat().includes(this.icon)) ({ createMorph: this.createMorph } = await import('morphicons/dom'));
  }

  /** @private */
  changeShape(before) {
    if (!this.morph) {
      const path = draw('path', {});
      this.svg.replaceChildren(path);
      this.morph = this.createMorph(path, icons[before]);
    }
    // Halfway, it goes on from the shape it has at that moment.
    this.motion?.cancel();
    const tokens = getComputedStyle(this);
    const motion = this.svg.animate(null, {
      duration: milliseconds(tokens.getPropertyValue('--ana-motion-duration-move')),
      easing: tokens.getPropertyValue('--ana-motion-easing-out'),
    });
    this.motion = motion;
    const target = icons[this.icon];
    const frame = () => {
      if (this.motion !== motion) return;
      const { progress } = motion.effect.getComputedTiming();
      if (progress === null || motion.playState === 'finished') {
        this.show();
        return;
      }
      this.morph.seek(target, progress);
      requestAnimationFrame(frame);
    };
    frame();
  }

  render() {
    return html`<span
      role=${this.label ? 'img' : nothing}
      aria-label=${this.label || nothing}
      aria-hidden=${this.label ? nothing : 'true'}
      >${this.svg}</span
    >`;
  }
}

customElements.define('ana-icon', AnaIcon);
