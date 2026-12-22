import { shine, well } from './gloss-styles.js';
import { css } from 'lit';
import { focusRing } from './focus-styles.js';

// The look that ana-checkbox and ana-radio-group share.
export const choiceStyles = css`
  :host {
    display: block;
    color: var(--ana-color-text-default);
    font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
      var(--ana-font-family-body);
  }
  label {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    justify-self: start;
    column-gap: var(--ana-space-3);
    /* Keeps the first line in the middle, also when there is help under it. */
    padding-block: calc((var(--ana-size-control-md) - var(--ana-font-line-height-md)) / 2);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .text {
    font-size: var(--ana-font-size-md);
    line-height: var(--ana-font-line-height-md);
  }
  .control {
    position: relative;
    display: grid;
    width: 20px;
    height: 20px;
  }
  input {
    appearance: none;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    margin: 0;
    border: var(--ana-border-width-default) solid var(--ana-color-border-strong);
    --fill: var(--ana-color-surface-default);
    ${well}
    cursor: inherit;
  }
  input:focus-visible {
    ${focusRing}
  }
  input:checked {
    border-color: var(--ana-color-selected-default);
    --fill: var(--ana-color-selected-default);
    ${shine}
  }
  .mark {
    position: absolute;
    inset: 0;
    color: var(--ana-color-selected-mark);
    opacity: 0;
    pointer-events: none;
  }
  input:checked + .mark {
    opacity: 1;
  }
  :host([error]:not([error=''])) input:not(:checked) {
    border-color: var(--ana-color-border-critical);
  }
  .message {
    color: var(--ana-color-text-muted);
    text-wrap: pretty;
  }
  .message.error {
    color: var(--ana-color-text-critical);
  }
  label .message {
    grid-column: 2;
  }
  label:has(input:disabled) {
    color: var(--ana-color-action-disabled-text);
    cursor: not-allowed;
  }
  input:disabled {
    border-color: var(--ana-color-border-default);
    background: var(--ana-color-action-disabled-default);
    box-shadow: none;
  }
  input:disabled + .mark {
    color: var(--ana-color-action-disabled-text);
  }
  @media (prefers-reduced-motion: no-preference) {
    .mark {
      transform: scale(var(--ana-motion-scale-enter));
      transition-property: opacity, transform;
      transition-duration: var(--ana-motion-duration-press);
      transition-timing-function: var(--ana-motion-easing-out);
    }
    input:checked + .mark {
      transform: none;
    }
  }
  /* High contrast: the browser takes our colours away, so what is on gets a colour of the system. */
  @media (forced-colors: active) {
    input:checked {
      border-color: Highlight;
      background: Highlight;
    }
    .mark {
      color: HighlightText;
    }
    input:disabled {
      border-color: GrayText;
      background: Canvas;
    }
    input:disabled + .mark,
    label:has(input:disabled) {
      color: GrayText;
    }
  }
`;
