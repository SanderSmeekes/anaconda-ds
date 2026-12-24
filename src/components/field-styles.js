import { well } from './gloss-styles.js';
import { css, html, nothing } from 'lit';
import { focusRing } from './focus-styles.js';

// What ana-text-field, ana-text-area and ana-select share: the label, the edge of the field and the text below it.
export const fieldStyles = css`
  :host {
    display: grid;
    gap: var(--ana-space-1);
    color: var(--ana-color-text-default);
    font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
      var(--ana-font-family-body);
  }
  label {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    column-gap: var(--ana-space-3);
    font-weight: var(--ana-font-weight-semibold);
  }
  .optional {
    color: var(--ana-color-text-muted);
    font-weight: var(--ana-font-weight-regular);
  }
  input,
  textarea,
  select {
    box-sizing: border-box;
    width: 100%;
    height: var(--ana-size-control-md);
    padding: 0 var(--ana-space-3);
    border: var(--ana-border-width-default) solid var(--ana-color-border-strong);
    border-radius: var(--ana-radius-md);
    --fill: var(--ana-color-surface-default);
    ${well}
    color: inherit;
    font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
      var(--ana-font-family-body);
  }
  :is(input, textarea, select):focus-visible {
    ${focusRing}
  }
  :is(input, textarea, select)[aria-invalid='true'] {
    border-color: var(--ana-color-border-critical);
  }
  :is(input, textarea, select):disabled {
    border-color: var(--ana-color-border-default);
    background: var(--ana-color-action-disabled-default);
    box-shadow: none;
    color: var(--ana-color-action-disabled-text);
    cursor: not-allowed;
  }
  p {
    margin: 0;
    color: var(--ana-color-text-muted);
    text-wrap: pretty;
  }
  p.error {
    color: var(--ana-color-text-critical);
  }
`;

/** The text above a field. A field that people can skip says so at the end of the line. */
export const labelText = ({ label, optional, language }) => html`<span>${label}</span>${optional ? html` <span class="optional">${language.words.optional}</span>` : nothing}`;
