import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Content/Embed',
  id: 'components-embed',
  component: 'ana-embed',
  tags: ['draft'],
  args: {
    label: 'Map of the harbour in Amsterdam',
    site: 'OpenStreetMap',
    action: 'Show the map',
    src: 'https://www.openstreetmap.org/export/embed.html?bbox=4.88%2C52.37%2C4.93%2C52.39&layer=mapnik',
    open: false,
  },
  render: ({ label, site, action, src, open }) => html`<ana-embed label=${label} site=${site} action=${action} src=${src} ?open=${open} style="max-width: 640px"></ana-embed>`,
};

/** Nothing comes from the other site until you press the button. */
export const Default = {};
