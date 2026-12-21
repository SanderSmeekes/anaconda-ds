import BlocksPage from './blocks-page.mdx';

// What every page of blocks shares. "Show code" shows only the HTML, so you can paste it anywhere.
const onlyHtml = (code) => {
  const lines = code
    .slice(code.indexOf('html`') + 5, code.lastIndexOf('`'))
    .replace(/\$\{(\w+)\}/g, '"$1.svg"')
    .split('\n')
    .filter((line) => line.trim());
  const indent = Math.min(...lines.map((line) => line.search(/\S/)));
  return lines.map((line) => line.slice(indent)).join('\n');
};

export const blocks = (description) => ({
  docs: {
    page: BlocksPage,
    source: { language: 'html', transform: onlyHtml },
    description: {
      component: `${description} Pick one, open "Show code" and copy it. A block is an example, not a component, so you can change anything in it. In Figma, open the block and copy it.`,
    },
  },
});
