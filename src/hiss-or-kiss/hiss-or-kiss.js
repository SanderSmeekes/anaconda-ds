import { LitElement, html, nothing } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { version } from '../../package.json';
import { pairs, roundNames, rounds } from './pairs.js';
import { dates, rules, settled } from './settled.js';
import { places, situations, topics } from './situations.js';

const names = { hiss: 'Hiss', kiss: 'Kiss', depends: 'It depends' };
const tones = { hiss: 'critical', kiss: 'positive', depends: 'warning' };
const questions = { hiss: 'Why is it wrong?', kiss: 'Why is it right?', depends: 'It is right if…' };
const rest = { hiss: [-1, 0], left: [-1, 0], kiss: [1, 0], right: [1, 0], depends: [0, -1] }; // The side where the card waits while you write.
const ISSUE = 'https://github.com/SanderSmeekes/anaconda-ds/issues/new';
const LONGEST = 7500; // GitHub does not open a longer address.
const old = Object.keys(settled);
const decks = {
  open: rounds,
  settled: Array.from({ length: Math.ceil(old.length / 5) }, (_, index) => old.slice(index * 5, index * 5 + 5)),
};
const sides = ['left', 'right'];
const other = { left: 'right', right: 'left' };
const FAR = 110; // How far you drag before it counts.

const load = (key) => {
  try {
    const saved = JSON.parse(localStorage.getItem(key)) ?? [];
    return saved.filter(({ id }) => situations[id] ?? pairs[id]);
  } catch {
    return [];
  }
};

// A new card has two answers, and you swipe to the one you like. An old card has one, and you say if it is right.
const titleOf = (id) => pairs[id]?.ask ?? topics[situations[id].topic];
const placeOf = (id) => pairs[id]?.place ?? places[situations[id].topic];
const ruleOf = (id) => rules[pairs[id] ? id : (situations[id].rule ?? situations[id].topic)]?.replaceAll('`', '');
const question = (id, answer) => (!pairs[id] ? questions[answer] : answer === 'depends' ? 'When do you use which one?' : 'Why is this one better?');
const inWords = (id, answer) => (pairs[id] && answer !== 'depends' ? pairs[id][answer].name : names[answer]);
// Pairs are a question each, and old cards about the same thing are together.
const group = (id) => (pairs[id] ? id : situations[id].topic);

// A game to make rules: swipe through situations, and turn the answers into rules.
class HissOrKiss extends LitElement {
  static properties = {
    deck: {},
    theme: {},
    mode: {},
    answers: { state: true },
    round: { state: true },
    asking: { state: true },
    typed: { state: true },
    status: { state: true },
    view: { state: true },
    shown: { state: true },
  };

  constructor() {
    super();
    /** `open` has the new cards, `settled` the ones that already have a rule. */
    this.deck = 'open';
    this.answers = [];
    this.round = 0;
    this.asking = '';
    this.typed = false;
    this.status = '';
    this.missing = '';
    /** What lies over the cards: `explainer`, `history` or nothing. */
    this.view = '';
    /** On a phone there is only room for one of the two. */
    this.shown = 'left';
  }

  get rounds() {
    return decks[this.deck];
  }

  get cards() {
    return this.rounds[this.round] ?? [];
  }

  // Every deck has its own place, and a new round starts empty.
  get key() {
    return `hiss-or-kiss-${this.deck}-${this.rounds[0]?.[0]}`;
  }

