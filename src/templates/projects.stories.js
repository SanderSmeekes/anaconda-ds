import { projectPage, reviewPage } from './project.js';
import { projectsPage } from './projects.js';

export default {
  title: 'Templates/Projects',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** The page is `surface-subtle`, so the cards stand out. Try it: create a project, and add a few photos. */
export const ProjectOverview = { render: () => projectsPage() };

/** One project. Try it: open the three pages, approve them, and then publish. Every step also shows up in the timeline. */
export const ProjectDetail = { render: () => projectPage() };

/** One thing to review, with the old and the new version. Try it: ask for a change, send it, and then take it back. */
export const ReviewAChange = { render: () => reviewPage() };

/** Only a text changed. What went out has a line through it, and what came in is bold. */
export const ReviewAText = { render: () => reviewPage(undefined, 'hours') };

/** There is no old version, so there is nothing to compare. */
export const ReviewSomethingNew = { render: () => reviewPage(undefined, 'shop') };
