import { addons } from 'storybook/manager-api';
import { create, getPreferredColorScheme } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: getPreferredColorScheme() === 'dark' ? 'dark' : 'light',
    brandTitle:
      '<span style="display: flex; align-items: center; gap: 12px"><img src="./snake-small.png" alt="" width="48" height="48" />Anaconda</span>',
    brandUrl: './',
    brandTarget: '_self',
  }),
});
