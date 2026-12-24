import { html, nothing, render, svg } from 'lit';
import { keyed } from 'lit/directives/keyed.js';
import '../../index.js';
import { lessMotion } from '../../components/motion.js';
import { again, afterChoice, afterNo, afterYes, answerTo, starters } from './scripts.js';
import { blep } from './blep.js';
import './assistant.css';

/* The parts of an answer. Each one is a function that only draws, so every part can also stand on its own. */

const wordsIn = (paragraphs) => paragraphs.flatMap((paragraph) => paragraph.split(' '));

// `shown` is how many words are there. A word that came in stays the same element, so it only fades in once.
const textPart = ({ paragraphs, shown = Infinity }, { way }) => {
  let before = 0;
  return html`
    <div class="text">
      ${paragraphs.map((paragraph) => {
        const words = paragraph.split(' ');
        const count = Math.min(words.length, shown - before);
        before += words.length;
        if (count <= 0) return nothing;
        if (shown === Infinity || way === 'plain') return html`<p class="paragraph">${words.slice(0, count).join(' ')}</p>`;
        if (way === 'whole') return html`<p class="paragraph is-whole">${paragraph}</p>`;
        return html`<p class="paragraph">${words.slice(0, count).map((word) => html`<span class="word">${word} </span>`)}</p>`;
      })}
    </div>
  `;
};

const workPart = ({ done, steps, at = steps.length }) =>
  at < steps.length
    ? html`<div class="work"><p style="display: flex; align-items: center; gap: var(--ana-space-2)">${blep({ mood: 'busy' })}<span class="now">${keyed(at, html`<span>${steps[at].now}</span>`)}</span></p></div>`
    : html`
        <details class="work">
          <summary><span class="arrow"><ana-icon icon="next" size="sm"></ana-icon></span>${done}</summary>
          <ol>${steps.map(({ was, help }) => html`<li><p>${was}</p><p class="ana-text-sm-regular">${help}</p></li>`)}</ol>
        </details>
      `;

const sourcesPart = ({ list }) => html`
  <p class="from ana-text-sm-regular"><span class="muted">Where this comes from:</span>${list.map(({ label, href }) => html`<a class="ana-link" href=${href} @click=${(event) => event.preventDefault()}>${label}</a>`)}</p>
`;

// After the choice it is one line, so you can read back what you said.
const choicePart = ({ label, options, chosen }, { answer }) =>
  chosen
    ? html`<p class="muted">You chose: ${options.find(({ value }) => value === chosen).label}</p>`
    : html`
        <ana-radio-group class="wide" variant="card" label=${label} name="choice" @change=${({ currentTarget }) => answer?.('choice', currentTarget.value)}>
          ${options.map(({ value, label: name, help }) => html`<ana-radio value=${value} label=${name} help=${help}></ana-radio>`)}
        </ana-radio-group>
      `;

const permissionPart = ({ heading, message, facts, yes, no, said }, { answer }) =>
  said
    ? html`<p class="muted">${said === 'yes' ? `You said yes: ${yes.toLowerCase()}` : 'You said no'}</p>`
    : html`
        <ana-card>
          <h3 slot="heading">${heading}</h3>
          <ana-text-area label="Message" .value=${message}></ana-text-area>
          <ana-facts>${facts.map(([name, value]) => html`<ana-fact label=${name}>${value}</ana-fact>`)}</ana-facts>
          <ana-button slot="actions" @click=${() => answer?.('permission', 'yes')}>${yes}</ana-button>
          <ana-button slot="actions" variant="ghost" @click=${() => answer?.('permission', 'no')}>${no}</ana-button>
        </ana-card>
      `;

const listPart = ({ rows }) => html`
  <ana-card>
    <ana-list>
      ${rows.map(
        ({ name, help, tone, status }) => html`
          <ana-list-item><p class="ana-text-md-semibold">${name}</p><p class="ana-text-sm-regular muted">${help}</p><ana-badge slot="end" tone=${tone}>${status}</ana-badge></ana-list-item>
        `,
      )}
    </ana-list>
  </ana-card>
`;

