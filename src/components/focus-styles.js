import { css } from 'lit';

// The ring around something that has the focus. It is the same everywhere, so it is only written here.
// The corners need no token: an outline takes the radius of the part inside it and adds the gap.
// `--halo` is the soft light around it in the theme Glossy. A part shows it if it has `var(--halo)` in its shadow.
export const focusRing = css`
  outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
  outline-offset: var(--ana-size-focus-gap);
  --halo: var(--glass-halo);
`;
