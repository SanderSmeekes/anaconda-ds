export default {
  framework: '@storybook/web-components-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.js'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  storySorts: [
    {
      order: [
        'Start here',
        'Overview',
        'How it works',
        'Foundations',
        'Components',
        'Recipes',
        'Patterns',
        'Templates',
        'Experiments',
        'Decisions',
        'Changelog',
      ],
    },
  ],
  core: { disableTelemetry: true },
};
