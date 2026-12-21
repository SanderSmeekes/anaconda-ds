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
        'Components',
        'Recipes',
        'Patterns',
        'Templates',
        'Experiments',
      ],
    },
  ],
  core: { disableTelemetry: true },
};
