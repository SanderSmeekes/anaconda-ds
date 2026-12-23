import { peoplePage } from './people.js';

export default {
  title: 'Templates/People',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** A table with a menu in every row. Try it: change a role, take someone out or invite someone, and undo it in the message at the bottom. */
export const PeopleAndRoles = { name: 'People and roles', render: () => peoplePage() };
