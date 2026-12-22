import { projectsPage } from './projects.js';

export default {
  title: 'Templates/Projects',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** The page is `surface-subtle`, so the cards stand out. */
export const Projects = { render: projectsPage };
