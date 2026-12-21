import BlocksPage from './blocks-page.mdx';

// What every page of blocks shares. "Show code" shows only the HTML, so you can paste it anywhere.
const onlyHtml = (code) =>
  code
    .trim()
    .replace(/^html`\s*?\n([\s\S]*)`$/, '$1')
    .replace(/^ {2}/gm, '')
    .replace(/\$\{(\w+)\}/g, '"$1.svg"')
    .trim();

export const blocks = (description) => ({
  docs: {
    page: BlocksPage,
    source: { language: 'html', transform: onlyHtml },
    description: {
      component: `${description} Pick one, open "Show code" and copy it. A block is an example, not a component, so you can change anything in it. In Figma, open the block and copy it.`,
    },
  },
});
