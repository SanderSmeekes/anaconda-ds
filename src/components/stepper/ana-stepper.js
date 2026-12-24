import { LitElement, css, html, nothing } from 'lit';
import { focusRing } from '../focus-styles.js';
import '../icon/ana-icon.js';
import './ana-step.js';
import { Language } from '../words.js';

/**
 * Shows where someone is in a task with a few steps, what is done and what is still to come.
 * On a narrow screen, a horizontal one becomes a short line like "Step 2 of 3".
 *
 * @element ana-stepper
 * @slot - The steps. Each one is an `ana-step`.
 * @rule It MUST be for steps in one order. For things that happened, like news, use another way to show it.
 * @rule A vertical one MAY show what someone still has to do outside the site, like packing a parcel and bringing it to a shop. Then `current` MUST be what the site really knows, and the rules about buttons, the title and `can-go-back` do not count. If the site cannot know it, use a normal list with numbers in `ana-prose`.
 * @rule It SHOULD have three to six steps. With two, a title like "Step 1 of 2" is enough.
 * @fires back - When someone presses a step that is done. Read `detail`, the number of that step, and go there.
 * @rule The page MUST have its own buttons to go on and back. They are buttons and not links, because all steps are one task.
 * @rule With three steps or more, it SHOULD have `can-go-back`, so someone can repair step 1 without three times back.
 * @rule Going back MUST keep everything that someone filled in, also in the steps after it.
 * @rule It MUST be above the title of the step, and start on the same line as that title. You MUST NOT centre it or give it a width.
 * @rule When someone goes to the next step, the focus MUST go to the title of that step.
 * @instead ana-timeline - It already happened.
 * @instead ana-breadcrumb - It says where a page is on the site.
 * @instead ana-tabs - People can open the parts in any order.
 * @never `can-go-back` without a listener for `back` - Then the step looks like a button and does nothing.
 * @keyboard Tab - With `can-go-back`, moves to the next step that is done. Without it, or on a narrow screen, the keyboard skips it.
 * @keyboard Enter or Space - Goes back to that step.
 */
export class AnaStepper extends LitElement {
  static properties = {
    label: {},
    current: { type: Number, reflect: true },
    orientation: { reflect: true },
    canGoBack: { type: Boolean, attribute: 'can-go-back', reflect: true },
    /** @ignore */
    isShort: { state: true },
  };

