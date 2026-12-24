import { solidGlass, topLight, well } from '../gloss-styles.js';
import { LitElement, css, html, nothing } from 'lit';
import { FormControl } from '../form-control.js';
import { focusRing } from '../focus-styles.js';
import '../icon/ana-icon.js';
import './ana-search-result.js';
import { Language } from '../words.js';

const GAP = 8;
// The least width of the results, if it fits.
const RESULTS = 320;
// Without capitals and accents, so "cafe" also finds "Café". One letter stays one letter, so the places are the same.
const plain = (text) => [...text].map((letter) => letter.normalize('NFD')[0].toLowerCase()).join('');

/**
 * Finds something while you type. It is for the header or the top of a page, so it does not look like a field in a form.
 * The page gives the results: listen to `input`, read `value`, and put an `ana-search-result` in it for each one.
 * Without room for a bar, like in a header, it is only an icon. Press it, and the bar opens over what is next to it, so nothing moves.
 *
 * @element ana-search
 * @slot - The results. Each one is an `ana-search-result`. Results that are there before someone types show as soon as they step in.
 * @fires input - On every letter, and when someone clears it. Read `value`.
 * @rule It MUST NOT be a field in a form with other fields. Use `ana-text-field` for that.
 * @rule The `label` MUST say what someone can find, like "Search stories".
 * @rule It SHOULD show at most seven results. More is for a page with all results, that opens with Enter.
 * @instead ana-text-field - The answer gets saved or sent.
 * @keyboard Tab - Moves to the field, or to the icon if there is no room. With text in it, the next Tab goes to the button that clears it.
 * @keyboard Arrow down or Arrow up - Goes through the results. The focus stays in the field, so you can go on typing.
 * @keyboard Enter - Opens the result you are on. Without one, it sends the form around it, for a page with all results.
 * @keyboard Escape - Closes the results. The next time it clears the field, and then it closes the bar on a phone.
 */
