import { setCustomElementsManifest } from '@storybook/web-components-vite';
import manifest from '../custom-elements.json';
import ComponentPage from './component-page.mdx';
import { Container } from './docs-container.jsx';
import { setLook } from './look.js';
import '../src/styles.css';
import './preview.css';

setCustomElementsManifest(manifest);

export default {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    viewport: {
      options: {
        mobile: { name: 'Mobile', styles: { width: '390px', height: '844px' }, type: 'mobile' },
        tablet: { name: 'Tablet', styles: { width: '834px', height: '1112px' }, type: 'tablet' },
        desktop: { name: 'Desktop', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
      },
    },
    docs: {
      page: ComponentPage,
      container: Container,
    },
  },
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'glossy', title: 'Glossy' },
          { value: 'basic', title: 'Basic' },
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
    direction: {
      description: 'Direction of the text',
      toolbar: {
        icon: 'transfer',
        items: [
          { value: 'ltr', title: 'Left to right' },
          { value: 'rtl', title: 'Right to left' },
        ],
        dynamicTitle: true,
      },
    },
    language: {
      description: 'Language of the words inside the components',
      toolbar: {
        icon: 'globe',
        items: [
          { value: 'en', title: 'English' },
          { value: 'nl', title: 'Dutch' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'glossy', mode: 'light', direction: 'ltr', language: 'en' },
  decorators: [
    (story, { globals, viewMode }) => {
      setLook(globals);
      // Only for a story by itself, because the text of the docs pages is always English.
      if (viewMode === 'story') Object.assign(document.documentElement, { dir: globals.direction ?? 'ltr', lang: globals.language ?? 'en' });
      return story();
    },
  ],
};