const errorPart = ({ text, isOld }, { answer }) => html`
  <ana-banner class="wide" tone="critical">
    <p>${text}</p>
    ${isOld ? nothing : html`<ana-button slot="actions" variant="text" @click=${() => answer?.('again')}>Try again</ana-button>`}
  </ana-banner>
`;

const stoppedPart = ({ isOld }, { answer }) => html`
  <p class="muted">You stopped this. ${isOld ? nothing : html`<ana-button size="sm" variant="secondary" @click=${() => answer?.('repeat')}>Ask it again</ana-button>`}</p>
`;

const startersPart = (_, { ask }) => html`
  <div class="starters">${starters.map((one, order) => html`<ana-button variant="secondary" style="--order: ${order}" @click=${() => ask?.(one)}>${one}</ana-button>`)}</div>
`;

const kinds = { text: textPart, work: workPart, sources: sourcesPart, choice: choicePart, permission: permissionPart, list: listPart, error: errorPart, stopped: stoppedPart, starters: startersPart };
export const part = (one, tools = {}) => kinds[one.kind](one, tools);

const copy = async ({ currentTarget }, turn) => {
  const all = turn.parts.filter(({ kind }) => kind === 'text').flatMap(({ paragraphs }) => paragraphs);
  await navigator.clipboard?.writeText(all.join('\n\n')).catch(() => {});
  currentTarget.done = true;
};

// The agent needs an answer before it can go on.
const waits = (turn) => !!turn && !turn.isBusy && ((one) => ['choice', 'permission'].includes(one?.kind) && !one.chosen && !one.said)(turn.parts.at(-1));

export const turnView = (turn, tools) => html`
  <div class="turn ${tools.isNewest ? 'is-newest is-new' : ''}">
    ${turn.asked ? html`<article class="said"><h2 class="hidden">You said</h2>${turn.asked}</article>` : nothing}
    <article class="answer" aria-busy=${turn.isBusy ? 'true' : 'false'}>
      <h2 class="hidden" tabindex="-1">Blep said</h2>
      ${turn.parts.map((one) => part(one, tools))}
      ${!turn.isBusy && !waits(turn) && turn.parts.some(({ kind }) => kind === 'text')
        ? html`<ana-button size="sm" variant="ghost" style="margin-inline-start: calc(-2px - var(--ana-space-6))" done-label="Copied" @click=${(event) => copy(event, turn)}>Copy</ana-button>`
        : nothing}
    </article>
  </div>
`;

const arrow = svg`<path d="M12 19V5M5 12l7-7 7 7" />`;
const square = svg`<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" />`;
const drawing = (shape, isOn) => html`<svg class=${isOn ? 'is-on' : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shape}</svg>`;

/** Where you type. Enter sends, Shift and Enter starts a new line, and Escape stops the agent. */
export const promptView = ({ isBusy = false, value = '', send, stop } = {}) => html`
  <form
    class="prompt"
    @click=${({ currentTarget, target }) => target === currentTarget && currentTarget.querySelector('textarea').focus()}
    @submit=${(event) => {
      event.preventDefault();
      if (isBusy) return stop?.();
      const field = event.currentTarget.querySelector('textarea');
      const asked = field.value.trim();
      if (!asked) return field.focus();
      field.value = '';
      send?.(asked);
    }}
  >
    <textarea
      rows="1"
      aria-label="Ask about your parcels"
      placeholder="Ask about your parcels"
      .defaultValue=${value}
      @keydown=${(event) => {
        // While someone writes Japanese or Chinese, Enter chooses a word.
        if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
        event.preventDefault();
        // The agent is still busy, so your text stays until it is done.
        if (!isBusy) event.currentTarget.form.requestSubmit();
      }}
    ></textarea>
    <button class="send" aria-label=${isBusy ? 'Stop' : 'Send'}>${drawing(arrow, !isBusy)}${drawing(square, isBusy)}</button>
  </form>
`;

