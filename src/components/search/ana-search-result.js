import { LitElement, css, nothing } from 'lit';

/**
 * One result in `ana-search`. The search draws it.
 *
 * @element ana-search-result
 * @rule The `label` MUST be the title of what it opens, and nothing else.
 * @rule Results of the same `group` MUST come after each other.
 * @keyboard none - You go to a result with the arrow keys in the field. Those keys are on `ana-search`.
 */
export class AnaSearchResult extends LitElement {
  static properties = {
    label: {},
    help: {},
    href: {},
    group: {},
    src: {},
  };

  static styles = css`
    :host {
      display: none;
    }
  `;

  constructor() {
    super();
    /** The title. The letters that someone typed get bold. */
    this.label = '';
    /** One short line below the title. */
    this.help = '';
    /** Where it goes. */
    this.href = '';
    /** The kind of result, like "Stories". You see it once, above the first result of that kind. */
    this.group = '';
    /** Address of a small image. Use it for all results of a group, or for none. */
    this.src = '';
  }

  updated() {
    this.closest('ana-search')?.requestUpdate();
  }

  render() {
    return nothing;
  }
}

customElements.define('ana-search-result', AnaSearchResult);
