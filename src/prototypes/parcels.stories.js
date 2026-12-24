import { parcelPage, parcelsPage } from './parcels.js';

export default {
  title: 'Prototypes/Doormat',
  // The address stays the same, so old links still work.
  id: 'templates-parcels',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** Start here. It is one app, so you can walk to every other page. Try it: show the code and press "I have it", or ask Sam. */
export const Overview = { name: 'All parcels', render: () => parcelsPage() };

/** Try it: get 3 more days, or let someone else pick it up and change your mind. */
export const Ready = { name: 'Ready to pick up', render: () => parcelPage('shoes')() };

/** Try it: you are not at home tomorrow, so bring it somewhere else. */
export const Coming = { name: 'On its way', render: () => parcelPage('records')() };

/** Nobody picked it up in time. Try it: choose what happens now. */
export const Missed = { name: 'Too late', render: () => parcelPage('jacket')() };
