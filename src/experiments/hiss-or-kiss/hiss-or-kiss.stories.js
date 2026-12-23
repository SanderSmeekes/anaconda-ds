import { html } from 'lit';
import '../../index.js';
import './hiss-or-kiss.css';
import './hiss-or-kiss.js';
import { situations } from './situations.js';

export default {
  title: 'Experiments/Hiss or Kiss',
  tags: ['!autodocs', 'experiment'],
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
