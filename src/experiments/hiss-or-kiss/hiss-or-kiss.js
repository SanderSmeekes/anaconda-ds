import { LitElement, html, nothing } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { version } from '../../../package.json';
import { rounds, situations, topics } from './situations.js';

const names = { hiss: 'Hiss', kiss: 'Kiss', depends: 'It depends' };
const tones = { hiss: 'critical', kiss: 'positive', depends: 'warning' };
const questions = { hiss: 'Why is it wrong?', kiss: 'Why is it right?', depends: 'It is right if…' };
const rest = { hiss: [-1, 0], kiss: [1, 0], depends: [0, -1] }; // The side where the card waits while you write.
const ISSUE = 'https://github.com/SanderSmeekes/anaconda-ds/issues/new';
const LONGEST = 7500; // GitHub does not open a longer address.
const KEY = 'hiss-or-kiss';
const FAR = 110; // How far you drag before it counts.

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? [];
    // An answer without a reason is no use, so that card comes back.
    return saved.filter(({ id, why }) => situations[id] && why);
  } catch {
    return [];
  }
};

// An experiment: swipe through situations, and turn the answers into rules.
class HissOrKiss extends LitElement {
  static properties = {
    theme: {},
    mode: {},
    answers: { state: true },
    round: { state: true },
    asking: { state: true },
    error: { state: true },
    status: { state: true },
  };

  constructor() {
    super();
    this.answers = load();
    this.round = 0;
    this.asking = '';
    this.error = '';
    this.status = '';
    try {
      this.round = Math.min(Number(localStorage.getItem(`${KEY}-round`)) || 0, rounds.length - 1);
      this.missing = localStorage.getItem(`${KEY}-missing`) ?? '';
    } catch {
      this.missing = '';
    }
  }

