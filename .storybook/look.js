/** Puts the theme and the mode from the toolbar on the page. The stories and the docs pages both use this. */
export const setLook = ({ theme = 'glossy', mode = 'light' }) => {
  Object.assign(document.documentElement.dataset, { theme, mode });
};
