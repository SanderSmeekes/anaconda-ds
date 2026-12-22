import { html } from 'lit';
import '../../index.js';
import museum from '../../blocks/images/museum.svg';
import ticket from './ticket.mp4';
import start from './ticket.jpg';

export default {
  title: 'Components/Media',
  component: 'ana-media',
  tags: ['draft'],
  args: { caption: 'The new page shows the museum first, and the ticket second.', credit: 'Drawing: Robin de Vries' },
  render: ({ caption, credit }) => html`
    <ana-media caption=${caption} credit=${credit} style="max-width: 640px">
      <img src=${museum} alt="A drawing of a museum with four pillars, and a pink sun behind it." />
    </ana-media>
  `,
};

export const Image = {};

/** This video has no sound, so it needs no subtitles. */
export const Video = {
  args: { caption: 'From the front page to a ticket, in two steps.', credit: 'Video without sound: Sam Bakker' },
  render: ({ caption, credit }) => html`
    <ana-media caption=${caption} credit=${credit} style="max-width: 640px">
      <video src=${ticket} poster=${start} controls playsinline preload="none" aria-label="A ticket goes into the museum, while the sun moves over it."></video>
    </ana-media>
  `,
};

/** Without a caption, only the image is left. */
export const WithoutCaption = { args: { caption: '', credit: '' } };