export class AnaSearch extends FormControl {
  /** @ignore */
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    value: {},
    name: { reflect: true },
    loading: { type: Boolean, reflect: true },
    /** @ignore */
    small: { state: true },
    /** @ignore */
    opened: { state: true },
    /** @ignore */
    showing: { state: true },
    /** @ignore */
    active: { state: true },
  };

  static styles = css`
    :host {
      --side: 1;
      --height: var(--ana-size-control-md);
      position: relative;
      display: block;
      height: var(--height);
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-md) / var(--ana-font-line-height-md)
        var(--ana-font-family-body);
      text-align: start;
    }
    :host(:dir(rtl)) {
      --side: -1;
    }
    button {
      display: grid;
      flex: none;
      place-items: center;
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--ana-color-text-muted);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible {
      outline: var(--ana-border-width-focus) solid var(--ana-color-border-focus);
    }

    :host(:disabled) :is(button, input, .glass) {
      color: var(--ana-color-action-disabled-text);
      cursor: not-allowed;
    }

    /* Only an icon */
    .opener {
      width: var(--height);
      height: var(--height);
      border-radius: var(--ana-radius-full);
      color: var(--ana-color-text-default);
    }
    .opener:hover {
      background: var(--ana-color-action-secondary-default);
    }
    .opener:focus-visible {
      outline-offset: 2px;
    }

    /* The bar */
    .bar {
      display: flex;
      align-items: center;
      box-sizing: border-box;
      width: 100%;
      height: var(--height);
      border-radius: var(--ana-radius-full);
      /* The same look as a field in a form, only round. */
      border: var(--ana-border-width-default) solid var(--ana-color-border-strong);
      --fill: var(--ana-color-surface-default);
      ${well}
    }
    .bar:has(input:focus-visible) {
      ${focusRing}
    }
    :host([data-small]) .bar {
      position: absolute;
      inset-block-start: 0;
      inset-inline-end: 0;
      z-index: 1;
      width: var(--room);
      background: var(--fill);
      /* The text comes in from the side. Without this, it makes the page wider for a moment. */
      overflow: clip;
      /* Behind the bar is the name of the site. */
      box-shadow: 0 0 0 var(--ana-space-2) var(--ana-color-surface-raised);
    }
    /* Closed, it is a circle in the place of the icon. Then it grows out of it. */
    :host([data-small]) .bar[inert] {
      visibility: hidden;
      width: var(--height);
      border-color: transparent;
    }
    /* Not visibility: it has to get the focus at once when the bar closes. */
    .opener[inert] {
      opacity: 0;
    }
    :host([data-small]) .glass {
      margin-inline-start: calc(-1 * var(--ana-border-width-default));
      color: var(--ana-color-text-default);
    }
    :host([data-small]) .clear {
      flex: none;
    }
    .glass {
      display: grid;
      flex: none;
      place-items: center;
      width: var(--height);
      height: 100%;
      margin-inline-end: calc(-1 * var(--ana-space-1));
      color: var(--ana-color-text-muted);
    }
    input {
      flex: 1;
      min-width: 0;
      height: 100%;
      /* The text stops before the round end of the bar. */
      padding: 0;
      padding-inline-end: var(--ana-space-3);
      border: 0;
      outline: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      appearance: none;
    }
    input::placeholder {
      color: var(--ana-color-text-muted);
      opacity: 1;
    }
    .bar:hover .glass,
    .bar:hover input::placeholder {
      color: var(--ana-color-text-default);
    }
    /* It has its own button for this, that looks the same in every browser. */
    input::-webkit-search-cancel-button {
      display: none;
    }
    .clear {
      width: var(--ana-size-control-sm);
      height: var(--ana-size-control-sm);
      margin-inline: var(--ana-space-1);
      border-radius: var(--ana-radius-full);
    }
    .clear:hover {
      background: var(--ana-color-action-secondary-hover);
      color: var(--ana-color-text-default);
    }

    /* The results */
    .panel {
      position: fixed;
      inset: auto;
      overflow: hidden auto;
      box-sizing: border-box;
      max-height: min(480px, 70vh);
      margin: 0;
      padding: 0;
      border: var(--ana-border-width-default) solid var(--ana-color-border-default);
      border-radius: var(--ana-radius-lg);
      ${solidGlass}
      color: inherit;
      box-shadow:
        ${topLight},
        var(--ana-shadow-floating);
      overscroll-behavior: contain;
    }
    .inner {
      position: relative;
      padding: var(--ana-space-2);
    }
    .group {
      padding: var(--ana-space-2) var(--ana-space-2) var(--ana-space-1);
      color: var(--ana-color-text-muted);
      font: var(--ana-font-weight-semibold) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
    }
    [role='group'] + [role='group'] {
      margin-block-start: var(--ana-space-2);
    }
    a {
      position: relative;
      display: flex;
      align-items: center;
      gap: var(--ana-space-3);
      padding: var(--ana-space-2);
      color: inherit;
      text-decoration: none;
      -webkit-tap-highlight-color: transparent;
    }
    /* One shape for all results. It slides to the one you are on. */
    .highlight {
      position: absolute;
      inset: 0 var(--ana-space-2) auto;
      border-radius: max(var(--ana-radius-sm), calc(var(--ana-radius-lg) - var(--ana-space-2)));
      background: var(--ana-color-action-secondary-default);
    }
    img {
      flex: none;
      width: calc(var(--ana-size-control-md) * 16 / 9);
      height: var(--ana-size-control-md);
      border-radius: var(--ana-radius-sm);
      object-fit: cover;
    }
    p {
      overflow: hidden;
      margin: 0;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .text {
      min-width: 0;
    }
    .help {
      color: var(--ana-color-text-muted);
      font-size: var(--ana-font-size-sm);
      line-height: var(--ana-font-line-height-sm);
    }
    mark {
      background: none;
      color: inherit;
      font-weight: var(--ana-font-weight-semibold);
    }
    .nothing {
      padding: var(--ana-space-3) var(--ana-space-2);
    }
    .nothing p {
      white-space: normal;
      overflow-wrap: anywhere;
    }
    .hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    @media (prefers-reduced-motion: no-preference) {
      .opener,
      .clear {
        transition: transform var(--ana-motion-duration-press) var(--ana-motion-easing-out);
      }
      :is(.opener, .clear):active {
        transform: scale(var(--ana-motion-scale-press));
      }
      .clear {
        @starting-style {
          transform: scale(var(--ana-motion-scale-enter));
        }
      }
      /* The bar grows out of the icon, to the start of the line. The icon goes along, because it is at the start of the bar. */
      :host([data-small]) .bar {
        /* Not visibility: it has to be there at once, or it cannot get the focus. */
        transition-property: width, border-color;
        transition-duration: var(--ana-motion-duration-spring);
        transition-timing-function: var(--ana-motion-easing-out);
      }
      :host([data-small]) .bar[inert] {
        transition-property: width, border-color, visibility;
        transition-duration: var(--ana-motion-duration-move);
      }
      /* The icon comes back when the bar is gone, so you never see two. */
      .opener:not([inert]) {
        transition:
          transform var(--ana-motion-duration-press) var(--ana-motion-easing-out),
          opacity var(--ana-motion-duration-move) step-end;
      }
      /* The cross only shows when there is room for it. */
      :host([data-small]) .clear {
        transition:
          transform var(--ana-motion-duration-press) var(--ana-motion-easing-out),
          opacity var(--ana-motion-duration-move) var(--ana-motion-easing-out);
      }
      :host([data-small]) .bar[inert] .clear {
        opacity: 0;
        transition-duration: var(--ana-motion-duration-exit);
      }
      /* The results drop out of the bar. */
      .panel {
        opacity: 0;
        transform: translateY(calc(-1 * var(--ana-space-2)));
        transition-property: opacity, transform, display, overlay;
        transition-duration: var(--ana-motion-duration-exit);
        transition-timing-function: var(--ana-motion-easing-out);
        transition-behavior: allow-discrete;
      }
      .panel:popover-open {
        opacity: 1;
        transform: none;
        transition-property: opacity, transform, height, display, overlay;
        transition-duration: var(--ana-motion-duration-move);
        @starting-style {
          opacity: 0;
          transform: translateY(calc(-1 * var(--ana-space-2)));
        }
      }
      .glass {
        transition: color var(--ana-motion-duration-move) var(--ana-motion-easing-out);
      }
      input::placeholder {
        transition: color var(--ana-motion-duration-move) var(--ana-motion-easing-out);
      }
      .highlight[data-on] {
        transition-property: transform, height;
        transition-duration: var(--ana-motion-duration-move);
        transition-timing-function: var(--ana-motion-easing-out);
      }
    }
    @media (forced-colors: active) {
      mark {
        background: Canvas;
        color: LinkText;
      }
      .highlight {
        box-sizing: border-box;
        border: var(--ana-border-width-focus) solid Highlight;
      }
    }
  `;

  constructor() {
    super();
    /** @ignore */
    this.language = new Language(this);
    /** @ignore */
    this.internals = this.attachInternals();
    /** What someone can find, like "Search stories". You see it as long as the bar is empty. */
    this.label = '';
    /** What someone typed. */
    this.value = '';
    /** Key used when the form is sent, like `q`. */
    this.name = '';
    /** The results are on their way. Without it, the search says too early that there is nothing. */
    this.loading = false;
    /** @ignore */
    this.small = false;
    /** @ignore */
    this.opened = false;
    /** @ignore */
    this.showing = false;
    /** @ignore */
    this.active = -1;
    this.addEventListener('focusout', ({ relatedTarget }) => {
      if (relatedTarget !== this && !this.contains(relatedTarget)) this.leave();
    });
  }

  connectedCallback() {
    super.connectedCallback();
    this.sizes = new ResizeObserver(() => {
      // There is only room for the icon.
      this.small = this.offsetWidth > 0 && this.offsetWidth < 100;
      this.place();
    });
    this.sizes.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.sizes.disconnect();
    this.moves?.abort();
    this.showing = false;
  }

  /** @private */
  get results() {
    return [...this.children].filter(({ localName }) => localName === 'ana-search-result');
  }
  /** @private */
  get input() {
    return this.renderRoot.querySelector('input');
  }
  /** @private */
  get panel() {
    return this.renderRoot.querySelector('.panel');
  }
  /** @private */
  get visible() {
    return this.showing && (this.results.length > 0 || this.value.trim() !== '');
  }

  willUpdate(changed) {
    this.toggleAttribute('data-small', this.small);
    if (changed.has('value') || this.active >= this.results.length) this.active = -1;
  }

  updated(changed) {
    if (changed.has('value')) this.internals.setFormValue(this.value);
    const { panel, visible } = this;
    if (visible !== panel.matches(':popover-open')) {
      this.moves?.abort();
      if (visible) {
        panel.style.height = '';
        panel.showPopover();
        this.moves = new AbortController();
        const options = { signal: this.moves.signal, capture: true, passive: true };
        document.addEventListener('scroll', () => this.place(), options);
        window.addEventListener('resize', () => this.place(), options);
        // The bar in a header gets wider. The results go with it.
        const size = new ResizeObserver(() => this.place());
        size.observe(this.renderRoot.querySelector('.bar'));
        this.moves.signal.addEventListener('abort', () => size.disconnect());
      } else panel.hidePopover();
    }
    if (!visible) return;
    this.place();
    // A real number, so the panel can glide to its new height. The 2 is the line around it.
    panel.style.height = `${this.renderRoot.querySelector('.inner').offsetHeight + 2}px`;

    const highlight = this.renderRoot.querySelector('.highlight');
    const option = this.renderRoot.querySelector('[aria-selected="true"]');
    highlight.hidden = !option;
    if (option) {
      highlight.style.height = `${option.offsetHeight}px`;
      highlight.style.transform = `translateY(${option.offsetTop}px)`;
      if (this.byKey) option.scrollIntoView({ block: 'nearest' });
      // The first time it is just there. After that, it slides.
      highlight.offsetWidth;
      highlight.toggleAttribute('data-on', true);
    } else highlight.removeAttribute('data-on');
  }

  /** @private */
  place() {
    const { panel } = this;
    if (this.small) {
      // All the room there is, or less if the place it is in says so with `--open`.
      const most = parseFloat(getComputedStyle(this).getPropertyValue('--open')) || Infinity;
      this.style.setProperty('--room', `${Math.min(this.getBoundingClientRect().right - 2 * GAP, most)}px`);
    }
    if (!panel?.matches(':popover-open')) return;
    const bar = this.renderRoot.querySelector('.bar').getBoundingClientRect();
    // On the same line as the end of the bar, a bit below it.
    // The results need more room than a short bar, and then they start further to the left.
    const width = Math.max(bar.width, Math.min(RESULTS, bar.right - 2 * GAP));
    panel.style.width = `${width}px`;
    panel.style.left = `${bar.right - width}px`;
    panel.style.top = `${bar.bottom + GAP}px`;
  }

  /** @private */
  open() {
    this.place();
    this.opened = true;
    // At once, because a phone only shows its keyboard right after the press.
    this.performUpdate();
    this.input.focus({ preventScroll: true });
  }

  /** @private */
  leave() {
    this.showing = false;
    this.opened = false;
  }

  /** @private */
  type(value) {
    this.value = value;
    this.showing = true;
  }

  /** @private */
  clear() {
    // On a phone, an empty bar closes.
    if (!this.value && this.small) return this.fold();
    this.type('');
    this.input.focus();
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  }

  /** @private */
  fold() {
    this.leave();
    this.performUpdate();
    this.renderRoot.querySelector('.opener')?.focus();
  }

  /** @private */
  handleKey(event) {
    if (event.isComposing) return;
    const { key } = event;
    const { length } = this.results;
    if ((key === 'ArrowDown' || key === 'ArrowUp') && length) {
      event.preventDefault();
      this.byKey = true;
      const step = key === 'ArrowDown' ? 1 : -1;
      if (!this.visible) this.showing = true;
      this.active = this.active < 0 && step < 0 ? length - 1 : (this.active + step + length) % length;
    } else if (key === 'Enter') {
      const option = this.visible && this.renderRoot.querySelector('[aria-selected="true"]');
      if (option) {
        event.preventDefault();
        option.click();
      } else if (this.internals.form) {
        this.showing = false;
        this.internals.form.requestSubmit();
      }
    } else if (key === 'Escape') {
      event.preventDefault();
      if (this.visible) this.showing = false;
      else if (this.value) {
        this.clear();
        this.showing = false;
      } else if (this.small) this.fold();
    }
  }

  /** The letters that someone typed, in bold.
   * @private */
  match(label) {
    const typed = this.value.trim();
    const start = typed ? plain(label).indexOf(plain(typed)) : -1;
    if (start < 0) return label;
    const letters = [...label];
    const end = start + [...typed].length;
    return html`${letters.slice(0, start).join('')}<mark>${letters.slice(start, end).join('')}</mark>${letters.slice(end).join('')}`;
  }

  render() {
    const { results, value, small, opened, visible, active } = this;
    const groups = [];
    results.forEach((result, index) => {
      if (!groups.length || groups.at(-1).name !== result.group) groups.push({ name: result.group, items: [] });
      groups.at(-1).items.push([result, index]);
    });
    const typed = value.trim();
    const { words } = this.language;
    const said = !visible ? '' : this.loading ? words.searching : words.results(results.length);
    return html`
      ${small
        ? html`<button class="opener" type="button" aria-label=${this.label} aria-expanded=${opened} ?inert=${opened} ?disabled=${this.isDisabled} @click=${this.open}>
            <ana-icon icon="search"></ana-icon>
          </button>`
        : nothing}
      <div class="bar" ?inert=${small && !opened}>
        <span class="glass"><ana-icon icon="search" size=${small ? 'md' : 'sm'}></ana-icon></span>
        <input
          type="search"
          role="combobox"
          aria-label=${this.label}
          aria-expanded=${visible}
          aria-controls="results"
          aria-autocomplete="list"
          aria-activedescendant=${visible && active >= 0 ? `result-${active}` : nothing}
          autocomplete="off"
          autocapitalize="none"
          spellcheck="false"
          enterkeyhint="search"
          placeholder=${this.label}
          .value=${value}
          ?disabled=${this.isDisabled}
          @focus=${() => (this.showing = true)}
          @click=${() => (this.showing = true)}
          @input=${({ target }) => this.type(target.value)}
          @keydown=${this.handleKey}
        />
        ${value || small
          ? html`<button class="clear" type="button" aria-label=${value ? words.clear : words.close} ?disabled=${this.isDisabled} @click=${this.clear}>
              <ana-icon icon="close" size="sm"></ana-icon>
            </button>`
          : nothing}
      </div>
      <div class="panel" popover="manual" @mousedown=${(event) => event.preventDefault()}>
        <div class="inner">
          <div class="highlight" hidden></div>
          <div id="results" role="listbox" aria-label=${this.label}>
            ${groups.map(
              ({ name, items }, place) => html`
                <div role="group" aria-labelledby=${name ? `group-${place}` : nothing}>
                  ${name ? html`<div class="group" id="group-${place}" role="presentation">${name}</div>` : nothing}
                  ${items.map(
                    ([result, index]) => html`
                      <a
                        id="result-${index}"
                        role="option"
                        tabindex="-1"
                        href=${result.href || nothing}
                        aria-selected=${index === active}
                        @pointermove=${() => {
                          this.byKey = false;
                          this.active = index;
                        }}
                        @click=${() => this.leave()}
                      >
                        ${result.src ? html`<img src=${result.src} alt="" />` : nothing}
                        <div class="text">
                          <p>${this.match(result.label)}</p>
                          ${result.help ? html`<p class="help">${result.help}</p>` : nothing}
                        </div>
                      </a>
                    `,
                  )}
                </div>
              `,
            )}
          </div>
          ${results.length || !typed
            ? nothing
            : html`<div class="nothing">
                ${this.loading
                  ? html`<p class="help">${words.searching}…</p>`
                  : html`<p>${words.nothingFound(typed)}</p>
                      <p class="help">${words.tryAnother}</p>`}
              </div>`}
        </div>
      </div>
      <div class="hidden" role="status">${said}</div>
      <slot @slotchange=${() => this.requestUpdate()}></slot>
    `;
  }
}

customElements.define('ana-search', AnaSearch);
