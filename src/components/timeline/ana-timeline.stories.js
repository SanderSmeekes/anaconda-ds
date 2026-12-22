import { html } from 'lit';
import '../../index.js';

const stay = (event) => event.preventDefault();

export default {
  title: 'Components/Content/Timeline',
  id: 'components-timeline',
  component: 'ana-timeline',
  subcomponents: { 'ana-timeline-item': 'ana-timeline-item' },
  tags: ['draft'],
  args: { label: 'Short news' },
  render: ({ label }) => html`
    <ana-timeline label=${label} style="max-width: 360px" @click=${stay}>
      <ana-timeline-item time="10:42" heading="The spring newsletter goes out on 3 March" href="#spring"></ana-timeline-item>
      <ana-timeline-item time="09:15" heading="The photo library now has 412 photos" href="#photos"></ana-timeline-item>
      <ana-timeline-item time="Yesterday" heading="Two new people in the design team" href="#team"></ana-timeline-item>
    </ana-timeline>
  `,
};

/** Every item is a link. The dot gets a colour when you point at it. */
export const Default = {};

/** With text, and without links. The oldest is first, because it is a history. */
export const History = {
  args: { label: 'History of the museum website' },
  render: ({ label }) => html`
    <ana-timeline label=${label} style="max-width: 440px">
      <ana-timeline-item time="12 October" heading="Noor started the project">
        <p>With 38 pages from the old website.</p>
      </ana-timeline-item>
      <ana-timeline-item time="3 November" heading="The first design was ready">
        <p>Four people from the museum tried it, and two of them could not find the opening hours.</p>
      </ana-timeline-item>
      <ana-timeline-item time="14 December" heading="Buying a ticket takes two steps">
        <p>It was five steps before.</p>
      </ana-timeline-item>
    </ana-timeline>
  `,
};
