import { html } from 'lit';
import '../../index.js';
import boat from '../../blocks/images/boat.svg';
import letters from '../../blocks/images/letters.svg';
import mail from '../../blocks/images/mail.svg';
import museum from '../../blocks/images/museum.svg';
import plant from '../../blocks/images/plant.svg';

const drawings = [
  [boat, 'Monday. The wind was good, and nobody had internet.'],
  [mail, 'Tuesday. A letter came, by another boat.'],
  [plant, 'Wednesday. Someone brought a plant.'],
  [letters, 'Thursday. We talked about one font for four hours.'],
  [museum, 'Friday. Back on land, in time for the museum.'],
];

export default {
  title: 'Components/Content/Carousel',
  id: 'components-carousel',
  component: 'ana-carousel',
  tags: ['draft'],
  args: { label: 'The week in five drawings' },
  render: ({ label }) => html`
    <ana-carousel label=${label} style="max-width: 560px">
      ${drawings.map(([image, caption]) => html`<ana-media caption=${caption}><img src=${image} alt="" /></ana-media>`)}
    </ana-carousel>
  `,
};

/** Swipe slowly, and look at the dots: the blue one stretches to the next, and then pulls its tail along. */
export const Default = {};

/** With a width on the slides, more of them fit. There are only dots for the places where it can stop. */
export const Cards = {
  args: { label: 'More stories' },
  render: ({ label }) => html`
    <ana-carousel label=${label} style="max-width: 760px">
      ${drawings.map(
        ([image, caption]) => html`
          <ana-card style="width: 280px">
            <img slot="media" src=${image} alt="" />
            <h2 slot="heading">${caption.split('.')[0]}</h2>
            <p>${caption.split('. ')[1]}</p>
          </ana-card>
        `,
      )}
    </ana-carousel>
  `,
};
