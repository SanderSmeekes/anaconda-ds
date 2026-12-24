import { html, nothing } from 'lit';
import './blep.css';

/**
 * Blep, the snake that helps you. A blep is when an animal forgets that its tongue is out.
 * It is its own drawing, and not our logo. `mood` is `calm`, `busy` (it smells around for an answer) or `happy` (once, when it is done).
 */
export const blep = ({ mood = 'calm', size = 'sm' } = {}) => html`
  <span class="blep is-${mood} is-${size}" aria-hidden="true">
    <svg viewBox="0 0 56 48">
      <path class="skin" d="M7 42h23a7.5 7.5 0 0 0 0-15H18a7.5 7.5 0 0 1 0-15h8" />
      <path class="stripes" d="M7 42h23a7.5 7.5 0 0 0 0-15H18a7.5 7.5 0 0 1 0-15h8" />
      <g class="head">
        <g class="tongue"><path d="M42 14.5h7m0 0 4-3m-4 3 4 3" /></g>
        <path class="face" d="M24 12.5C24 7 28 3.5 33.5 3.5c6.5 0 11 4 11 9.2 0 4.8-4 7.8-10 7.8-6.5 0-10.5-3-10.5-8Z" />
        <g class="eye"><circle cx="35.5" cy="10" r="2.8" /></g>
        <circle class="shine" cx="36.5" cy="9" r="0.9" />
      </g>
    </svg>
    ${mood === 'busy' ? html`<i></i><i></i><i></i>` : nothing}
  </span>
`;
