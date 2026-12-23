import { resultsPage } from './commonroom.js';
import { articlePage, storiesPage } from './stories.js';

export default {
  title: 'Templates/Content',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** One story stands out, short news is next to it in a timeline, and the rest is below. Turn on one or more topics to see fewer. */
export const ArticleOverview = { name: 'All stories', render: () => storiesPage() };

/** A page to read. The text has lines of about 70 letters, and the images are wider than the text. */
export const Article = { name: 'Story', render: () => articlePage() };

/** Opens when someone types in the header and presses Enter. That works on every page of Commonroom. */
export const SearchResults = { name: 'Search results', render: () => resultsPage('de') };
