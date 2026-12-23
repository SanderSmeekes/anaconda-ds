import { css } from 'lit';

// On a phone, the button that finishes a task fills the line and is higher. ana-button-group, ana-modal and ana-drawer put this on their buttons.
// The names start with `finish`, and ana-button reads them. Two buttons never fit next to each other, so the most important one is on its own line.
export const finish = css`
  --finish-height: var(--ana-size-control-lg);
  --finish-text: var(--ana-font-size-md);
  --finish-line: var(--ana-font-line-height-md);
`;
