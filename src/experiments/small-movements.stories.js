import { html } from 'lit';
import '../index.js';
import { lessMotion } from '../components/motion.js';
import './small-movements.css';

export default {
  title: 'Experiments/Small movements',
  tags: ['!autodocs', 'experiment'],
};

const HOLD = 1200;
const start = 'Hold to delete';
const again = 'Press again to delete';

// Someone who cannot hold a button presses it twice. That is also what a screen reader and speech do.
// `finish` runs when it is really done.
const holding = (finish) => {
  let fill = null;
  let asked = false;
  let timer = 0;
  const say = (button, text) => button.querySelectorAll('.words').forEach((words) => (words.textContent = text));
  const stop = (button) => {
    clearTimeout(timer);
    fill?.cancel();
    fill = null;
    asked = false;
    say(button, start);
  };
  const done = (button) => {
    stop(button);
    if (finish) return finish(button);
    button.disabled = true;
    const status = button.parentElement.querySelector('[role="status"]');
    status.textContent = 'The project is deleted.';
    setTimeout(() => {
      status.textContent = '';
      button.disabled = false;
    }, 3000);
  };
  const press = ({ currentTarget: button }) => {
    if (fill || button.disabled) return;
    fill = button.querySelector('.fill').animate({ clipPath: ['inset(0 100% 0 0)', 'inset(0)'] }, { duration: HOLD, fill: 'forwards' });
    fill.onfinish = () => done(button);
  };
  const letGo = ({ currentTarget: button }) => {
    if (!fill) return;
    // It goes back a lot faster than it came.
    fill.onfinish = () => (fill = null);
    fill.updatePlaybackRate(-5);
  };
  const click = ({ currentTarget: button }) => {
    if (button.disabled) return;
    if (asked) return done(button);
    asked = true;
    say(button, again);
    timer = setTimeout(() => stop(button), 4000);
  };
  const isKey = ({ key }) => key === 'Enter' || key === ' ';
  return {
    press,
    letGo,
    click,
    keydown: (event) => {
      if (!isKey(event)) return;
      // Holding Enter would click again and again.
      event.preventDefault();
      if (!event.repeat) press(event);
    },
    keyup: (event) => {
      if (!isKey(event) || !fill) return;
      event.preventDefault();
      letGo(event);
      click(event);
    },
  };
};

const button = ({ press, letGo, click, keydown, keyup }) => html`
  <button class="ana-text-md-semibold" @pointerdown=${press} @pointerup=${letGo} @pointerleave=${letGo} @pointercancel=${letGo} @click=${click} @keydown=${keydown} @keyup=${keyup} @blur=${letGo} @contextmenu=${(event) => event.preventDefault()}>
    <span class="words">${start}</span>
    <span class="fill" aria-hidden="true"><span class="words">${start}</span></span>
  </button>
`;

/**
 * For something you cannot undo. Hold the button until it is full. If you let go, it goes back. One short press asks you to press again, for people who cannot hold a button.
 *
 * It does not take the place of the modal: a modal can say what you lose, and a button cannot.
 */
export const HoldToConfirm = {
  name: 'Hold to confirm',
  render: () => {
    return html`
      <div class="hold">
        ${button(holding())}
        <p class="ana-text-sm-regular" role="status"></p>
      </div>
    `;
  },
};

/**
 * The two together. The window says what you lose, and holding makes sure that you do not press too fast. Cancel gets the focus first, so Enter does no harm.
 *
 * Open the window, and try it.
 */
export const HoldInAWindow = {
  name: 'Hold in a window',
  render: () => {
    const open = ({ currentTarget }) => (currentTarget.parentElement.querySelector('ana-modal').open = true);
    const close = (element) => (element.closest('ana-modal').open = false);
    const finish = (element) => {
      const status = element.closest('.hold').querySelector('[role="status"]');
      close(element);
      status.textContent = 'New website is deleted.';
      setTimeout(() => (status.textContent = ''), 4000);
    };
    return html`
      <div class="hold">
        <ana-button variant="critical" @click=${open}>Delete project</ana-button>
        <p class="ana-text-sm-regular" role="status"></p>
        <ana-modal heading="Delete New website?">
          <p class="ana-text-md-regular">You lose 3 photos and 2 comments, and nobody can get them back.</p>
          <ana-button slot="actions" variant="secondary" autofocus @click=${({ currentTarget }) => close(currentTarget)}>Cancel</ana-button>
          <span slot="actions">${button(holding(finish))}</span>
        </ana-modal>
      </div>
    `;
  },
};

const MOST = 9; // How far you can pull the line, in pixels.

const line = (link, x, pull) => link.querySelector('path').setAttribute('d', `M0 12Q${x} ${12 + 2 * pull} ${link.offsetWidth} 12`);

const pluck = ({ currentTarget: link, clientX, clientY }) => {
  if (lessMotion.matches) return;
  cancelAnimationFrame(link.frame);
  const { left, bottom } = link.getBoundingClientRect();
  link.x = clientX - left;
  link.pull = Math.max(-MOST, Math.min(MOST, clientY - bottom));
  line(link, link.x, link.pull);
};
// The string shakes a few times, and every time a bit less.
const release = ({ currentTarget: link }) => {
  if (!link.pull) return;
  const began = performance.now();
  const step = (now) => {
    const time = (now - began) / 1000;
    const left = link.pull * Math.exp(-6 * time);
    line(link, link.x, left * Math.cos(45 * time));
    if (Math.abs(left) > 0.1) link.frame = requestAnimationFrame(step);
    else line(link, link.x, 0);
  };
  link.frame = requestAnimationFrame(step);
};

const string = (text) => html`<a class="ana-link string" href="#string" @click=${(event) => event.preventDefault()} @pointermove=${pluck} @pointerleave=${release}
    >${text}<svg aria-hidden="true"><path d="M0 12H999" /></svg
  ></a>`;

/** Pull the line of a link down with the pointer, and let go. Nice for one large link, and too much for a text with many links. */
export const PluckedUnderline = {
  name: 'Plucked underline',
  render: () => html`
    <div style="display: grid; justify-items: center; gap: var(--ana-space-8)">
      <p class="ana-text-3xl-semibold">${string('Read the story')}</p>
      <p class="ana-text-md-regular" style="max-width: 400px">
        In a text it looks like this. We have ${string('a story about a boat')}, and ${string('one about a museum')}, and with every link it gets a bit less special.
      </p>
    </div>
  `,
};
