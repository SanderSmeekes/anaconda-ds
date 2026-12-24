import { startPrototype } from './prototype.js';

export default {
  title: 'Experiments/Prototypes/Commonroom',
  // The address stays the same, so old links still work.
  id: 'prototype-commonroom',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** All templates as one site. Log in with any email address and any password. */
export const Prototype = { name: 'Open the prototype', render: startPrototype };
