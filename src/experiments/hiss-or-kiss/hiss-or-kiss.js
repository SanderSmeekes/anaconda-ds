import { LitElement, html, nothing } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { version } from '../../../package.json';
import { situations, topics } from './situations.js';

const ids = Object.keys(situations);
const names = { hiss: 'Hiss', kiss: 'Kiss', depends: 'It depends' };
const tones = { hiss: 'critical', kiss: 'positive', depends: 'warning' };
const KEY = 'hiss-or-kiss';
const FAR = 110; // How far you drag before it counts.

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? [];
    return saved.filter(({ id }) => situations[id]);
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
    asking: { state: true },
    copied: { state: true },
  };

  constructor() {
    super();
    this.answers = load();
    this.asking = false;
    this.copied = false;
    try {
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
    return ids.filter((id) => !done.has(id));
  }

  get top() {
    return this.querySelector('.hk-card[data-top]');
  }

  save(answers) {
    this.answers = answers;
    this.copied = false;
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
      if (this.asking) this.querySelector('[name="why"]').focus();
    });
  };

  updated(changed) {
    if (changed.has('asking') && this.asking) requestAnimationFrame(() => this.querySelector('[name="why"]').focus());
  }

  // In a field, the arrows move through the text. Enter leaves the field, and then they swipe again.
  isTyping(event) {
    const field = event.target.closest?.('ana-text-area, ana-text-field');
    if (field?.localName === 'ana-text-field' && event.key === 'Enter') field.shadowRoot.activeElement?.blur();
    return Boolean(field);
  }

  handleKey = (event) => {
    if (this.asking || event.altKey || event.ctrlKey || event.metaKey || this.isTyping(event)) return;
    const answer = { ArrowLeft: 'hiss', ArrowRight: 'kiss', ArrowUp: 'depends' }[event.key];
    if (answer && this.left.length) {
      event.preventDefault();
      this.choose(answer);
    }
    if (event.key === 'Backspace') this.undo();
  };

  // Follows your finger, one to one.
  handleDown = (event) => {
    if (event.button || this.leaving) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    this.start = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    event.currentTarget.dataset.dragging = '';
  };

  handleMove = (event) => {
    if (!this.start) return;
    const x = event.clientX - this.start.x;
    const y = Math.min(0, event.clientY - this.start.y);
    this.draw(event.currentTarget, x, y);
  };

  handleUp = (event) => {
    if (!this.start) return;
    const card = event.currentTarget;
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
    card.style.setProperty('--sure', Math.min(1, far / FAR));
    card.dataset.answer = answer ?? '';
  }

  async choose(answer) {
    if (this.leaving) return;
    const note = this.querySelector('[name="note"]').value.trim();
    if (answer === 'depends' && !note) {
      this.draw(this.top, 0, -60);
      this.asking = true;
      return;
    }
    await this.leave(answer, note);
  }

  async leave(answer, why = '') {
    const card = this.top;
    const id = this.left[0];
    this.leaving = true;
    card.dataset.leaving = '';
    const { offsetWidth: width, offsetHeight: height } = this;
    this.draw(card, { hiss: -width, kiss: width, depends: 0 }[answer], answer === 'depends' ? -height : 0);
    await Promise.all(card.getAnimations().map(({ finished }) => finished.catch(() => {})));
    this.leaving = false;
    this.querySelector('[name="note"]').value = '';
    this.save([...this.answers, { id, answer, why }]);
  }

  handleMissing = (event) => {
    this.missing = event.currentTarget.value.trim();
    this.copied = false;
    try {
      localStorage.setItem(`${KEY}-missing`, this.missing);
    } catch {
      // It still goes with the answers if you copy them now.
    }
  };

  undo = () => {
    if (!this.leaving) this.save(this.answers.slice(0, -1));
  };

  handleWhy = (event) => {
    event.preventDefault();
    const field = this.querySelector('[name="why"]');
    const why = field.value.trim();
    field.value = '';
    this.why = why;
    this.asking = false;
  };

  handleClose = () => {
    this.asking = false;
    // Closed without an answer, so the card comes back.
    if (this.why === undefined) this.draw(this.top, 0, 0);
    else this.leave('depends', this.why);
    this.why = undefined;
  };

  get report() {
    const lines = Object.entries(topics).map(([topic, title]) => {
      const rows = this.answers.filter(({ id }) => situations[id].topic === topic);
      return `## ${title}\n\n${rows.map(({ id, answer, why }) => `- **${names[answer]}:** ${situations[id].text}${why ? ` ${answer === 'depends' ? 'It is right if' : 'Why'}: "${why}"` : ''} (\`${id}\`)`).join('\n')}`;
    });
    return `# My answers from Hiss or Kiss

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
    this.copied = true;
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
              style="--depth: ${index}; z-index: ${3 - index}"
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
      <ana-text-field name="note" label="Why? You can skip this"></ana-text-field>
      <div class="hk-buttons">
        <ana-button variant="secondary" icon="close" @click=${() => this.choose('hiss')}>Hiss</ana-button>
        <ana-button variant="ghost" @click=${() => this.choose('depends')}>It depends</ana-button>
        <ana-button variant="secondary" icon="check" @click=${() => this.choose('kiss')}>Kiss</ana-button>
      </div>
      <ana-modal heading="What does it depend on?" .open=${this.asking} @close=${this.handleClose}>
        <ana-text-area name="why" label="Finish the sentence: it is right if…" help="One reason is enough. This is often the best part of a rule."></ana-text-area>
        <ana-button slot="actions" @click=${this.handleWhy}>Next</ana-button>
      </ana-modal>
    `;
  }

  renderResult() {
    return html`
      <div class="hk-result">
        ${Object.entries(topics).map(([topic, title]) => {
          const rows = this.answers.filter(({ id }) => situations[id].topic === topic);
          return html`
            <ana-card>
              <h2 slot="heading">${title}</h2>
              <ul>
                ${rows.map(
                  ({ id, answer, why }) => html`
                    <li>
                      <ana-badge tone=${tones[answer]}>${names[answer]}</ana-badge>
                      <div>
                        <p class="ana-text-md-regular">${situations[id].text}</p>
                        ${why ? html`<p class="ana-text-sm-regular hk-muted">${answer === 'depends' ? 'It is right if… ' : ''}${why}</p>` : nothing}
                      </div>
                    </li>
                  `,
                )}
              </ul>
            </ana-card>
          `;
        })}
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

  render() {
    const count = this.answers.length;
    const done = count === ids.length;
    return html`
      <main class="hk">
        <header>
          <img src="./snake-small.png" alt="" width="56" height="56" />
          <div>
            <h1 class="ana-text-xl-semibold">${done ? 'Done. Now make rules of it' : 'Hiss or Kiss'}</h1>
            <p class="ana-text-sm-regular hk-muted">
              ${done ? 'Copy your answers and paste them in Claude.' : 'Is this right for Anaconda? Swipe left for no, right for yes, up if it depends.'}
            </p>
          </div>
        </header>
        ${done ? this.renderResult() : this.renderCards()}
        <footer>
          <p class="ana-text-sm-regular hk-muted" role="status">
            ${done ? (this.copied ? 'Copied' : `${count} answers`) : html`${count + 1} of ${ids.length}<span class="hk-hidden">. ${situations[this.left[0]].text}</span>`}
          </p>
          <div>
            ${done ? html`<ana-button variant="ghost" size="sm" @click=${() => this.save([])}>Start again</ana-button>` : nothing}
            <ana-button variant="ghost" size="sm" ?disabled=${!count} @click=${this.undo}>Undo</ana-button>
            ${done ? html`<ana-button size="sm" @click=${this.copy}>Copy answers</ana-button>` : nothing}
          </div>
        </footer>
      </main>
    `;
  }
}

customElements.define('hiss-or-kiss', HissOrKiss);
