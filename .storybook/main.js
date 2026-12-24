// Blocks and templates share these, in the order in which someone meets them. docs/how-it-works.md says what is in each one.
const folders = ['Log in', 'Content', 'Shop', 'Projects', 'People', 'Account', 'Money', 'Parcels', 'Appointments', 'Repairs', 'Portfolio', 'Feedback'];

export default {
  framework: '@storybook/web-components-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.js'],
  staticDirs: ['../public'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  storySorts: [
    {
      order: [
        'About',
        ['Start here', 'How it works', 'Which component', 'Making a page', 'Component API', 'Decisions', 'Changelog'],
        'Foundations',
        ['Themes', 'Tokens', 'Token examples', 'Type scale'],
        'Components',
        [
          'All components',
          'Actions',
          ['Button', 'Button group', 'Link', 'Menu'],
          'Forms',
          ['Checkbox', 'Checkbox group', 'File upload', 'Quantity', 'Radio group', 'Select', 'Slider', 'Switch', 'Text area', 'Text field'],
          'Navigation',
          ['App header', 'Breadcrumb', 'Search', 'Sidebar', 'Stepper', 'Tabs'],
          'Data',
          ['Facts', 'Filter', 'List', 'Meter', 'Table', 'Timeline'],
          'Content',
          ['Accordion', 'Avatar', 'Badge', 'Bento', 'Card', 'Carousel', 'Chip', 'Embed', 'Icon', 'Media', 'Prose'],
          'Feedback',
          ['Banner', 'Skeleton', 'Spinner', 'Toast'],
          'Overlays',
          ['Drawer', 'Modal', 'Toggletip', 'Tooltip'],
        ],
        'Patterns',
        ['Overview', 'A task in steps', 'Change a choice', 'Choose a few things', 'After you save'],
        'Blocks',
        folders,
        'Templates',
        folders,
        'Experiments',
        ['Prototypes', ['Commonroom', 'Tasks for a test', 'Doormat: the case'], 'Assistant', ['The proposal', 'Examples'], 'Hiss or Kiss', 'Bento'],
      ],
    },
  ],
  core: { disableTelemetry: true },
};
