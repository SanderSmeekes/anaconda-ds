export default {
  framework: '@storybook/web-components-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.js'],
  staticDirs: ['../public'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  storySorts: [
    {
      order: [
        'About',
        ['Start here', 'Overview', 'How it works', 'Component API', 'Decisions', 'Hiss or Kiss', 'Changelog'],
        'Foundations',
        ['Themes', 'Tokens'],
        'Components',
        ['Actions', 'Forms', 'Navigation', 'Content', 'Loading', 'Messages', 'Layers'],
        'Blocks',
        ['Commerce', 'Content', 'People', 'Settings', 'Projects', 'Feedback'],
        'Prototype',
        ['Commonroom', 'Tasks for a test'],
        'Templates',
        ['Account', 'Checkout', 'Content', 'Money', 'Projects'],
        'Experiments',
      ],
    },
  ],
  core: { disableTelemetry: true },
};
