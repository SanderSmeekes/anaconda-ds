import { projectPage } from './project.js';
import { projectsPage } from './projects.js';

export default {
  title: 'Templates/Projects',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** The page is `surface-subtle`, so the cards stand out. */
export const Projects = { render: projectsPage };

/** One project. Try it: approve all three pages, and then publish. Every step also shows up in the timeline. */
export const Project = { render: () => projectPage() };
