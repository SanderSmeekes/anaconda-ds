import { LitElement, css, html, nothing } from 'lit';
import '../icon/ana-icon.js';
import './ana-step.js';

/**
 * Shows where someone is in a task with a few steps, what is done and what is still to come.
 * On a narrow screen, a horizontal one becomes a short line like "Step 2 of 3".
 *
 * @element ana-stepper
 * @slot - The steps. Each one is an `ana-step`.
 * @rule It MUST be for steps in one order. For things that happened, like news, use another way to show it.
 * @rule It SHOULD have three to six steps. With two, a title like "Step 1 of 2" is enough.
 * @rule The page MUST have its own buttons to go on and back. You cannot press a step.
 * @rule When someone goes to the next step, the focus MUST go to the title of that step.
 * @keyboard none - It only shows where you are, so the keyboard skips it.
 */
export class AnaStepper extends LitElement {
  static properties = {
    label: {},
    current: { type: Number, reflect: true },
    orientation: { reflect: true },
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
    li {
      --line: var(--ana-border-width-default);
      --line-color: var(--ana-color-border-default);
      position: relative;
      display: grid;
      flex: 1;
      align-content: start;
      gap: var(--ana-space-2);
      min-width: 0;
      padding-inline-end: var(--ana-space-4);
      color: var(--ana-color-text-muted);
    }
    li:last-child {
      flex: none;
      max-width: 50%;
      padding: 0;
    }
    .mark {
      display: grid;
      box-sizing: border-box;
      place-items: center;
      width: var(--ana-size-control-sm);
      height: var(--ana-size-control-sm);
      border: var(--ana-border-width-default) solid var(--ana-color-border-strong);
      border-radius: var(--ana-radius-full);
      font: var(--ana-font-weight-semibold) var(--ana-font-size-sm) / 1 var(--ana-font-family-body);
      font-variant-numeric: tabular-nums;
      text-box: trim-both cap alphabetic;
    }
    /* From this circle to the next one. */
    li:not(:last-child)::before {
      content: '';
      position: absolute;
      inset-inline: calc(var(--ana-size-control-sm) + var(--ana-space-2)) var(--ana-space-2);
      top: calc((var(--ana-size-control-sm) - var(--line)) / 2);
      height: var(--line);
      background: var(--line-color);
    }
    p {
      margin: 0;
    }
    .name {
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
      --line: calc(2 * var(--ana-border-width-default));
      --line-color: var(--ana-color-action-primary-default);
      color: var(--ana-color-text-default);
    }
    .done .mark {
      border-color: transparent;
      background: var(--ana-color-action-primary-default);
      color: var(--ana-color-action-primary-text);
    }
    .now {
      color: var(--ana-color-text-default);
    }
    .now .mark {
      border: calc(2 * var(--ana-border-width-default)) solid var(--ana-color-action-primary-default);
    }
    .now .name {
      font-weight: var(--ana-font-weight-semibold);
    }

    :host([orientation='vertical']) ol {
      flex-direction: column;
    }
    :host([orientation='vertical']) li {
      flex: none;
      grid-template-columns: auto minmax(0, 1fr);
      gap: var(--ana-space-3);
      max-width: none;
      padding: 0;
    }
    :host([orientation='vertical']) li:not(:last-child) {
      padding-block-end: var(--ana-space-6);
    }
    :host([orientation='vertical']) li:not(:last-child)::before {
      inset: calc(var(--ana-size-control-sm) + var(--ana-space-1)) auto var(--ana-space-1)
        calc((var(--ana-size-control-sm) - var(--line)) / 2);
      width: var(--line);
      height: auto;
    }
    /* The name is on the middle of the circle. */
    :host([orientation='vertical']) .text {
      padding-block-start: calc((var(--ana-size-control-sm) - var(--ana-font-line-height-md)) / 2);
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
      background: var(--ana-color-action-primary-default);
    }
    @container (max-width: 479px) {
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
  `;

  constructor() {
    super();
    /** What the steps are for, like "Your order". Only screen readers say it. */
    this.label = '';
    /** The number of the step someone is in now. The steps before it are done. With one more than the number of steps, all of them are done. */
    this.current = 1;
    /**
     * Next to each other, or below each other with room for `help`.
     * @type {'horizontal' | 'vertical'}
     */
    this.orientation = 'horizontal';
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
        <p class="count">${current > steps.length ? 'Done' : `Step ${shown} of ${steps.length}`}</p>
        <p class="now"><span class="name">${steps[shown - 1]?.label}</span></p>
        <div class="parts">${steps.map((_, index) => html`<span class=${state(index)}></span>`)}</div>
      </div>
      <ol role="list" aria-label=${this.label || nothing}>
        ${steps.map(
          ({ label, help }, index) => html`
            <li class=${state(index)} aria-current=${state(index) === 'now' ? 'step' : nothing}>
              <span class="mark" aria-hidden="true"
                >${state(index) === 'done' ? html`<ana-icon icon="check" size="sm"></ana-icon>` : index + 1}</span
              >
              <div class="text">
                <p class="name">${label}${state(index) === 'done' ? html`<span class="hidden">, done</span>` : nothing}</p>
                ${help ? html`<p class="help">${help}</p>` : nothing}
              </div>
            </li>
          `,
        )}
      </ol>
      <slot @slotchange=${() => this.requestUpdate()}></slot>
    `;
  }
}

customElements.define('ana-stepper', AnaStepper);