  static styles = css`
    :host {
      display: block;
      container-type: inline-size;
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
    }
    ol {
      display: flex;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    /* The name is next to its circle, and the first circle is at the start of the line. So it lines up with the title below it. */
    li {
      --thick: calc(2 * var(--ana-border-width-default));
      --circle: var(--ana-size-control-sm);
      --color: var(--ana-color-border-default);
      position: relative;
      display: flex;
      flex: 0 1 auto;
      align-items: center;
      gap: var(--ana-space-2);
      min-width: 0;
      color: var(--ana-color-text-muted);
    }
    /* The circle and the name together. Of a step that is done, you can press both. */
    .step {
      display: flex;
      align-items: center;
      gap: inherit;
      min-width: 0;
      margin: 0;
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      font: inherit;
      text-align: start;
    }
    button.step {
      border-radius: var(--ana-radius-sm);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    button.step:focus-visible {
      ${focusRing}
    }
    button.step .name span:first-child {
      text-decoration: underline;
      text-decoration-thickness: var(--ana-border-width-default);
      text-underline-offset: var(--ana-space-1);
    }
    button.step:hover .name span:first-child {
      text-decoration-thickness: calc(2 * var(--ana-border-width-default));
    }
    .mark {
      display: grid;
      flex: none;
      box-sizing: border-box;
      place-items: center;
      width: var(--circle);
      height: var(--circle);
      border: var(--thick) solid var(--color);
      border-radius: var(--ana-radius-full);
      font: var(--ana-font-weight-semibold) var(--ana-font-size-sm) / 1 var(--ana-font-family-body);
      font-variant-numeric: tabular-nums;
      text-box: trim-both cap alphabetic;
    }
    /* The line to the next step. All of them are as long as each other, also if one name is longer. */
    li:not(:last-child)::after {
      content: '';
      flex: none;
      width: var(--ana-space-8);
      height: var(--thick);
      margin-inline-end: var(--ana-space-2);
      border-radius: var(--ana-radius-full);
      background: var(--color);
    }
    p {
      margin: 0;
    }
    .text,
    .name {
      display: block;
    }
    .name {
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
      text-wrap: balance;
    }
    .help {
      display: none;
      color: var(--ana-color-text-muted);
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
      text-wrap: pretty;
    }
    .done {
      --color: var(--ana-color-selected-default);
      color: var(--ana-color-text-default);
    }
    .done .mark {
      --fill: var(--color);
      background: var(--fill);
      color: var(--ana-color-selected-mark);
    }
    .now {
      color: var(--ana-color-text-default);
    }
    /* Only the circle: the line after it is still to come. */
    .now .mark {
      --fill: var(--ana-color-selected-default);
      border-color: var(--fill);
    }
    .now .name {
      font-weight: var(--ana-font-weight-semibold);
    }

    :host([orientation='vertical']) ol {
      flex-direction: column;
    }
    :host([orientation='vertical']) li {
      flex: none;
      align-items: start;
      gap: var(--ana-space-3);
    }
    :host([orientation='vertical']) .step {
      align-items: start;
    }
    :host([orientation='vertical']) li:not(:last-child) {
      padding-block-end: var(--ana-space-6);
    }
    :host([orientation='vertical']) li:not(:last-child)::after {
      position: absolute;
      top: var(--circle);
      bottom: 0;
      inset-inline-start: calc((var(--circle) - var(--thick)) / 2);
      width: var(--thick);
      height: auto;
      margin: 0;
      border-radius: 0;
    }
    :host([orientation='vertical']) .name,
    .short .name {
      font-size: inherit;
      line-height: inherit;
    }
    /* The name is on the middle of the circle. */
    :host([orientation='vertical']) .text {
      padding-block-start: calc((var(--circle) - var(--ana-font-line-height-md)) / 2);
    }
    :host([orientation='vertical']) .help {
      display: block;
    }

    .short {
      display: none;
    }
    .short .count {
      color: var(--ana-color-text-muted);
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
    }
    .parts {
      display: flex;
      gap: var(--ana-space-1);
      margin-block-start: var(--ana-space-2);
    }
    .parts span {
      flex: 1;
      height: var(--ana-space-1);
      border-radius: var(--ana-radius-full);
      background: var(--ana-color-border-default);
    }
    .parts .done,
    .parts .now {
      --fill: var(--ana-color-selected-default);
      background: var(--fill);
    }
    @container (max-width: 559px) {
      :host(:not([orientation='vertical'])) .short {
        display: block;
      }
      /* You do not see the list, but a screen reader still reads all steps. */
      :host(:not([orientation='vertical'])) ol {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
      }
    }
    .hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    /* High contrast: the browser takes our colours away, so what is on gets a colour of the system. */
    @media (forced-colors: active) {
      li:not(:last-child)::after {
        background: CanvasText;
      }
      .done .mark {
        forced-color-adjust: none;
        border-color: Highlight;
        background: Highlight;
        color: HighlightText;
      }
      .now .mark {
        border-color: Highlight;
      }
      .parts span {
        box-sizing: border-box;
        border: var(--ana-border-width-default) solid CanvasText;
      }
      .parts :is(.done, .now) {
        border-color: Highlight;
        background: Highlight;
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** What the steps are for, like "Your order". Only screen readers say it. */
    this.label = '';
    /** The number of the step someone is in now. The steps before it are done. With one more than the number of steps, all of them are done. */
    this.current = 1;
    /**
     * Next to each other, or below each other with room for `help`.
     * @type {'horizontal' | 'vertical'}
     */
    this.orientation = 'horizontal';
    /** People can press a step that is done, to go back to it. Listen to `back`. On a narrow screen a horizontal one is too small for that, so there the button on the page does it. */
    this.canGoBack = false;
    /** @ignore */
    this.isShort = false;
  }

  connectedCallback() {
    super.connectedCallback();
    // The same width as in the styles. The steps are not in view then, so nobody should get there with Tab.
    /** @ignore */
    this.resize ??= new ResizeObserver(([{ contentRect }]) => (this.isShort = contentRect.width < 560));
    this.resize.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.resize.disconnect();
  }

  /** @private */
  renderStep({ label, help }, index, state) {
    const content = html`
      <span class="mark" aria-hidden="true">${state === 'done' ? html`<ana-icon icon="check" size="sm"></ana-icon>` : index + 1}</span>
      <span class="text">
        <span class="name"><span>${label}</span>${state === 'done' ? html`<span class="hidden">, ${this.language.words.done.toLowerCase()}</span>` : nothing}</span>
        ${help ? html`<span class="help">${help}</span>` : nothing}
      </span>
    `;
    const isLink = state === 'done' && this.canGoBack && (this.orientation === 'vertical' || !this.isShort);
    return isLink
      ? html`<button type="button" class="step" @click=${() => this.dispatchEvent(new CustomEvent('back', { detail: index + 1 }))}>${content}</button>`
      : html`<div class="step">${content}</div>`;
  }

  /** @private */
  get steps() {
    return [...this.children].filter(({ localName }) => localName === 'ana-step');
  }

  render() {
    const { steps, current } = this;
    const state = (index) => (index + 1 < current ? 'done' : index + 1 === current ? 'now' : 'next');
    const shown = Math.min(current, steps.length);
    return html`
      <div class="short" aria-hidden="true">
        <p class="count">${current > steps.length ? this.language.words.done : this.language.words.step(shown, steps.length)}</p>
        <p class="now"><span class="name">${steps[shown - 1]?.label}</span></p>
        <div class="parts">${steps.map((_, index) => html`<span class=${state(index)}></span>`)}</div>
      </div>
      <ol role="list" aria-label=${this.label || nothing}>
        ${steps.map(
          (step, index) => html`
            <li class=${state(index)} aria-current=${state(index) === 'now' ? 'step' : nothing}>${this.renderStep(step, index, state(index))}</li>
          `,
        )}
      </ol>
      <slot @slotchange=${() => this.requestUpdate()}></slot>
    `;
  }
}

customElements.define('ana-stepper', AnaStepper);
