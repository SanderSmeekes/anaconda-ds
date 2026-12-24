import { html } from 'lit';
import { ref } from 'lit/directives/ref.js';
import { blep } from './blep.js';
import { part, promptView, showText, startAssistant, turnView } from './assistant.js';

export default { title: 'Experiments/Assistant/Examples', id: 'experiments-assistant', tags: ['!autodocs', 'experiment'] };

/** Start with the rain jacket. Stop it halfway, scroll up while it writes, and say no. Nothing here is a real AI. [Read the proposal](?path=/docs/experiments-assistant-the-proposal--docs). */
export const TryIt = {
  name: 'Try it',
  parameters: { layout: 'fullscreen' },
  args: { way: 'fade', speed: 1, place: 'panel' },
  argTypes: {
    way: { name: 'How text comes in', control: 'inline-radio', options: ['fade', 'plain', 'whole'] },
    speed: { name: 'Speed', control: { type: 'range', min: 0.5, max: 4, step: 0.5 } },
    place: { name: 'Where it is', control: 'inline-radio', options: ['panel', 'page'] },
  },
  render: startAssistant,
};

const example = ['Your rain jacket is on its way back to the shop. It was at Corner Books from 6 January, and you did not pick it up in time.', 'I can ask the shop to send it again, or ask for your €89.00 back.'];
const ways = {
  fade: ['Every few words fade in', 'Calm, and you see that it is busy. This is the one we chose.'],
  plain: ['Words are just there', 'The fastest, but it blinks a bit.'],
  whole: ['One paragraph at a time', 'The quietest. Everyone who asks for less movement gets this one.'],
};
const play = (root) => {
  for (const box of root.querySelectorAll('[data-way]')) showText(box, box.dataset.way, example);
};

/** The same answer, three times. We chose the first one. */
export const HowTextComesIn = {
  name: 'How text comes in',
  parameters: { layout: 'padded' },
  render: () => html`
    <div class="sheet" ${ref((root) => root && !root.isStarted && ((root.isStarted = true), requestAnimationFrame(() => play(root))))}>
      <div><ana-button @click=${({ currentTarget }) => play(currentTarget.closest('.sheet'))}>Play again</ana-button></div>
      <div class="sheet has-three">
        ${Object.entries(ways).map(
          ([way, [name, why]]) => html`
            <section>
              <h2 class="ana-text-lg-semibold">${name}</h2>
              <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">${why}</p>
              <div class="assistant box" data-way=${way}></div>
            </section>
          `,
        )}
      </div>
    </div>
  `,
};

const show = (name, content) => html`<section><h2 class="ana-text-md-semibold">${name}</h2><div class="assistant"><div class="answer">${content}</div></div></section>`;
const steps = [{ now: 'Looks at your parcels', was: 'Looked at your parcels', help: '6 parcels, 1 on its way back' }, { now: 'Asks Blue Van where it is', was: 'Asked Blue Van where it is', help: 'BV 77 310 42' }];

/** Every part on its own, in all its states. */
export const TheParts = {
  name: 'The parts',
  parameters: { layout: 'padded' },
  render: () => html`
    <div class="sheet has-columns">
      ${show('Where you type: ready', html`<div class="wide">${promptView()}</div>`)}
      ${show('Where you type: the agent is busy', html`<div class="wide">${promptView({ isBusy: true, value: 'And my shoes?' })}</div>`)}
      <section><h2 class="ana-text-md-semibold">Two messages</h2><div class="assistant">${turnView({ asked: 'What comes today?', parts: [{ kind: 'text', paragraphs: ['Your desk lamp, between 14:00 and 16:00.'] }] }, {})}</div></section>
      ${show('Things to start with', part({ kind: 'starters' }))}
      ${show('What it does: busy', part({ kind: 'work', done: 'Looked at 2 places', steps, at: 1 }))}
      ${show('What it does: done, you can open it', part({ kind: 'work', done: 'Looked at 2 places', steps }))}
      ${show('A question with a few answers', part({ kind: 'choice', label: 'Your rain jacket', options: [{ value: 'again', label: 'Send it again', help: 'It takes about 3 days.' }, { value: 'money', label: 'Get my money back', help: '€89.00, after the shop has it.' }] }))}
      ${show('Asking for permission', part({ kind: 'permission', heading: 'Send this to North and Wet?', message: 'Hello, can you send my rain jacket again?', facts: [['To', 'North and Wet'], ['It also sees', 'Your name and your order number']], yes: 'Send message', no: 'Do not send' }))}
      ${show('Something from the page itself', part({ kind: 'list', rows: [{ name: 'Desk lamp', help: 'Today, 14:00 to 16:00', tone: 'info', status: 'In the van' }, { name: 'Running shoes', help: 'Corner Books, until 18:00', tone: 'warning', status: 'Last day' }] }))}
      ${show('Where it comes from', part({ kind: 'sources', list: [{ label: 'Blue Van, tracking', href: '#tracking' }, { label: 'Your parcels', href: '#parcels' }] }))}
      ${show('Something went wrong', part({ kind: 'error', text: 'Postbird does not answer. So I do not know if someone else can pick it up.' }))}
      ${show('You stopped it', part({ kind: 'stopped' }))}
    </div>
  `,
};

/** Blep has three moods. A blep is when an animal forgets that its tongue is out. */
export const Blep = {
  parameters: { layout: 'padded' },
  render: () => html`
    <div class="sheet has-three">
      ${[
        ['calm', 'Calm', 'It blinks, and flicks its tongue twice every 6 seconds.'],
        ['busy', 'Busy', 'A snake smells with its tongue. So when Blep looks for something: bloop, bloop, bloop.'],
        ['happy', 'Done', 'When the answer is there, it nods once.'],
      ].map(([mood, name, why]) => html`
        <section>
          ${blep({ mood, size: 'lg' })}
          ${blep({ mood })}
          <h2 class="ana-text-lg-semibold">${name}</h2>
          <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">${why}</p>
        </section>
      `)}
    </div>
  `,
};
