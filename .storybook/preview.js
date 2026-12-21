import { setCustomElementsManifest } from '@storybook/web-components-vite';
import { create } from 'storybook/theming';
import manifest from '../custom-elements.json';
import ComponentPage from './component-page.mdx';
import '../src/styles.css';
import './preview.css';

setCustomElementsManifest(manifest);

export default {
  tags: ['autodocs'],
  parameters: {
    backgrounds: { disable: true },
    docs: {
      page: ComponentPage,
      theme: create({ base: 'light', fontBase: 'var(--ana-font-family-body)' }),
    },
  },
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'anaconda', title: 'Anaconda' },
          { value: 'fern', title: 'Fern' },
          { value: 'bubble', title: 'Bubble' },
        ],
        dynamicTitle: true,
      },
    },
    mode: {
      description: 'Mode',
      toolbar: { icon: 'contrast', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'anaconda', mode: 'light' },
  decorators: [
    (story, { globals }) => {
      document.documentElement.dataset.theme = globals.theme;
      document.documentElement.dataset.mode = globals.mode;
      return story();
    },
  ],
};
