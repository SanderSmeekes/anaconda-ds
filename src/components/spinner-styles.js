import { css } from 'lit';

/** A ring that turns, in the colour of the text. For ana-spinner and the button while it is busy. Set `--ring` to its size. */
export const ring = css`
  content: '';
  display: block;
  box-sizing: border-box;
  width: var(--ring);
  height: var(--ring);
  border: var(--ana-border-width-focus) solid color-mix(in srgb, currentColor 25%, transparent);
  border-block-start-color: currentColor;
  border-radius: var(--ana-radius-full);
`;

/** It is there because of someone's wait, so it also turns with reduced motion. */
export const turn = css`
  animation: spin var(--ana-motion-duration-spin) linear infinite;
`;
