import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { repeat } from 'lit/directives/repeat.js';
import { fieldStyles, labelText } from '../field-styles.js';
import { solidGlass, topLight } from '../gloss-styles.js';
import { lessMotion, movement } from '../motion.js';
import { RequiredController } from '../required.js';
import '../button/ana-button.js';
import '../icon/ana-icon.js';
import { fits, kindsIn, sizeText } from './files.js';
import { Language } from '../words.js';

const hasFiles = (event) => event.dataTransfer?.types.includes('Files');

/**
 * Lets someone add a photo or a document. On a computer they can also drop it. It goes along with the form, like every other field.
 *
 * @element ana-file-upload
 * @fires change - When a file is added or taken out. Read `files`.
 * @rule It MUST say in `help` what someone can add, like "JPG or PNG, up to 5 MB".
 * @rule It MUST have `accept` and `max-size` if not every file is right, so people hear it right away and not after they send the form.
 * @rule It MUST be the variant `button` if the page shows the file itself, like a new profile photo.
 * @rule It MUST NOT send the file by itself. While the form is on its way, use `loading` on the button of the form.
 * @rule In a form, a field that people can skip MUST have `optional`. A field that they must fill in MUST NOT get a star or another mark.
 * @never `required` and `optional` - A field is one or the other.
 * @keyboard Tab - Moves to the button, and then to the button to take out each file. Something disabled is skipped.
 * @keyboard Enter or Space - Opens the files of the computer, or takes out the file.
 */
