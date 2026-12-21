import { setCustomElementsManifest } from '@storybook/web-components-vite';
import { create } from 'storybook/theming';
import manifest from '../custom-elements.json';
import '../src/styles.css';
import './preview.css';

setCustomElementsManifest(manifest);

export default {
  tags: ['autodocs'],
  parameters: {
    backgrounds: { disable: true },
    docs: { theme: create({ base: 'light', fontBase: 'var(--ana-font-family-body)' }) },
  },
  globalTypes: {
    mode: {
      description: 'Mode',
      toolbar: { icon: 'contrast', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { mode: 'light' },
  decorators: [
    (story, { globals }) => {
      document.documentElement.dataset.mode = globals.mode;
      return story();
    },
  ],
};
