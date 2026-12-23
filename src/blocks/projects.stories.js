import { html } from 'lit';
import '../index.js';
import { blocks } from '../../.storybook/blocks.js';
import { photoOf } from './images/people.js';
import museum from './images/museum.svg';

export default {
  title: 'Blocks/Projects',
  tags: ['draft'],
  parameters: blocks('For the things people work on.'),
};

/**
 * One project in an overview. You see what it is, how it is going and when it is done, without opening it. You can press the whole card.
 *
 * <a href="https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS?node-id=88-663" target="_blank" rel="noreferrer">Open Project in Figma</a>
 */
export const Project = {
  render: () => html`
    <ana-card style="max-width: 400px">
      <img slot="media" src=${museum} alt="" />
      <h2 slot="heading"><a class="ana-link ana-link-card" href="#website">Museum website</a></h2>
      <ana-badge slot="end" tone="info">In progress</ana-badge>
      <p>Goes online on 12 January</p>
      <div style="display: flex; align-items: center; gap: var(--ana-space-2)">
        <ana-avatar size="sm" label="Noor Visser" src=${photoOf('Noor Visser')}></ana-avatar>
        <ana-avatar size="sm" label="Mia Chen" src=${photoOf('Mia Chen')}></ana-avatar>
        <span class="ana-text-sm-regular" style="margin-inline-start: var(--ana-space-1); color: var(--ana-color-text-muted)">Changed today, 10:42</span>
      </div>
    </ana-card>
  `,
};
