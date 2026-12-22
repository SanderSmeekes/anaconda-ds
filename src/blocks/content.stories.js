import { html } from 'lit';
import '../index.js';
import { blocks } from '../../.storybook/blocks.js';
import museum from './images/museum.svg';
import palette from './images/palette.svg';
import plant from './images/plant.svg';

export default {
  title: 'Blocks/Content',
  tags: ['draft'],
  parameters: blocks('For reading and following.'),
};

/**
 * For one article, story or news item. The whole card is one link, so there is no button. It has no frame, because people look through these.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=47-1681" target="_blank" rel="noreferrer">Open Article in Figma</a>
 */
export const Article = {
  render: () => html`
    <ana-card variant="plain" style="max-width: 400px">
      <img slot="media" src=${museum} alt="" />
      <h2 slot="heading"><a class="ana-link ana-link-card" href="#museum">A museum ticket in two steps</a></h2>
      <p>We took three steps out of the form, and more people finished it.</p>
      <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">14 December 2026, 4 minutes</p>
    </ana-card>
  `,
};

/**
 * For a few articles together, with the newest first.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=47-1705" target="_blank" rel="noreferrer">Open Articles in Figma</a>
 */
export const Articles = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: var(--ana-space-8) var(--ana-space-6)">
      <ana-card variant="plain">
        <img slot="media" src=${museum} alt="" />
        <h2 slot="heading"><a class="ana-link ana-link-card" href="#museum">A museum ticket in two steps</a></h2>
        <p>We took three steps out of the form, and more people finished it.</p>
        <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">14 December 2026, 4 minutes</p>
      </ana-card>
      <ana-card variant="plain">
        <img slot="media" src=${palette} alt="" />
        <h2 slot="heading"><a class="ana-link ana-link-card" href="#palette">What we learned from using fewer colours</a></h2>
        <p>Choosing got faster, and pages started to look like one family.</p>
        <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">2 December 2026, 6 minutes</p>
      </ana-card>
      <ana-card variant="plain">
        <img slot="media" src=${plant} alt="" />
        <h2 slot="heading"><a class="ana-link ana-link-card" href="#grow">Let your design system grow slowly</a></h2>
        <p>Start with what you use every week. The rest can wait.</p>
        <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">20 November 2026, 3 minutes</p>
      </ana-card>
    </div>
  `,
};

/**
 * For one short form. The button is inside the form, so Enter works too.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=10-95" target="_blank" rel="noreferrer">Open Newsletter in Figma</a>
 */
export const Newsletter = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <h2 slot="heading">Get the weekly summary</h2>
      <form style="display: grid; gap: var(--ana-space-4)" onsubmit="event.preventDefault()">
        <ana-text-field label="Email" name="email" type="email" autocomplete="email" help="One email on Monday."></ana-text-field>
        <ana-button-group label="Weekly summary">
          <ana-button type="submit">Sign up</ana-button>
        </ana-button-group>
      </form>
    </ana-card>
  `,
};