  // The page styles have to reach it, so there is no shadow root.
  createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.answers = load(this.key);
    try {
      this.round = Math.max(0, Math.min(Number(localStorage.getItem(`${this.key}-round`)) || 0, this.rounds.length - 1));
      this.missing = localStorage.getItem(`${this.key}-missing`) ?? '';
      // Only the first time. After that, it is behind a button.
      if (!localStorage.getItem('hiss-or-kiss-explained')) this.view = 'explainer';
    } catch {
      // Without storage it starts at the first card.
    }
    window.addEventListener('keydown', this.handleKey);
    window.addEventListener('blur', this.keepFocus);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this.handleKey);
    window.removeEventListener('blur', this.keepFocus);
  }

  get left() {
    const done = new Set(this.answers.map(({ id }) => id));
    return this.cards.filter((id) => !done.has(id));
  }

  // The answers of this round, for each question.
  get results() {
    const answers = this.answers.filter(({ id }) => this.cards.includes(id));
    return Object.entries(Object.groupBy(answers, ({ id }) => group(id))).map(([, rows]) => ({
      title: titleOf(rows[0].id),
      rows: rows.sort((a, b) => this.cards.indexOf(a.id) - this.cards.indexOf(b.id)),
    }));
  }

  get top() {
    return this.querySelector('.hk-card[data-top]');
  }

  save(answers) {
    this.answers = answers;
    this.status = '';
    try {
      localStorage.setItem(this.key, JSON.stringify(answers));
    } catch {
      // Without storage it still works, until you close the page.
    }
  }

  // A modal in a card takes the focus into the frame, and then the arrow keys do not work.
  keepFocus = () => {
    setTimeout(() => {
      const { activeElement } = document;
      if (activeElement?.localName !== 'iframe') return;
      activeElement.blur();
      window.focus();
      this.querySelector('[name="why"]')?.focus();
    });
  };

  updated(changed) {
    if (!changed.has('asking') || !this.asking) return;
    const field = this.querySelector('[name="why"]');
    // The field has to be drawn before it can get the focus.
    field.updateComplete.then(() => field.focus());
  }

  handleKey = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (this.view) {
      if (event.key === 'Escape') this.show('');
      return;
    }
    if (this.asking) {
      if (event.key === 'Escape') this.back();
      return;
    }
    // In a field, the keys are for the text.
    if (event.target.closest?.('ana-text-area')) return;
    if (!this.left.length && event.key !== 'Backspace') return;
    const answer = { ArrowLeft: this.isPair ? 'left' : 'hiss', ArrowRight: this.isPair ? 'right' : 'kiss', ArrowUp: 'depends' }[event.key];
    if (answer) {
      event.preventDefault();
      this.choose(answer);
    }
    if (event.key === 'Backspace') this.undo();
  };

  get isPair() {
    return Boolean(pairs[this.left[0]]);
  }

  // Of a pair, the page below the mouse scrolls.
  aim({ clientX, clientY }) {
    this.aimed = [...this.top.querySelectorAll('iframe')].findIndex((frame) => {
      const { left, right, top, bottom } = frame.getBoundingClientRect();
      return clientX >= left && clientX <= right && clientY >= top && clientY <= bottom;
    });
  }

  // The part of a card that scrolls: an open modal or drawer, or else the page itself.
  get scroller() {
    const frames = this.top.querySelectorAll('iframe');
    const page = (frames[this.aimed] ?? frames[0]).contentDocument;
    const open = page?.querySelector('ana-modal[open], ana-drawer[open]');
    return open?.shadowRoot.querySelector('.content') ?? page?.scrollingElement;
  }

  canScroll(distance) {
    const { scroller } = this;
    if (!scroller) return false;
    const most = scroller.scrollHeight - scroller.clientHeight;
    return distance > 0 ? scroller.scrollTop < most - 1 : scroller.scrollTop > 0;
  }

  // Only the card scrolls, never the page at the same time.
  handleWheel = {
    passive: false,
    handleEvent: (event) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      this.aim(event);
      this.scroller?.scrollBy(0, event.deltaY);
    },
  };

  // Follows your finger, one to one.
  handleDown = (event) => {
    if (event.button || this.leaving || this.asking) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    this.aim(event);
    this.start = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    event.currentTarget.dataset.dragging = '';
  };

  handleMove = (event) => {
    if (!this.start) return;
    const x = event.clientX - this.start.x;
    const down = event.clientY - this.start.y;
    // Up or down scrolls, as long as there is more to see. After that, up means "it depends".
    if (this.start.scrolls === undefined && Math.hypot(x, down) > 6) {
      this.start.scrolls = Math.abs(down) > Math.abs(x) && this.canScroll(-down);
    }
    if (this.start.scrolls) {
      this.scroller.scrollBy(0, (this.start.last ?? this.start.y) - event.clientY);
      this.start.last = event.clientY;
      return;
    }
    const y = Math.min(0, down);
    this.draw(event.currentTarget, x, y);
  };

  handleUp = (event) => {
    if (!this.start) return;
    const card = event.currentTarget;
    if (this.start.scrolls) {
      this.start = undefined;
      delete card.dataset.dragging;
      return;
    }
    const x = event.clientX - this.start.x;
    const y = event.clientY - this.start.y;
    const quick = Math.hypot(x, y) / (event.timeStamp - this.start.time) > 0.5 && Math.hypot(x, y) > 30;
    const tapped = event.type === 'pointerup' && Math.hypot(x, y) < 6;
    this.start = undefined;
    delete card.dataset.dragging;
    if (tapped) {
      this.shown = other[this.shown];
      this.draw(card, 0, 0);
      return;
    }
    const answer = this.meaning(x, y);
    const far = answer === 'depends' ? -y : Math.abs(x);
    if (event.type === 'pointerup' && answer && (far > FAR || quick)) this.choose(answer);
    else this.draw(card, 0, 0);
  };

  meaning(x, y) {
    if (-y > Math.abs(x)) return 'depends';
    if (!x) return undefined;
    if (this.isPair) return x < 0 ? 'left' : 'right';
    return x < 0 ? 'hiss' : 'kiss';
  }

  draw(card, x, y) {
    const answer = this.meaning(x, y);
    const far = answer === 'depends' ? -y : Math.abs(x);
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
    card.style.setProperty('--turn', `${x / 40}deg`);
    this.style.setProperty('--sure', Math.min(1, far / FAR));
    card.dataset.answer = answer ?? '';
    // On a phone, you see the one that you swipe to.
    if (sides.includes(answer)) this.shown = answer;
  }

  // First your gut, then the reason. The card stays, so you can look at it while you write.
  choose(answer) {
    if (this.leaving || this.asking) return;
    const step = Math.min(64, this.offsetWidth * 0.06);
    this.draw(this.top, ...rest[answer].map((side) => side * step));
    this.style.setProperty('--sure', 1);
    this.asking = answer;
  }

  back = () => {
    this.asking = '';
    this.typed = false;
    this.draw(this.top, 0, 0);
  };

  handleTyping = (event) => {
    this.typed = Boolean(event.currentTarget.value.trim());
  };

  handleWhy = (event) => {
    event.preventDefault();
    const why = this.querySelector('[name="why"]').value.trim();
    const answer = this.asking;
    this.asking = '';
    this.typed = false;
    this.leave(answer, why);
  };

  async leave(answer, why) {
    const card = this.top;
    const id = this.left[0];
    this.leaving = true;
    card.dataset.leaving = '';
    const { offsetWidth: width, offsetHeight: height } = this;
    this.draw(card, rest[answer][0] * width, answer === 'depends' ? -height : 0);
    await Promise.all(card.getAnimations().map(({ finished }) => finished.catch(() => {})));
    this.leaving = false;
    this.style.setProperty('--sure', 0);
    this.shown = 'left';
    this.save([...this.answers, { id, answer, why }]);
  }

  handleMissing = (event) => {
    this.missing = event.currentTarget.value.trim();
    this.status = '';
    try {
      localStorage.setItem(`${this.key}-missing`, this.missing);
    } catch {
      // It still goes with the answers if you copy them now.
    }
  };

  // Takes back the last answer. On the first card, it goes back to the round before.
  undo = () => {
    if (this.leaving) return;
    const last = this.answers.findLast(({ id }) => this.cards.includes(id));
    if (last) this.save(this.answers.filter((answer) => answer !== last));
    else if (this.round) this.goTo(this.round - 1);
  };

  goTo(round) {
    this.round = round;
    this.missing = '';
    this.status = '';
    try {
      localStorage.setItem(`${this.key}-round`, round);
      localStorage.removeItem(`${this.key}-missing`);
    } catch {
      // Without storage it starts at the first round next time.
    }
  }

  // The focus goes to the title of what you see now.
  async show(view) {
    this.view = view;
    try {
      localStorage.setItem('hiss-or-kiss-explained', 'yes');
    } catch {
      // Without storage, the explainer comes back next time.
    }
    await this.updateComplete;
    this.querySelector('h1')?.focus();
  }

  startAgain = () => {
    this.save([]);
    this.goTo(0);
  };

  // Does this answer fit with what was decided before? Only after the swipe, so it does not change your mind.
  compare(id, answer) {
    const { against = [] } = pairs[id] ?? situations[id];
    const before = settled[id]?.answer;
    const text = ruleOf(id);
    if (before) return { text, fits: before === answer, title: before === answer ? 'Settled before, and you say the same' : `Settled before: you said ${inWords(id, before)}` };
    if (!text) return undefined;
    const fits = !against.includes(answer);
    return { text, fits, title: fits ? 'This fits a rule you made' : 'This goes against a rule you made' };
  }

  renderNote(id, answer) {
    const note = this.compare(id, answer);
    if (!note) return nothing;
    return html`
      <ana-banner tone=${note.fits ? 'neutral' : 'warning'}>
        <p><strong>${note.title}.</strong> ${note.text}</p>
      </ana-banner>
    `;
  }

  // Only what does not fit is news.
  conflict(id, answer) {
    const note = this.compare(id, answer);
    return note && !note.fits ? ` ${note.title}.` : '';
  }

  get report() {
    const reason = (answer, why) => (why ? `${answer === 'depends' ? ' It is right if' : ' Why'}: "${why}"` : '');
    const single = ({ id, answer, why }) => `- **${names[answer]}:** ${situations[id].text}${reason(answer, why)}${this.conflict(id, answer)} (\`${id}\`)`;
    const pair = ({ id, answer, why }) => {
      const { left, right, place } = pairs[id];
      const chosen =
        answer === 'depends'
          ? `- **It depends:** ${left.name} (left), or ${right.name.toLowerCase()} (right)${why ? `. When which one: "${why}"` : ''}`
          : `- **Kiss:** ${pairs[id][answer].name}${why ? `. Why: "${why}"` : ''}\n- **Hiss:** ${pairs[id][other[answer]].name}`;
      return `${place}\n\n${chosen}\n\n(\`${id}\`: ${answer})${this.conflict(id, answer)}`;
    };
    const lines = this.results.map(({ title, rows }) => `## ${title}\n\n${rows.map((row) => (pairs[row.id] ? pair(row) : single(row))).join('\n')}`);
    return `# Hiss or Kiss${this.deck === 'settled' ? ', settled cards' : ''}

Anaconda ${version}, ${innerWidth < 600 ? 'on a phone' : 'on a large screen'}. ${this.cards.some((id) => pairs[id]) ? 'Each card has two versions of a page. The one that got the Kiss is the choice.' : 'Hiss is wrong, Kiss is right.'}

${lines.join('\n\n')}${this.missing ? `\n\n## What is missing\n\n${this.missing}` : ''}

Read docs/hiss-or-kiss.md, and do step 2.`;
  }

  copy = async () => {
    try {
      await navigator.clipboard.writeText(this.report);
    } catch {
      // Some browsers do not allow this in a frame. Then the old way still works.
      const area = Object.assign(document.createElement('textarea'), { value: this.report });
      document.body.append(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    this.status = 'Copied. Paste it in Claude';
  };

  // Opens a new issue that is already filled in. You still press Create yourself.
  saveToGitHub = () => {
    const title = `Hiss or Kiss${this.deck === 'settled' ? ' again' : ''}: ${this.deck === 'open' ? roundNames[this.round].toLowerCase() : this.results.map(({ title: topic }) => topic.toLowerCase()).join(', ')}`;
    const address = (body) => `${ISSUE}?${new URLSearchParams({ title, labels: 'rules', body })}`;
    const full = address(this.report);
    if (full.length < LONGEST) {
      window.open(full, '_blank', 'noopener');
      return;
    }
    window.open(address('Paste your answers here. They are already copied.'), '_blank', 'noopener');
    this.copy().then(() => (this.status = 'Too long for a link, so it is copied. Paste it in the issue'));
  };

  frame(id, side) {
    const globals = `theme:${this.theme};mode:${this.mode}`;
    return `iframe.html?viewMode=story&id=experiments-hiss-or-kiss--${side ? 'one-of-two' : 'situation'}&args=which:${id}${side ? `;side:${side}` : ''}&globals=${globals}`;
  }

  renderOne(id) {
    return html`
      <iframe src=${this.frame(id)} title=${situations[id].text} tabindex="-1" inert></iframe>
      <div class="hk-text">
        ${placeOf(id) ? html`<p class="ana-text-sm-regular hk-muted">${placeOf(id)}</p>` : nothing}
        <p class="ana-text-md-semibold">${situations[id].text}</p>
      </div>
      ${Object.entries(names).map(([answer, name]) => html`<span class="hk-stamp ana-text-2xl-semibold" data-for=${answer} aria-hidden="true">${name}</span>`)}
    `;
  }

  // The one that you swipe to gets the Kiss, and the other one gets the Hiss.
  renderPair(id) {
    return html`
      <div class="hk-pair" data-shown=${this.shown}>
        ${sides.map(
          (side) => html`
            <div data-side=${side}>
              <p class="ana-text-md-semibold">${pairs[id][side].name}<span class="hk-tap ana-text-sm-regular hk-muted">Tap to see the other one</span></p>
              <iframe src=${this.frame(id, side)} title=${pairs[id][side].name} tabindex="-1" inert></iframe>
              <span class="hk-stamp ana-text-2xl-semibold" data-for="kiss" aria-hidden="true">Kiss</span>
              <span class="hk-stamp ana-text-2xl-semibold" data-for="hiss" aria-hidden="true">Hiss</span>
            </div>
          `,
        )}
      </div>
      <span class="hk-stamp ana-text-2xl-semibold" data-for="depends" aria-hidden="true">It depends</span>
    `;
  }

  // The next two cards are already there, so you never wait.
  renderCards() {
    const cards = this.left.slice(0, 3);
    return html`
      <div class="hk-stack">
        ${repeat(
          cards,
          (id) => id,
          (id, index) => html`
            <div
              class="hk-card"
              ?data-top=${index === 0}
              ?inert=${index > 0}
              style="--depth: ${index}; z-index: ${index ? 2 - index : 3}"
              @wheel=${this.handleWheel}
              @pointerdown=${this.handleDown}
              @pointermove=${this.handleMove}
              @pointerup=${this.handleUp}
              @pointercancel=${this.handleUp}
            >
              ${pairs[id] ? this.renderPair(id) : this.renderOne(id)}
            </div>
          `,
        )}
      </div>
      ${this.asking
        ? html`
            <form class="hk-why" @submit=${this.handleWhy}>
              ${this.renderNote(this.left[0], this.asking)}
              <ana-text-field name="why" label=${question(this.left[0], this.asking)} @input=${this.handleTyping}></ana-text-field>
              <div>
                <ana-button type="submit">${this.typed ? 'Next' : 'Skip'}</ana-button>
                <ana-button variant="ghost" @click=${this.back}>Back</ana-button>
              </div>
            </form>
          `
        : html`
            <div class="hk-buttons">
              ${this.isPair
                ? html`
                    <ana-button variant="secondary" description=${pairs[this.left[0]].left.name} @click=${() => this.choose('left')}>Kiss left</ana-button>
                    <ana-button variant="ghost" @click=${() => this.choose('depends')}>It depends</ana-button>
                    <ana-button variant="secondary" description=${pairs[this.left[0]].right.name} @click=${() => this.choose('right')}>Kiss right</ana-button>
                  `
                : html`
                    <ana-button variant="secondary" icon="close" @click=${() => this.choose('hiss')}>Hiss</ana-button>
                    <ana-button variant="ghost" @click=${() => this.choose('depends')}>It depends</ana-button>
                    <ana-button variant="secondary" icon="check" @click=${() => this.choose('kiss')}>Kiss</ana-button>
                  `}
            </div>
          `}
    `;
  }

  // One question can become a rule if something is right and nothing depends.
  isClear(rows) {
    return rows.some(({ id, answer }) => pairs[id] || answer === 'kiss') && rows.every(({ answer }) => answer !== 'depends');
  }

  // What this card is about, and how far you are.
  renderNow(count, total) {
    const id = this.left[0];
    return html`
      <div class="hk-now">
        <h2 class=${pairs[id] ? 'ana-text-2xl-semibold' : 'ana-text-md-semibold'}>${titleOf(id)}</h2>
        <p class="ana-text-sm-regular hk-muted" role="status">
          Card ${count + 1} of ${total}<span class="hk-hidden">. ${pairs[id] ? `Left: ${pairs[id].left.name}. Right: ${pairs[id].right.name}.` : situations[id].text}</span>
        </p>
        ${pairs[id] ? html`<p class="hk-place ana-text-md-regular">${placeOf(id)}</p>` : nothing}
      </div>
    `;
  }

  renderExplainer() {
    return html`
      <div class="hk-result">
        <ana-card>
          <ul>
            <li><ana-badge tone="positive">Kiss</ana-badge><p class="ana-text-md-regular">Swipe to the one you like, or press the left or the right arrow. The other one gets the Hiss.</p></li>
            <li><ana-badge tone="warning">It depends</ana-badge><p class="ana-text-md-regular">Both can be right. Swipe up, or press the up arrow, and say when.</p></li>
          </ul>
          <hr class="ana-divider" />
          <p>On a phone, you see one version at a time. Tap it to see the other one.</p>
          <p>A round has five cards. After each one you can say why, but you do not have to. Your answers become rules for people and for AI.</p>
          <ana-button slot="actions" @click=${() => this.show('')}>${this.answers.length ? 'Go on' : 'Start'}</ana-button>
        </ana-card>
      </div>
    `;
  }

  // Everything comes from settled.js, so nobody has to keep it up to date.
  renderHistory() {
    const byTopic = Object.entries(Object.groupBy(Object.keys(settled), group));
    return html`
      <div class="hk-result">
        <ana-card>
          <ana-accordion>
            ${byTopic.map(([, ids]) => {
              const { issue } = settled[ids[0]];
              return html`
                <ana-accordion-item help=${`Settled on ${dates[issue]}`}>
                  <h2 slot="heading">${titleOf(ids[0])}</h2>
                  <p><strong>The rule:</strong> ${ruleOf(ids[0])}</p>
                  <ul>
                    ${ids.map((id) => this.renderAnswer(id, settled[id].answer))}
                  </ul>
                  <p><a class="ana-link" href=${issue} target="_blank" rel="noreferrer">See the answers on GitHub</a></p>
                </ana-accordion-item>
              `;
            })}
          </ana-accordion>
          <ana-button slot="actions" @click=${() => this.show('')}>Back to the cards</ana-button>
        </ana-card>
      </div>
    `;
  }

  renderView() {
    const [title, text] = {
      explainer: ['How it works', 'You see one page in two versions. Only one thing is different.'],
      history: ['What we settled', 'All questions that have a rule now.'],
    }[this.view];
    return html`
      <main class="hk">
        <header>
          <img src="./snake-small.png" alt="" width="56" height="56" />
          <div>
            <h1 class="ana-text-xl-semibold" tabindex="-1">${title}</h1>
            <p class="ana-text-sm-regular hk-muted">${text}</p>
          </div>
        </header>
        ${this.view === 'explainer' ? this.renderExplainer() : this.renderHistory()}
      </main>
    `;
  }

  // One line for what you said. A pair has two: the one you chose, and the other one.
  renderAnswer(id, answer, why) {
    const line = (what, text, more = nothing) => html`<li><ana-badge tone=${tones[what]}>${names[what]}</ana-badge><div><p class="ana-text-md-regular">${text}</p>${more}</div></li>`;
    const more = html`
      ${why ? html`<p class="ana-text-sm-regular hk-muted">${answer === 'depends' && !pairs[id] ? 'It is right if… ' : ''}${why}</p>` : nothing}
      ${this.conflict(id, answer) ? html`<p class="ana-text-sm-semibold">${this.conflict(id, answer).trim()}</p>` : nothing}
    `;
    if (!pairs[id]) return line(answer, situations[id].text, more);
    if (answer === 'depends') return line('depends', `${pairs[id].left.name}, or ${pairs[id].right.name.toLowerCase()}`, more);
    return html`${line('kiss', pairs[id][answer].name, more)}${line('hiss', pairs[id][other[answer]].name)}`;
  }

  renderResult() {
    return html`
      <div class="hk-result">
        ${this.results.map(
          ({ title, rows }) => html`
            <ana-card>
              <h2 slot="heading">${title}</h2>
              ${rows.length && this.isClear(rows)
                ? html`<ana-badge slot="end" tone="positive">Clear</ana-badge>`
                : html`<ana-badge slot="end" tone="warning">Still open</ana-badge>`}
              <ul>
                ${rows.map(
                  ({ id, answer, why }) => this.renderAnswer(id, answer, why),
                )}
              </ul>
            </ana-card>
          `,
        )}
        <ana-text-area
          name="missing"
          label="What is missing?"
          help="A situation you see often, or a rule you already know. It goes with your answers."
          .value=${this.missing}
          @input=${this.handleMissing}
        ></ana-text-area>
      </div>
    `;
  }

  // The table and the cards have the same mode. The card stands out with its edge and its shadow.
  willUpdate() {
    this.dataset.theme = this.theme;
    this.dataset.mode = this.mode;
  }

  render() {
    if (this.view) return this.renderView();
    const total = this.cards.length;
    if (!total) {
      return html`
        <main class="hk">
          <header>
            <img src="./snake-small.png" alt="" width="56" height="56" />
            <div>
              <h1 class="ana-text-xl-semibold" tabindex="-1">No cards left</h1>
              <p class="ana-text-sm-regular hk-muted">Every question has a rule. New cards come when there is a new gap.</p>
            </div>
          </header>
          <ana-button variant="secondary" style="justify-self: start; align-self: start" @click=${() => this.show('history')}>What we settled</ana-button>
        </main>
      `;
    }
    const count = total - this.left.length;
    const done = count === total;
    const last = this.round === this.rounds.length - 1;
    return html`
      <main class="hk" ?data-asking=${this.asking} ?data-wide=${!done && this.isPair}>
        <header>
          <img src="./snake-small.png" alt="" width="56" height="56" />
          <div>
            <h1 class="ana-text-xl-semibold" tabindex="-1">${done ? 'This round is done' : this.deck === 'settled' ? 'Hiss or Kiss, again' : 'Hiss or Kiss'}</h1>
            <p class="ana-text-sm-regular hk-muted">
              ${done ? `Save your answers first${last ? '. There are no more cards for now' : ', and then go to the next round'}.` : this.isPair ? 'Which one is right for the design system? Swipe to the one you like, or up if it depends.' : 'Is this right for the design system? Swipe left for no, right for yes, up if it depends.'}
            </p>
          </div>
        </header>
        ${done ? this.renderResult() : html`${this.renderNow(count, total)} ${this.renderCards()}`}
        <footer>
          <p class="ana-text-sm-regular hk-muted" role="status">
            ${done ? this.status || `${count} answers` : this.rounds.length > 1 ? `Round ${this.round + 1} of ${this.rounds.length}${this.deck === 'open' ? `: ${roundNames[this.round]}` : ''}` : ''}
          </p>
          <div>
            ${done
              ? nothing
              : html`
                  <ana-button variant="ghost" size="sm" @click=${() => this.show('explainer')}>How it works</ana-button>
                  <ana-button variant="ghost" size="sm" @click=${() => this.show('history')}>What we settled</ana-button>
                `}
            <ana-button variant="ghost" size="sm" ?disabled=${!count && !this.round} @click=${this.undo}>Undo</ana-button>
            ${done
              ? html`
                  <ana-button variant="secondary" size="sm" @click=${this.copy}>Copy</ana-button>
                  <ana-button size="sm" icon="external" @click=${this.saveToGitHub}>Save to GitHub</ana-button>
                  ${last
                    ? html`<ana-button variant="secondary" size="sm" @click=${this.startAgain}>Start again</ana-button>`
                    : html`<ana-button variant="secondary" size="sm" @click=${() => this.goTo(this.round + 1)}>Next round</ana-button>`}
                `
              : nothing}
          </div>
        </footer>
      </main>
    `;
  }
}

customElements.define('hiss-or-kiss', HissOrKiss);
