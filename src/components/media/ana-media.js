import { LitElement, css, html, nothing } from 'lit';

/**
 * An image or a video on a page, with a caption and the name of who made it. It is always 16:9, so nothing jumps while it loads.
 *
 * @element ana-media
 * @slot - One `img` or one `video`.
 * @rule An image MUST have an `alt` that says what you see. If it adds nothing to the text, use `alt=""`. The caption does not replace it.
 * @rule A video MUST have `controls` and MUST NOT play by itself. A video with speech MUST have subtitles, with a `track`.
 * @rule It MUST NOT be in an `ana-card`. A card has its own slot `media`.
 * @keyboard none - An image is not a control, so the keyboard skips it. A video has the controls and the keys of the browser.
 */
export class AnaMedia extends LitElement {
  static properties = {
    caption: {},
    credit: {},
  };

  static styles = css`
    :host {
      display: block;
    }
    figure {
      display: grid;
      gap: var(--ana-space-2);
      margin: 0;
    }
    .frame {
      overflow: hidden;
      aspect-ratio: 16 / 9;
      border-radius: var(--ana-radius-lg);
    }
    ::slotted(img),
    ::slotted(video) {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    figcaption {
      color: var(--ana-color-text-default);
      font: var(--ana-font-weight-regular) var(--ana-font-size-sm) / var(--ana-font-line-height-sm)
        var(--ana-font-family-body);
      text-wrap: pretty;
    }
    .credit {
      color: var(--ana-color-text-muted);
    }
  `;

  constructor() {
    super();
    /** What the image or the video adds to the story, in one or two sentences. */
    this.caption = '';
    /** Who made it, like "Photo: Sam Bakker". */
    this.credit = '';
  }

  render() {
    const { caption, credit } = this;
    return html`
      <figure>
        <div class="frame"><slot></slot></div>
        ${caption || credit
          ? html`<figcaption>${caption} ${credit ? html`<span class="credit">${credit}</span>` : nothing}</figcaption>`
          : nothing}
      </figure>
    `;
  }
}

customElements.define('ana-media', AnaMedia);
