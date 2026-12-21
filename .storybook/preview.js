import { setCustomElementsManifest } from '@storybook/web-components-vite';
import manifest from '../custom-elements.json';
import '../src/styles.css';
import './preview.css';

setCustomElementsManifest(manifest);

export default {
  tags: ['autodocs'],
  parameters: {
    backgrounds: { disable: true },
    options: { storySort: { order: ['Overview', 'Components'] } },
  },
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: { icon: 'contrast', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (story, { globals }) => {
      document.documentElement.dataset.theme = globals.theme;
      return story();
    },
  ],
};
