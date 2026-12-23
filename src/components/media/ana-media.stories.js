import { html } from 'lit';
import '../../index.js';
// A grey picture, so you look at the component and not at the drawing.
import image from '../../blocks/images/placeholder.svg';
import ticket from './ticket.mp4';
import start from './ticket.jpg';

export default {
  title: 'Components/Content/Media',
  id: 'components-media',
  component: 'ana-media',
  tags: ['draft'],
  args: { caption: 'What you see in the image, or why it matters.', credit: 'Photo: Robin de Vries' },
  render: ({ caption, credit }) => html`
    <ana-media caption=${caption} credit=${credit} style="max-width: 640px">
      <img src=${image} alt="A grey placeholder with the icon of a picture." />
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
export const WithoutCaption = { name: 'Without a caption', args: { caption: '', credit: '' } };
