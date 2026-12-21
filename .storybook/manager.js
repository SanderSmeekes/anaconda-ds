import { addons } from 'storybook/manager-api';
import { create, getPreferredColorScheme } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: getPreferredColorScheme() === 'dark' ? 'dark' : 'light',
    brandTitle:
      '<span style="display: flex; align-items: center; gap: 12px"><img src="./logo-small.png" alt="" width="40" height="40" style="border-radius: 8px" />Anaconda</span>',
    brandUrl: './',
    brandTarget: '_self',
  }),
});