export class AnaFileUpload extends FormControl {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    help: {},
    error: { reflect: true },
    variant: { reflect: true },
    accept: {},
    maxSize: { type: Number, attribute: 'max-size' },
    multiple: { type: Boolean, reflect: true },
    name: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    optional: { type: Boolean, reflect: true },
    files: { attribute: false },
    /** @ignore */
    near: { state: true },
    /** @ignore */
    over: { state: true },
    /** @ignore */
    said: { state: true },
  };

  static styles = [
    fieldStyles,
    css`
      /* A long name of a file never makes the field wider. */
      :host,
      ul {
        grid-template-columns: minmax(0, 1fr);
      }
      input {
        display: none;
      }
      .label {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        column-gap: var(--ana-space-3);
        font-weight: var(--ana-font-weight-semibold);
      }
      .area {
        --open: 0px;
        position: relative;
        display: grid;
        justify-items: center;
        gap: var(--ana-space-2);
        /* Room to open, without touching the text above and below it. */
        margin-block: var(--ana-space-1);
        padding: var(--ana-space-6) var(--ana-space-4);
        color: var(--ana-color-text-muted);
        text-align: center;
        cursor: pointer;
      }
      /* The edge is its own layer, so it can open and close while everything around it stays in its place. */
      .edge {
        position: absolute;
        inset: calc(-1 * var(--open)) 0;
        overflow: hidden;
        border: var(--ana-border-width-default) dashed var(--ana-color-border-strong);
        border-radius: var(--ana-radius-tall);
        background: var(--ana-color-surface-default);
      }
      .area > :not(.edge, .flying) {
        position: relative;
      }
      /* There is a file somewhere above the page. */
      .near .edge {
        border-color: var(--ana-color-selected-default);
      }
      /* It is above this area, so the area opens to take it. */
      .over {
        --open: var(--ana-space-1);
      }
      /* A light below the file, that goes where the file goes. */
      .edge::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(
          circle at var(--x, 50%) var(--y, 50%),
          color-mix(in srgb, var(--ana-color-selected-default) 22%, transparent),
          transparent 160px
        );
        opacity: 0;
      }
      .over .edge::before {
        opacity: 1;
      }
      :host([error]:not([error=''])) .edge {
        border-color: var(--ana-color-border-critical);
      }
      :host(:disabled) .area {
        color: var(--ana-color-action-disabled-text);
        cursor: not-allowed;
      }
      :host(:disabled) .edge {
        border-color: var(--ana-color-border-default);
        background: var(--ana-color-action-disabled-default);
      }
      /* On a phone nobody drops a file, so there is only the button. */
      @media (hover: none) {
        .area {
          justify-items: start;
          margin: 0;
          padding: 0;
        }
        .edge,
        .drop {
          display: none;
        }
      }

      ul {
        display: grid;
        gap: var(--ana-space-2);
        margin: var(--ana-space-1) 0 0;
        padding: 0;
        list-style: none;
      }
      li {
        display: flex;
        align-items: center;
        gap: var(--ana-space-3);
        padding: var(--ana-space-2);
        border: var(--ana-border-width-default) solid var(--ana-color-border-default);
        border-radius: var(--ana-radius-tall);
        ${solidGlass}
        box-shadow:
          ${topLight},
          var(--ana-shadow-raised);
      }
      .small {
        display: grid;
        flex: none;
        place-items: center;
        overflow: hidden;
        width: var(--ana-size-control-md);
        height: var(--ana-size-control-md);
        border-radius: var(--ana-radius-sm);
        background: var(--ana-color-action-secondary-default);
        color: var(--ana-color-text-muted);
      }
      .small img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .what {
        flex: 1;
        min-width: 0;
      }
      .what p {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .what .name {
        color: var(--ana-color-text-default);
        font-weight: var(--ana-font-weight-semibold);
      }
      /* The file that flies to its row, or back out. */
      .flying {
        position: absolute;
        z-index: 1;
        pointer-events: none;
      }
      .hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
      }

      @media (prefers-reduced-motion: no-preference) {
        .edge {
          transition: inset var(--ana-motion-duration-spring) var(--ana-motion-easing-spring);
        }
        .edge::before {
          transition: opacity var(--ana-motion-duration-move) var(--ana-motion-easing-out);
        }
      }
    `,
  ];

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** @ignore */
    this.internals = this.attachInternals();
    /** @ignore */
    this.check = new RequiredController(this, {
      missing: () => !this.files.length,
      message: () => this.language.words.needFile,
      anchor: () => this.renderRoot.querySelector('.choose'),
    });
    /** Name of the field. In the variant `button`, this is the text on the button. Always needed. */
    this.label = '';
    /** What someone can add, like "JPG or PNG, up to 5 MB". */
    this.help = '';
    /** What went wrong and how to fix it. Replaces the help text. It fills this in by itself for a file that does not fit. */
    this.error = '';
    /**
     * `area` has a place to drop a file, and shows the files below it. `button` is only a button, for a page that shows the file itself.
     * @type {'area' | 'button'}
     */
    this.variant = 'area';
    /** Which files are right, the same as in HTML, like "image/png, image/jpeg" or ".pdf". */
    this.accept = '';
    /** The biggest file someone can add, in MB. With 0, every size is right. */
    this.maxSize = 0;
    /** Someone can add more than one file. */
    this.multiple = false;
    /** Key used when the form is sent. */
    this.name = '';
    /** Blocks the field. */
    this.disabled = false;
    /** Someone must add a file before the form is sent. If there is none, the form stops and shows an error below it. */
    this.required = false;
    /** Says "Optional" above the field, for a field that people can skip. */
    this.optional = false;
    /**
     * The files that someone added.
     * @type {File[]}
     */
    this.files = [];
    /** @ignore */
    this.near = false;
    /** @ignore */
    this.over = false;
    /** @ignore */
    this.said = '';
    /** @ignore */
    this.pictures = new Map();
  }

  connectedCallback() {
    super.connectedCallback();
    for (const type of ['dragover', 'dragleave', 'drop']) window.addEventListener(type, this.handleWindow);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    for (const type of ['dragover', 'dragleave', 'drop']) window.removeEventListener(type, this.handleWindow);
    for (const address of this.pictures.values()) URL.revokeObjectURL(address);
    this.pictures.clear();
  }

  willUpdate(changed) {
    if (!changed.has('files')) return;
    for (const [file, address] of this.pictures) {
      if (this.files.includes(file)) continue;
      URL.revokeObjectURL(address);
      this.pictures.delete(file);
    }
  }

  updated(changed) {
    if (!changed.has('files') && !changed.has('name')) return;
    const data = new FormData();
    for (const file of this.files) data.append(this.name, file);
    this.internals.setFormValue(this.name && this.files.length ? data : null);
  }

  /** @private */
  formResetCallback() {
    this.files = [];
    this.error = '';
  }

  /** Next to the area, a browser would open the file and leave the page. Then everything in the form is gone.
   * @private */
  handleWindow = (event) => {
    if (!hasFiles(event) || this.variant !== 'area') return;
    if (event.type === 'dragleave') {
      // Only if it left the window, and not one part of the page.
      if (!event.relatedTarget) this.near = this.over = false;
      return;
    }
    if (!event.defaultPrevented) {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'none';
    }
    this.near = event.type === 'dragover' && !this.isDisabled;
    if (!event.composedPath().includes(this)) this.over = false;
  };

  /** @private */
  handleOver(event) {
    if (!hasFiles(event) || this.isDisabled) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    this.over = true;
    this.follow(event);
  }

  /** @private */
  follow({ clientX, clientY, currentTarget }) {
    const box = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty('--x', `${clientX - box.left}px`);
    currentTarget.style.setProperty('--y', `${clientY - box.top}px`);
  }

  /** @private */
  handleDrop(event) {
    if (!hasFiles(event) || this.isDisabled) return;
    event.preventDefault();
    this.near = this.over = false;
    this.add([...event.dataTransfer.files], { x: event.clientX, y: event.clientY });
  }

  /** @private */
  choose() {
    if (!this.isDisabled) this.renderRoot.querySelector('input').click();
  }

  /** @private */
  handleChosen({ target }) {
    const files = [...target.files];
    // Then someone can choose the same file again, after they took it out.
    target.value = '';
    if (files.length) this.add(files);
  }

  /** @private */
  async add(files, from) {
    const wrong = [];
    const problems = [];
    const { words } = this.language;
    const right = files.filter((file) => {
      const problem = !fits(file, this.accept)
        ? words.wrongKind(file.name, kindsIn(this.accept, words))
        : this.maxSize && file.size > this.maxSize * 1024 * 1024
          ? words.tooBig(file.name, sizeText(file.size, words), this.maxSize)
          : '';
      if (problem) {
        wrong.push(file);
        problems.push(problem);
      }
      return !problem;
    });
    if (!this.multiple && right.length > 1) {
      problems.push(words.oneFile(right[0].name));
      right.length = 1;
    }
    // An error that the page set itself is about the old file, so it goes away too.
    this.error = problems.join(' ');
    if (right.length) {
      // The same file twice is almost never what someone wants.
      const isNew = (file) => !this.files.some(({ name, size, lastModified }) => name === file.name && size === file.size && lastModified === file.lastModified);
      const added = this.multiple ? right.filter(isNew) : right;
      this.files = this.multiple ? [...this.files, ...added] : added;
      this.said = words.added(right.map(({ name }) => name).join(', '));
      this.dispatchEvent(new Event('change', { bubbles: true }));
      await this.updateComplete;
      this.swallow(added, from);
    }
    if (wrong.length) this.spit(wrong[0], from);
  }

  /** @private */
  async takeOut(file) {
    const index = this.files.indexOf(file);
    const row = this.renderRoot.querySelectorAll('li')[index];
    if (!lessMotion.matches) {
      const time = { ...movement(this), fill: 'forwards' };
      row.style.overflow = 'hidden';
      await row.animate({ height: [`${row.offsetHeight}px`, 0], paddingBlock: ['', 0], marginBlockEnd: [0, 'calc(-1 * var(--ana-space-2))'], opacity: [1, 0] }, time).finished;
    }
    this.files = this.files.filter((other) => other !== file);
    this.error = '';
    this.said = this.language.words.takenOut(file.name);
    this.dispatchEvent(new Event('change', { bubbles: true }));
    await this.updateComplete;
    // The button is gone, so the focus goes to the next one, or back to the start.
    const left = this.renderRoot.querySelectorAll('li ana-button');
    (left[Math.min(index, left.length - 1)] ?? this.renderRoot.querySelector('.choose')).focus();
  }

  /** Where the file comes from: the place where someone let it go, or the middle of the area.
   * @private */
  start(from) {
    const box = this.renderRoot.querySelector('.area').getBoundingClientRect();
    return from ?? { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  }

  /** The area closes around the file, and the file goes down to its row.
   * @private */
  swallow(files, from) {
    if (this.variant !== 'area' || lessMotion.matches) return;
    const { x, y } = this.start(from);
    const time = movement(this, true);
    const edge = this.renderRoot.querySelector('.edge');
    edge.animate({ inset: ['calc(-1 * var(--ana-space-1)) 0', 'var(--ana-space-1) 0', '0'], offset: [0, 0.5, 1] }, time);
    const rows = [...this.renderRoot.querySelectorAll('li')];
    for (const file of files) {
      const row = rows[this.files.indexOf(file)];
      if (!row) continue; // A page can take the files out right away, to show them in its own way.
      const small = row.querySelector('.small').getBoundingClientRect();
      const [left, top] = [x - small.left - small.width / 2, y - small.top - small.height / 2];
      row.animate({ opacity: [0, 1] }, movement(this));
      row.querySelector('.small').animate({ transform: [`translate(${left}px, ${top}px) rotate(-8deg)`, 'none'] }, { ...time, easing: movement(this).easing });
    }
  }

  /** The area gives back a file that it cannot use.
   * @private */
  spit(file, from) {
    if (this.variant !== 'area' || lessMotion.matches) return;
    const { x, y } = this.start(from);
    const area = this.renderRoot.querySelector('.area');
    const box = area.getBoundingClientRect();
    const flying = Object.assign(document.createElement('span'), { className: 'small flying' });
    flying.innerHTML = '<ana-icon icon="file"></ana-icon>';
    flying.style.left = `${x - box.left - 18}px`;
    flying.style.top = `${y - box.top - 18}px`;
    area.append(flying);
    const side = x > box.left + box.width / 2 ? 1 : -1;
    this.renderRoot.querySelector('.edge').animate({ inset: ['var(--ana-space-1) 0', 'calc(-1 * var(--ana-space-1)) 0', '0'], offset: [0, 0.4, 1] }, movement(this, true));
    flying
      .animate({ transform: ['none', `translate(${side * 48}px, -72px) rotate(${side * 24}deg)`], opacity: [1, 1, 0] }, { ...movement(this, true), easing: movement(this).easing })
      .finished.finally(() => flying.remove());
  }

  /** @private */
  pictureOf(file) {
    if (!/^image\/(png|jpeg|gif|webp|avif|svg\+xml)$/.test(file.type)) return '';
    if (!this.pictures.has(file)) this.pictures.set(file, URL.createObjectURL(file));
    return this.pictures.get(file);
  }

  render() {
    const message = this.error || this.help;
    const button = this.variant === 'button';
    const { words } = this.language;
    const action = button ? this.label : this.multiple ? words.chooseFiles : this.files.length ? words.chooseAnother : words.chooseFile;
    const choose = html`
      <ana-button class="choose" variant="secondary" size=${button ? 'sm' : 'md'} ?disabled=${this.isDisabled} description=${message || nothing} @click=${(event) => (event.stopPropagation(), this.choose())}
        >${action}</ana-button
      >
    `;
    return html`
      <input type="file" accept=${this.accept || nothing} ?multiple=${this.multiple} ?disabled=${this.isDisabled} @change=${this.handleChosen} />
      ${button
        ? html`<div>${choose}</div>`
        : html`
            <div id="label" class="label">${labelText(this)}</div>
            <div
              role="group"
              aria-labelledby="label"
              class="area ${this.near ? 'near' : ''} ${this.over ? 'over' : ''}"
              @click=${this.choose}
              @dragover=${this.handleOver}
              @drop=${this.handleDrop}
            >
              <div class="edge"></div>
              <span class="drop">${this.multiple ? words.dropFiles : words.dropFile}</span>
              ${choose}
            </div>
          `}
      ${message ? html`<p id="message" class=${this.error ? 'error' : 'help'}>${message}</p>` : nothing}
      ${!button && this.files.length
        ? html`
            <ul aria-label=${words.files}>
              ${repeat(
                this.files,
                (file) => file,
                (file) => html`
                  <li>
                    <span class="small">${this.pictureOf(file) ? html`<img src=${this.pictureOf(file)} alt="" />` : html`<ana-icon icon="file"></ana-icon>`}</span>
                    <div class="what">
                      <p class="name">${file.name}</p>
                      <p>${sizeText(file.size, words)}</p>
                    </div>
                    <ana-button variant="ghost" size="sm" icon="close" icon-only ?disabled=${this.isDisabled} @click=${() => this.takeOut(file)}>${words.takeOut(file.name)}</ana-button>
                  </li>
                `,
              )}
            </ul>
          `
        : nothing}
      <div class="hidden" role="status">${this.error || this.said}</div>
    `;
  }
}

customElements.define('ana-file-upload', AnaFileUpload);
