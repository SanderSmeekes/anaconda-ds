import { aboutPage, projectPage, workPage } from './portfolio.js';

export default {
  title: 'Templates/Portfolio',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** Start here. All links work, so you can walk through the whole site. Try it: make the screen small, and open the menu. */
export const Work = { name: 'All work', render: () => workPage() };

/** The sidebar shows which project you see, so you can go to another one right away. */
export const Project = { name: 'One project', render: () => projectPage() };

/** Try it: press the moon below the links. */
export const About = { render: () => aboutPage() };