/* The talk itself: what comes when, and how to stop it */

const spoken = (turn, from = 0) =>
  turn.parts
    .slice(from)
    .map((one) => ({ text: () => one.paragraphs.join(' '), list: () => one.rows.map(({ name, help, status }) => `${name}: ${help}. ${status}.`).join(' '), error: () => one.text, choice: () => `Choose: ${one.options.map(({ label }) => label).join(', or ')}.`, permission: () => `${one.heading} You can say yes or no.` })[one.kind]?.() ?? '')
    .filter(Boolean)
    .join(' ');

export const startAssistant = ({ way = 'fade', speed = 1, place = 'panel' } = {}) => {
  const root = document.createElement('div');
  const turns = [];
  let status = '';
  let isAway = false;
  let run = 0;

  const talk = () => root.querySelector('.talk');
  const isBusy = () => turns.at(-1)?.isBusy ?? false;
  const measure = () => {
    const box = talk();
    if (!box) return;
    box.style.setProperty('--talk-height', `${box.clientHeight}px`);
    box.parentElement.style.setProperty('--bar', `${box.offsetWidth - box.clientWidth}px`);
    look();
  };
  // Also when a card is drawn, because that is a bit later than the text.
  const watch = new ResizeObserver(measure);

  const draw = () => {
    const chat = html`
      <section class="assistant" aria-label="Blep, the assistant" @keydown=${({ key }) => key === 'Escape' && isBusy() && stop()}>
        <header class="top">
          <div class="column">
            <div class="who">${blep({ mood: turns.length && !isBusy() ? 'happy' : 'calm' })}<h1 class="ana-text-md-semibold" style="margin: 0">Blep</h1><p class="ana-text-sm-regular muted">Helps you with Doormat</p></div>
            ${turns.length ? html`<ana-button size="sm" variant="ghost" @click=${restart}>New question</ana-button>` : nothing}
          </div>
        </header>
        <div class="talk" tabindex="0" role="region" aria-label="Messages" @scroll=${look}>
          <div class="column">
            ${turns.length
              ? turns.map((turn, index) => keyed(turn.id, turnView(turn, { way: lessMotion.matches ? 'whole' : way, ask, isNewest: index === turns.length - 1, answer: index === turns.length - 1 ? answer : null })))
              : html`<div class="hello">${blep({ size: 'lg' })}<h2 class="ana-text-2xl-semibold">Hi, I am Blep. What do you want to know about your parcels?</h2>${part({ kind: 'starters' }, { ask })}</div>`}
          </div>
        </div>
        <div class="bottom"><div class="prompt-area column">
          <ana-button class="newest" size="sm" variant="secondary" ?hidden=${!isAway} @click=${toNewest}>${waits(turns.at(-1)) ? 'It asks you something' : 'Go to the end'}</ana-button>
          ${promptView({ isBusy: isBusy(), send: ask, stop })}
        </div></div>
        <p class="hidden" role="status">${status}</p>
      </section>
    `;
    render(
      place === 'panel'
        ? html`<div class="beside"><div class="page"><p class="ana-text-3xl-semibold">Your parcels</p><ana-skeleton label="The page itself" style="height: 120px"></ana-skeleton><ana-skeleton style="height: 120px"></ana-skeleton></div>${chat}</div>`
        : chat,
      root,
    );
    look();
  };

  // Only when there is more below what you see. The page never moves by itself while you read.
  function look() {
    const box = talk();
    const last = box?.querySelector('.turn:last-child .answer');
    const now = !!last && last.getBoundingClientRect().bottom - box.getBoundingClientRect().bottom > 24;
    if (now === isAway) return;
    isAway = now;
    draw();
  }
  function toNewest() {
    talk().scrollTo({ top: talk().scrollHeight });
    root.querySelector('textarea').focus({ preventScroll: true });
  }

  const pause = (ms, mine) => new Promise((resolve, reject) => setTimeout(() => (mine === run ? resolve() : reject(new Error('stopped'))), ms / speed));

  const play = async (parts) => {
    const mine = ++run;
    const turn = turns.at(-1);
    const from = turn.parts.length;
    turn.isBusy = true;
    status = 'Blep is busy.';
    draw();
    try {
      for (const one of parts) {
        const now = { ...one };
        if (one.kind === 'work') {
          turn.parts.push(Object.assign(now, { at: 0 }));
          for (; now.at < now.steps.length; now.at++) {
            draw();
            await pause(1300, mine);
          }
          draw();
          await pause(250, mine);
        } else if (one.kind === 'text') {
          const total = wordsIn(one.paragraphs).length;
          turn.parts.push(Object.assign(now, { shown: 0 }));
          while (now.shown < total) {
            // A model sends a few words at a time, and never at the same speed.
            now.shown = Math.min(total, now.shown + 1 + ((now.shown * 7) % 3));
            draw();
            await pause(55 + ((now.shown * 13) % 40), mine);
          }
          // The last words are still coming in. After that it is normal text, so you can select it.
          await pause(300, mine);
          now.shown = Infinity;
          draw();
        } else {
          await pause(150, mine);
          turn.parts.push(now);
          draw();
        }
      }
      turn.isBusy = false;
      // A screen reader hears the whole answer once, and not every word.
      status = spoken(turn, from);
      draw();
    } catch {
      // Someone stopped it. `stop` has drawn that already.
    }
  };

  const close = () => {
    for (const one of turns.at(-1)?.parts ?? []) one.isOld = true;
  };
  function ask(asked) {
    if (isBusy()) stop();
    close();
    turns.push({ id: turns.length, asked, parts: [] });
    play(answerTo(asked));
    // The question goes to the top of what you see.
    const box = talk();
    box.style.setProperty('--talk-height', `${box.clientHeight}px`);
    box.scrollTo({ top: box.scrollHeight });
    root.querySelector('textarea').focus({ preventScroll: true });
  }
  function stop() {
    run++;
    const turn = turns.at(-1);
    turn.isBusy = false;
    turn.parts = turn.parts.filter(({ kind, at, steps }) => kind !== 'work' || at >= steps.length).map((one) => (one.kind === 'text' && one.shown !== Infinity ? { ...one, paragraphs: cut(one), shown: Infinity } : one));
    turn.parts.push({ kind: 'stopped' });
    status = 'Stopped.';
    draw();
  }
  function answer(kind, value) {
    const { parts, asked } = turns.at(-1);
    const last = parts.at(-1);
    if (kind === 'repeat') return ask(asked);
    if (kind === 'choice') last.chosen = value;
    if (kind === 'permission') last.said = value;
    last.isOld = true;
    play({ again: () => again, choice: () => afterChoice(value), permission: () => (value === 'yes' ? afterYes : afterNo) }[kind]());
    // The control is gone, so the focus goes to where you type.
    root.querySelector('textarea').focus({ preventScroll: true });
  }
  function restart() {
    run++;
    turns.length = 0;
    status = '';
    draw();
    root.querySelector('textarea').focus();
  }

  draw();
  watch.observe(talk());
  watch.observe(talk().firstElementChild);
  return root;
};

const cut = ({ paragraphs, shown }) => {
  let left = shown;
  return paragraphs.map((paragraph) => {
    const words = paragraph.split(' ').slice(0, Math.max(0, left));
    left -= paragraph.split(' ').length;
    return words.join(' ');
  }).filter(Boolean);
};

/** The same text, that comes in one of three ways. */
export const showText = (element, way, paragraphs) => {
  const total = wordsIn(paragraphs).length;
  const mine = (element.run = (element.run ?? 0) + 1);
  const next = (shown) => {
    if (element.run !== mine || !element.isConnected) return;
    render(textPart({ paragraphs, shown }, { way }), element);
    if (shown < total) setTimeout(() => next(Math.min(total, shown + 1 + ((shown * 7) % 3))), 55 + ((shown * 13) % 40));
  };
  render(nothing, element);
  setTimeout(() => next(1), 200);
};
