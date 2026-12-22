import { html } from 'lit';

// Commonroom does not exist, so this is a placeholder, made from a logo of https://logoipsum.com. Never use it as the logo of something real.
// This version is for small sizes: the space between the petals is exactly 2 of the 20 pixels, so it stays sharp.
// It is not a file, because then it could not take the colour of the text.

/** The logo of Commonroom, for the slot `logo` of the header. */
export const logo = html`
  <svg slot="logo" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M9 4.5A4.5 4.5 0 0 1 4.5 9H0V4.5a4.5 4.5 0 0 1 9 0Z" />
    <path d="M20 4.5a4.5 4.5 0 0 1-9 0V0h4.5A4.5 4.5 0 0 1 20 4.5Z" />
    <path d="M20 15.5a4.5 4.5 0 0 1-9 0 4.5 4.5 0 0 1 4.5-4.5H20Z" />
    <path d="M9 20H4.5a4.5 4.5 0 1 1 4.5-4.5Z" />
  </svg>
`;
