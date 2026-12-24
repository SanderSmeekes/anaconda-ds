import { html } from 'lit';
import '../index.js';
import '../templates/commonroom.css';
import './hiss-or-kiss.css';
import './hiss-or-kiss.js';
import { pairs } from './pairs.js';
import { situations } from './situations.js';

export default {
  title: 'About/Hiss or Kiss',
  // The address stays the same, so old links still work.
  id: 'experiments-hiss-or-kiss',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** Swipe, press the buttons, or use the arrow keys. Backspace takes back the last answer. */
export const Play = {
  render: (_, { globals }) => html`<hiss-or-kiss theme=${globals.theme} mode=${globals.mode}></hiss-or-kiss>`,
};

/** The cards that already have a rule. If your answer is different now, the rule may have to change. */
export const PlayAgain = {
  name: 'Play again',
  render: (_, { globals }) => html`<hiss-or-kiss deck="settled" theme=${globals.theme} mode=${globals.mode}></hiss-or-kiss>`,
};

/** One card. The game shows this story in a frame, so a modal and a drawer are real too. */
export const Situation = {
  name: 'One card',
  tags: ['!dev'],
  args: { which: 'delete-small-now' },
  argTypes: { which: { control: 'select', options: Object.keys(situations) } },
  render: ({ which }) => html`<div class="hk-situation">${situations[which].render()}</div>`,
};

/** One of the two versions of a page. The game shows them next to each other. */
export const OneOfTwo = {
  name: 'One of two',
  tags: ['!dev'],
  args: { which: 'day-first-free', side: 'left' },
  argTypes: { which: { control: 'select', options: Object.keys(pairs) }, side: { control: 'inline-radio', options: ['left', 'right'] } },
  render: ({ which, side }) => pairs[which][side].render(),
};
