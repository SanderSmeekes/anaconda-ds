import { DocsContainer } from '@storybook/addon-docs/blocks';
import { useEffect, useState } from 'react';
import { create } from 'storybook/theming';
import { setLook } from './look.js';

// Storybook colours its docs pages with its own theme, and that does not know our themes and modes.
// So this makes one from our tokens, again every time someone chooses another theme or mode.
const themeFor = (globals) => {
  setLook(globals);
  const tokens = getComputedStyle(document.documentElement);
  const color = (name) => tokens.getPropertyValue(`--ana-color-${name}`).trim();
  return create({
    base: globals.mode === 'dark' ? 'dark' : 'light',
    fontBase: 'var(--ana-font-family-body)',
    colorPrimary: color('selected-default'),
    colorSecondary: color('selected-default'),
    appBg: color('surface-subtle'),
    appContentBg: color('surface-default'),
    appPreviewBg: color('surface-default'),
    appBorderColor: color('border-default'),
    textColor: color('text-default'),
    textMutedColor: color('text-muted'),
    barBg: color('surface-default'),
    barTextColor: color('text-muted'),
    barHoverColor: color('selected-default'),
    barSelectedColor: color('selected-default'),
    inputBg: color('surface-default'),
    inputBorder: color('border-strong'),
    inputTextColor: color('text-default'),
  });
};

export const Container = ({ context, children }) => {
  const { channel } = context;
  const last = channel.last('globalsUpdated') ?? channel.last('setGlobals');
  const [theme, setTheme] = useState(() => themeFor(last?.[0].globals ?? {}));
  useEffect(() => {
    const update = ({ globals }) => setTheme(themeFor(globals));
    channel.on('globalsUpdated', update);
    return () => channel.off('globalsUpdated', update);
  }, [channel]);
  return (
    <DocsContainer context={context} theme={theme}>
      {children}
    </DocsContainer>
  );
};