  // The page styles have to reach it, so there is no shadow root.
  createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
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
    return rounds[this.round].filter((id) => !done.has(id));
  }

  // The answers of this round, for each question.
  get results() {
    const answers = this.answers.filter(({ id }) => rounds[this.round].includes(id));
    return Object.entries(Object.groupBy(answers, ({ id }) => situations[id].topic)).map(([topic, rows]) => ({
      title: topics[topic],
      rows: rows.sort((a, b) => rounds[this.round].indexOf(a.id) - rounds[this.round].indexOf(b.id)),
    }));
  }

  get top() {
    return this.querySelector('.hk-card[data-top]');
  }

  save(answers) {
    this.answers = answers;
    this.status = '';
    try {
      localStorage.setItem(KEY, JSON.stringify(answers));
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
    if (this.asking) {
      if (event.key === 'Escape') this.back();
      return;
    }
    // In a field, the keys are for the text.
    if (event.target.closest?.('ana-text-area')) return;
    const answer = { ArrowLeft: 'hiss', ArrowRight: 'kiss', ArrowUp: 'depends' }[event.key];
    if (answer && this.left.length) {
      event.preventDefault();
      this.choose(answer);
    }
    if (event.key === 'Backspace') this.undo();
  };

  // The part of a card that scrolls: an open modal or drawer, or else the page itself.
  get scroller() {
    const page = this.top.querySelector('iframe').contentDocument;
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
      this.scroller?.scrollBy(0, event.deltaY);
    },
  };

  // Follows your finger, one to one.
  handleDown = (event) => {
    if (event.button || this.leaving || this.asking) return;
    event.currentTarget.setPointerCapture(event.pointerId);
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
    this.start = undefined;
    delete card.dataset.dragging;
    const answer = this.meaning(x, y);
    const far = answer === 'depends' ? -y : Math.abs(x);
    if (event.type === 'pointerup' && answer && (far > FAR || quick)) this.choose(answer);
    else this.draw(card, 0, 0);
  };

  meaning(x, y) {
    if (-y > Math.abs(x)) return 'depends';
    return x < 0 ? 'hiss' : x > 0 ? 'kiss' : undefined;
  }

  draw(card, x, y) {
    const answer = this.meaning(x, y);
    const far = answer === 'depends' ? -y : Math.abs(x);
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
    card.style.setProperty('--turn', `${x / 40}deg`);
    this.style.setProperty('--sure', Math.min(1, far / FAR));
    card.dataset.answer = answer ?? '';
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
    this.error = '';
    this.draw(this.top, 0, 0);
  };

  handleWhy = (event) => {
    event.preventDefault();
    const why = this.querySelector('[name="why"]').value.trim();
    if (!why) {
      this.error = 'Write one reason. Without it, this cannot become a rule.';
      this.querySelector('[name="why"]').focus();
      return;
    }
    const answer = this.asking;
    this.asking = '';
    this.error = '';
    this.leave(answer, why);
  };

  async leave(answer, why) {
    const card = this.top;
    const id = this.left[0];
    this.leaving = true;
    card.dataset.leaving = '';
    const { offsetWidth: width, offsetHeight: height } = this;
    this.draw(card, { hiss: -width, kiss: width, depends: 0 }[answer], answer === 'depends' ? -height : 0);
    await Promise.all(card.getAnimations().map(({ finished }) => finished.catch(() => {})));
    this.leaving = false;
    this.style.setProperty('--sure', 0);
    this.save([...this.answers, { id, answer, why }]);
  }

  handleMissing = (event) => {
    this.missing = event.currentTarget.value.trim();
    this.status = '';
    try {
      localStorage.setItem(`${KEY}-missing`, this.missing);
    } catch {
      // It still goes with the answers if you copy them now.
    }
  };

  // Takes back the last answer. On the first card, it goes back to the round before.
  undo = () => {
    if (this.leaving) return;
    const last = this.answers.findLast(({ id }) => rounds[this.round].includes(id));
    if (last) this.save(this.answers.filter((answer) => answer !== last));
    else if (this.round) this.goTo(this.round - 1);
  };

  goTo(round) {
    this.round = round;
    this.missing = '';
    this.status = '';
    try {
      localStorage.setItem(`${KEY}-round`, round);
      localStorage.removeItem(`${KEY}-missing`);
    } catch {
      // Without storage it starts at the first round next time.
    }
  }

  startAgain = () => {
    this.save([]);
    this.goTo(0);
  };

  get report() {
    const lines = this.results.map(
      ({ title, rows }) =>
        `## ${title}\n\n${rows.map(({ id, answer, why }) => `- **${names[answer]}:** ${situations[id].text}${answer === 'depends' ? ' It is right if' : ' Why'}: "${why}" (\`${id}\`)`).join('\n')}`,
    );
    return `# Hiss or Kiss, round ${this.round + 1}

Anaconda ${version}, ${innerWidth < 600 ? 'on a phone' : 'on a large screen'}. Hiss is wrong, Kiss is right.

${lines.join('\n\n')}${this.missing ? `\n\n## What is missing\n\n${this.missing}` : ''}

Suggest one rule for each topic, with MUST, MUST NOT or SHOULD, and say where it goes. If my answers do not agree, ask me. Do not write anything in the repo before I say yes.`;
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
    const title = `Hiss or Kiss, round ${this.round + 1}: ${this.results.map(({ title: topic }) => topic.toLowerCase()).join(', ')}`;
    const address = (body) => `${ISSUE}?${new URLSearchParams({ title, labels: 'rules', body })}`;
    const full = address(this.report);
    if (full.length < LONGEST) {
      window.open(full, '_blank', 'noopener');
      return;
    }
    window.open(address('Paste your answers here. They are already copied.'), '_blank', 'noopener');
    this.copy().then(() => (this.status = 'Too long for a link, so it is copied. Paste it in the issue'));
  };

  frame(id) {
    const globals = `theme:${this.theme};mode:${this.mode}`;
    return `iframe.html?viewMode=story&id=experiments-hiss-or-kiss--situation&args=which:${id}&globals=${globals}`;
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
              data-theme=${this.theme}
              data-mode=${this.mode}
              style="--depth: ${index}; z-index: ${index ? 2 - index : 3}"
              @wheel=${this.handleWheel}
              @pointerdown=${this.handleDown}
              @pointermove=${this.handleMove}
              @pointerup=${this.handleUp}
              @pointercancel=${this.handleUp}
            >
              <iframe src=${this.frame(id)} title=${situations[id].text} tabindex="-1" inert></iframe>
              <p class="ana-text-md-semibold">${situations[id].text}</p>
              ${Object.entries(names).map(([answer, name]) => html`<span class="hk-stamp ana-text-2xl-semibold" data-for=${answer} aria-hidden="true">${name}</span>`)}
            </div>
          `,
        )}
      </div>
      ${this.asking
        ? html`
            <form class="hk-why" @submit=${this.handleWhy}>
              <ana-text-field name="why" label=${questions[this.asking]} error=${this.error}></ana-text-field>
              <div>
                <ana-button type="submit">Next</ana-button>
                <ana-button variant="ghost" @click=${this.back}>Back</ana-button>
              </div>
            </form>
          `
        : html`
            <div class="hk-buttons">
              <ana-button variant="secondary" icon="close" @click=${() => this.choose('hiss')}>Hiss</ana-button>
              <ana-button variant="ghost" @click=${() => this.choose('depends')}>It depends</ana-button>
              <ana-button variant="secondary" icon="check" @click=${() => this.choose('kiss')}>Kiss</ana-button>
            </div>
          `}
    `;
  }

  renderResult() {
    return html`
      <div class="hk-result">
        ${this.results.map(
          ({ title, rows }) => html`
            <ana-card data-theme=${this.theme} data-mode=${this.mode}>
              <h2 slot="heading">${title}</h2>
              <ul>
                ${rows.map(
                  ({ id, answer, why }) => html`
                    <li>
                      <ana-badge tone=${tones[answer]}>${names[answer]}</ana-badge>
                      <div>
                        <p class="ana-text-md-regular">${situations[id].text}</p>
                        <p class="ana-text-sm-regular hk-muted">${answer === 'depends' ? 'It is right if… ' : ''}${why}</p>
                      </div>
                    </li>
                  `,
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

  // The table has the opposite mode of the cards, so they always stand out.
  willUpdate() {
    this.dataset.theme = this.theme;
    this.dataset.mode = this.mode === 'dark' ? 'light' : 'dark';
  }

  render() {
    const total = rounds[this.round].length;
    const count = total - this.left.length;
    const done = count === total;
    const last = this.round === rounds.length - 1;
    return html`
      <main class="hk" ?data-asking=${this.asking}>
        <header>
          <img src="./snake-small.png" alt="" width="56" height="56" />
          <div>
            <h1 class="ana-text-xl-semibold">${done ? `Round ${this.round + 1} is done` : 'Hiss or Kiss'}</h1>
            <p class="ana-text-sm-regular hk-muted">
              ${done ? `Save your answers first${last ? '. This was the last round' : ', and then go to the next round'}.` : 'Is this right for Anaconda? Swipe left for no, right for yes, up if it depends.'}
            </p>
          </div>
        </header>
        ${done ? this.renderResult() : this.renderCards()}
        <footer>
          <p class="ana-text-sm-regular hk-muted" role="status">
            ${done ? this.status || `${count} answers` : html`Round ${this.round + 1} of ${rounds.length}, card ${count + 1} of ${total}<span class="hk-hidden">. ${situations[this.left[0]].text}</span>`}
          </p>
          <div>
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
