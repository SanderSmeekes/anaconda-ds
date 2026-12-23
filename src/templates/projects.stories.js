import { projectPage } from './project.js';
import { projectsPage } from './projects.js';

export default {
  title: 'Templates/Projects',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** The page is `surface-subtle`, so the cards stand out. Try it: create a project, and add a few photos. */
export const ProjectOverview = { name: 'All projects', render: () => projectsPage() };

/** One project: photos, people and comments. Try it: add a photo or write a comment. A new photo also shows up in What happened. */
export const ProjectDetail = { name: 'Project', render: () => projectPage() };
