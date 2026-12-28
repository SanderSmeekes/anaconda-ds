// Storybook makes every page with JavaScript, so an AI or a search engine that only asks for the address sees nothing.
// This makes the same docs as plain pages in storybook-static/docs, from the files that we already have. You never write them by hand.
import { copyFileSync, globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { marked } from 'marked';

const SITE = 'https://sandersmeekes.github.io/anaconda-ds/';
const CODE = 'https://github.com/SanderSmeekes/anaconda-ds/blob/main/';
const OUT = 'storybook-static/docs/';
const read = (file) => readFileSync(file, 'utf8');
const { version } = JSON.parse(read('package.json'));
const manifest = JSON.parse(read('custom-elements.json'));
const all = manifest.modules.flatMap(({ declarations }) => declarations).filter(({ tagName }) => tagName);
// A sentence in the middle of another one starts with a small letter.
const small = (text) => text[0].toLowerCase() + text.slice(1);
const slug = (name) => name.toLowerCase().replaceAll(' ', '-');
const cell = (text = '') => String(text).replace(/\s+/g, ' ').replaceAll('|', '\\|').trim();
const table = (names, rows) => `| ${names.join(' | ')} |\n|${' --- |'.repeat(names.length)}\n${rows.map((row) => `| ${row.map(cell).join(' | ')} |`).join('\n')}`;

// The guides, in the order in which you need them.
const guides = [
  ['start', 'Start here', 'README.md', 'What it is, and how to install and use it'],
  ['which-component', 'Which component?', 'docs/which-component.md', 'What to use when two components both look right'],
  ['patterns', 'Patterns', 'docs/patterns.md', 'All patterns, and when something is a pattern and not a component'],
  ['pattern-a-task-in-steps', 'Pattern: a task in steps', 'docs/patterns/a-task-in-steps.md', 'Someone has to answer three to six groups of questions in one order, like paying or booking'],
  ['pattern-change-a-choice', 'Pattern: choose something, and change it later', 'docs/patterns/change-a-choice.md', 'Someone made a choice and can come back to it, like an appointment or a plan'],
  ['pattern-choose-a-few-things', 'Pattern: choose a few things, and say something about each', 'docs/patterns/choose-a-few-things.md', 'Someone chooses one or more things, and you need to know something about each one'],
  ['pattern-what-you-really-get', 'Pattern: what you really get', 'docs/patterns/what-you-really-get.md', 'Someone chooses between a few options, and each one ends with another amount, like money back or shop credit'],
  ['pattern-after-you-save', 'Pattern: what happens after you save', 'docs/patterns/after-you-save.md', 'Someone changed, sent or deleted something'],
  ['making-a-page', 'Making a page', 'docs/making-a-page.md', 'How the example pages work, and what they share'],
  ['tokens', 'Tokens', 'docs/tokens.md', 'Every token with its name, its value and when to use it'],
  ['themes', 'Themes', 'docs/themes.md', 'The four looks, each in light and dark'],
  ['component-api', 'Component API', 'docs/component-api.md', 'How properties, slots and events work in all components'],
  ['rules', 'Rules for building', 'CLAUDE.md', 'The rules for a page and for a component, for people and for AI'],
  ['how-it-works', 'How it works', 'docs/how-it-works.md', 'Where something belongs, and how to add it'],
  ['decisions', 'Decisions', 'docs/decisions.md', 'What was chosen, and why'],
];
const folders = [...read('docs/how-it-works.md').split('## Which folder is a component in?')[1].split('\n## ')[0].matchAll(/^\| ([A-Z]\w+) \| (.*) \| (.*) \|$/gm)]
  .slice(1)
  .map(([, folder, , list]) => [folder, list.split(', ').map((name) => name[0].toUpperCase() + name.slice(1))]);

// An example without the parts that only Storybook needs. If something is left that you cannot copy, it is not an example.
const clean = (snippet) => {
  const code = snippet
    .replace(/^html`|`$/g, '')
    .replace(/\s\?([\w-]+)=\$\{(true|false)\}/g, (_, name, on) => (on === 'true' ? ` ${name}` : ''))
    .replace(/\s[.@?]?([\w-]+)=\$\{(?:''|'' \|\| nothing|nothing|false|undefined)\}/g, '')
    .replace(/=\$\{'([^']*)'(?: \|\| nothing)?\}/g, '="$1"')
    .replace(/=\$\{([\d.]+)\}/g, '="$1"')
    .replace(/\s\.(\w+)="/g, ' $1="')
    .replace(/\$\{'([^']*)'\}/g, '$1')
    .replace(/>\s*<\/([\w-]+)\s*>/g, '></$1>')
    .replace(/\n\s*>/g, '>')
    .replace(/<\/([\w-]+)\s+>/g, '</$1>')
    .split('\n');
  const lines = code.filter((line) => line.trim());
  const least = Math.min(...lines.map((line) => line.match(/^ */)[0].length));
  const text = lines.map((line) => line.slice(least)).join('\n');
  return text.includes('${') ? '' : text;
};
// The shortest example is on the page All components. Every element gets its own line, so you can read it.
const overview = read('src/overview.stories.js');
const short = (name) => {
  const code = overview.match(new RegExp(`^ {4}'?${name}'?: html\`(.*)\`,$`, 'm'))[1]
    .replace(/\s@\w+=\$\{\w+\}/g, '')
    .replace(/=\$\{(?:photoOf\([^)]*\)|\w+)\}/g, '="photo.jpg"')
    .replace(/\$\{logo\}/g, '<svg slot="logo" aria-hidden="true">…</svg>');
  if (code.includes('${')) throw new Error(`src/overview.stories.js: ${name} has something that cannot be in an example`);
  let depth = 0;
  // Text and small elements stay on the line of what is around them.
  return code
    .replace(/ (?=<ana-)/g, '')
    .split(/(?=<(?:ana-|table|thead|tbody|tr|form|div|\/(?:ana-(?:accordion|accordion-item|app-header|breadcrumb|button-group|card|carousel|checkbox-group|drawer|facts|filter|list|list-item|media|menu|modal|radio-group|stepper|table|tabs|timeline|tooltip)>|table|thead|tbody|tr|form|div)))/)
    .map((part) => {
      if (/^<\/(?!ana-(?:button|badge|avatar)\b)/.test(part)) depth--;
      const line = `${'  '.repeat(Math.max(0, depth))}${part.trim()}`;
      const tag = part.match(/^<([\w-]+)/)?.[1];
      if (tag && !part.includes(`</${tag}>`)) depth++;
      return line;
    })
    .join('\n');
};
const storiesOf = (id) => {
  const { components } = JSON.parse(read(`storybook-static/services/core/story-docs/${id}.json`));
  return Object.values(components[id].stories);
};

const describe = (one) => {
  const name = `\`${one.tagName}\``;
  const parts = [];
  if (one.attributes?.length)
    parts.push(
      `### Properties of ${name}\n\n${table(
        ['Name', 'Value', 'Without it', 'What it does'],
        one.attributes.map(({ name: property, type, default: start, description }) => [`\`${property}\``, (type?.text ?? 'string').split(' | ').map((value) => `\`${value.replaceAll("'", '')}\``).join(' or '), start && start !== "''" ? `\`${start.replaceAll("'", '')}\`` : 'Empty', description]),
      )}`,
    );
  else parts.push(`### Properties of ${name}\n\nIt has no properties.`);
  if (one.slots?.length) parts.push(`### Slots of ${name}\n\n${table(['Slot', 'What goes in it'], one.slots.map(({ name: slot, description }) => [slot ? `\`${slot}\`` : 'No name, so straight in the element', description]))}`);
  const events = one.events?.filter(({ description }) => description) ?? [];
  if (events.length) parts.push(`### Events of ${name}\n\n${table(['Event', 'When'], events.map(({ name: event, description }) => [`\`${event}\``, description]))}`);
  if (one.rules) parts.push(`### Rules for ${name}\n\nThese rules are checked by hand, when someone looks at the page. How it is checked, at the end of this page, says what a script does.\n\n${one.rules.map((rule) => `- ${rule.replace(/\b(MUST NOT|MUST|SHOULD NOT|SHOULD|MAY)\b/g, '**$1**')}`).join('\n')}`);
  if (one.never) parts.push(`### What you cannot combine in ${name}\n\n${one.never.map(({ what, why }) => `- You **MUST NOT** use ${small(what)}${/^`[^`]+` and `[^`]+`$/.test(what) ? ' together' : ''}. ${why}`).join('\n')}`);
  const keys = one.keyboard ?? [];
  parts.push(`### Keyboard for ${name}\n\n${keys[0]?.key === 'none' ? `It has no keyboard input. ${keys[0].description}` : table(['Key', 'What it does'], keys.map(({ key, description }) => [key, description]))}`);
  return parts.join('\n\n');
};

const componentPage = (name) => {
  const id = `components-${slug(name)}`;
  const main = all.find(({ tagName }) => tagName === `ana-${slug(name)}`);
  // A link and a long text are not elements, so they have their own text.
  if (!main) return `# ${name}\n\n` + read(`src/components/${slug(name)}/${slug(name)}.md`);
  const code = read(`src/components/${slug(name)}/${main.tagName}.stories.js`);
  const parts = [...(code.match(/subcomponents: \{(.*)\}/)?.[1] ?? '').matchAll(/'(ana-[\w-]+)':/g)].map(([, tag]) => all.find(({ tagName }) => tagName === tag));
  const examples = storiesOf(id).map((story) => [story.name, clean(story.snippet), story.id]).filter(([, text]) => text);
  const used = main.usedIn?.filter(({ story }) => story) ?? [];
  return `# ${main.tagName}

Its name is \`${main.tagName}\`. Always use that name, in code and when you talk about it.

## When to use it

${main.description}
${main.instead ? `\n## When to use another one\n\n${main.instead.map(({ use, when }) => `- Use ${use === '.ana-link' ? 'a link (`<a class="ana-link">`)' : `\`${use}\``} instead of \`${main.tagName}\` when ${small(when)}`).join('\n')}\n` : ''}
## Examples

### Short

\`\`\`html
${short(name)}
\`\`\`

${examples.slice(0, 4).map(([title, text]) => `### ${title}\n\n\`\`\`html\n${text}\n\`\`\``).join('\n\n')}

See [every example of ${name} in Storybook](${SITE}?path=/docs/${id}--docs).
## How to use it

The same as data, made from the code: [custom-elements.json](${SITE}docs/custom-elements.json).

${[main, ...parts].map(describe).join('\n\n')}

## How it is checked

- The keys are checked by a script that presses them in a real browser: \`npm run test:keyboard\`.
- The properties are checked by a script that changes each one: \`npm run test:controls\`.
- Names, roles and contrast are checked by a script, for every example in light and dark: \`npm run test:accessibility\` and \`npm run test:contrast\`.
- High contrast mode is checked by a script: \`npm run test:high-contrast\`.
- The tokens, and a submit button in a group, are checked by a script that reads the code: \`npm run check\`.
- All other rules on this page are checked by hand.
${used.length ? `\n## Where it is used\n\n${used.map(({ kind, name: place, story }) => `- [${place}](${SITE}?path=/story/${story})${kind === 'Block' ? ', a block' : ''}`).join('\n')}\n` : ''}`;
};

/* The pages */

const tags = Object.fromEntries(folders.flatMap(([, names]) => names.map((name) => [`ana-${slug(name)}`, slug(name)])));

const pages = Object.fromEntries([
  ...guides.map(([page, , file]) => [page, read(file).replace(/<img[^>]*>\n+/, '')]),
  ...folders.flatMap(([, names]) => names.map((name) => [slug(name), componentPage(name)])),
]);
const list = (link) => `## Guides

${guides.map(([page, title, , text]) => `- [${title}](${link(page)}): ${text}.`).join('\n')}

${folders
  .map(
    ([folder, names]) =>
      `## ${folder}\n\n${names
        .map((name) => {
          const about = all.find(({ tagName }) => tagName === `ana-${slug(name)}`)?.description ?? (name === 'Link' ? 'Goes to another page or place.' : 'Long text that people read from top to bottom.');
          return `- [${tags[`ana-${slug(name)}`] && all.some(({ tagName }) => tagName === `ana-${slug(name)}`) ? `ana-${slug(name)}` : name}](${link(slug(name))}): ${about.split(/(?<=\.)\s/)[0].replace(/\s+/g, ' ')}`;
        })
        .join('\n')}`,
  )
  .join('\n\n')}

## Data

- [All components as data](${SITE}docs/custom-elements.json): every property, value, slot, event, rule and key, in one JSON file.
${globSync('tokens/*.json').sort().map((file) => `- [${file.slice(7)}](${SITE}docs/${file}): tokens in the Design Tokens format.`).join('\n')}
- [llms.txt](${SITE}llms.txt): this list, for an AI.
`;
const intro = `Anaconda is a small library of web components, made with Lit. It has ${folders.reduce((sum, [, names]) => sum + names.length, 0)} parts with their own page: ${all.filter(({ tagName }) => globSync(`src/components/*/${tagName}.stories.js`).length).length} elements that start with \`ana-\`, the link and long text, and 4 themes that each work in light and dark. This is version ${version}.`;

// A link to a file in the repo goes to the page here, if there is one.
const pageOf = Object.fromEntries(guides.map(([page, , file]) => [file, page]));
const toHtml = (text, page) =>
  marked
    .parse(text)
    .replaceAll('<table>', '<div class="table"><table>')
    .replaceAll('</table>', '</table></div>')
    .replace(/<h([1-4])>(.*?)<\/h\1>/g, (_, level, title) => `<h${level} id="${slug(title.replace(/<[^>]+>|&[^;]+;|[^\w\s-]/g, '').trim())}">${title}</h${level}>`)
    .replaceAll(new RegExp(`href="${CODE}([^"#]+)`, 'g'), (link, file) => (pageOf[file] ? `href="./${pageOf[file]}.html` : link))
    .replace(/<code>(ana-[\w-]+)<\/code>/g, (code, tag) => (tags[tag] && tags[tag] !== page ? `<a href="./${tags[tag]}.html">${code}</a>` : code));

const frame = (title, content, page) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title} | Anaconda design system</title>
<link rel="icon" type="image/png" href="../snake-icon.png" />
<link rel="stylesheet" href="./docs.css" />
<link rel="alternate" type="text/markdown" href="./${page}.md" />
<script>document.documentElement.dataset.mode = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';</script>
</head>
<body>
<header><nav aria-label="Main"><a href="./index.html">Anaconda</a><a href="./which-component.html">Which component?</a><a href="./patterns.html">Patterns</a><a href="./tokens.html">Tokens</a><a href="../">Storybook</a></nav></header>
<main>
${content}
</main>
<footer><p>Version ${version}. <a href="./index.html">All pages</a></p></footer>
</body>
</html>
`;

mkdirSync(`${OUT}tokens`, { recursive: true });
const index = `# Anaconda design system\n\n${intro}\n\n${list((page) => `./${page}.html`)}`;
for (const [page, text] of Object.entries({ ...pages, index })) {
  writeFileSync(`${OUT}${page}.md`, text);
  writeFileSync(`${OUT}${page}.html`, frame(text.match(/^# (.+)$/m)?.[1] ?? 'Anaconda', toHtml(text, page), page));
}
copyFileSync('custom-elements.json', `${OUT}custom-elements.json`);
for (const file of globSync('tokens/*.json')) copyFileSync(file, `${OUT}${file}`);
writeFileSync(`${OUT}docs.css`, globSync('src/tokens/*.css').sort((a, b) => a.includes('color') - b.includes('color')).map(read).join('\n') + read('scripts/plain-docs.css'));
writeFileSync('storybook-static/llms.txt', `# Anaconda design system\n\n> ${intro}\n\n${list((page) => `${SITE}docs/${page}.md`)}`);
writeFileSync(
  'storybook-static/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['index', ...Object.keys(pages)].map((page) => `<url><loc>${SITE}docs/${page}.html</loc></url>`).join('\n')}\n</urlset>\n`,
);

// The first page of Storybook has nothing in it without JavaScript, so there it shows the list.
const home = 'storybook-static/index.html';
const html = read(home);
if (!html.includes('</body>')) throw new Error('storybook-static/index.html: there is no </body> to put the list before');
writeFileSync(
  home,
  html
    .replace(/<title>.*?<\/title>/, '<title>Anaconda design system</title>')
    .replace('</body>', `<noscript>\n<main>\n${toHtml(`# Anaconda design system\n\n${intro}\n\n${list((page) => `./docs/${page}.html`)}`, 'index')}\n</main>\n</noscript>\n</body>`),
);
/* What Storybook gives to an AI */

// Storybook also writes files for an AI. For a component they only have the first lines, and for a guide only the code that imports the text.
// So the whole text goes in here too. The pages of Storybook itself do not use these parts.
const change = (file, edit) => {
  const data = JSON.parse(read(file));
  edit(data);
  writeFileSync(file, JSON.stringify(data));
};
const CORE = 'storybook-static/services/core/docgen/';
const elements = Object.fromEntries(folders.flatMap(([, names]) => names.map((name) => [`components-${slug(name)}`, pages[slug(name)]])));
change('storybook-static/manifests/components.json', ({ components }) => {
  for (const [id, text] of Object.entries(elements)) {
    const one = components[id];
    if (!one) throw new Error(`storybook-static/manifests/components.json: there is no ${id}`);
    one.summary = one.description?.split(/(?<=\.)\s/)[0];
    one.description = text;
  }
});
for (const [id, text] of Object.entries(elements)) {
  change(`${CORE}${id}.json`, ({ components }) => {
    // A link and a long text are not elements, so there is nothing about them here.
    if (components[id]) components[id].apiDescription = text;
  });
}
let guidesDone = 0;
for (const file of globSync('storybook-static/services/addon-docs/mdx/*.json')) {
  change(file, ({ components }) => {
    for (const one of Object.values(components).flatMap(({ docs }) => Object.values(docs))) {
      const from = one.content.match(/import \w+ from '([^']+\.md)\?raw'/)?.[1];
      if (!from) continue;
      const text = readFileSync(new URL(from, new URL(one.path, `file://${process.cwd()}/`)), 'utf8').replace(/<!--.*?-->\n?/g, '');
      const rest = one.content.replace(/^import .*\n/gm, '').replace(/<Meta[^>]*>\n*/, '');
      one.content = rest.replace(/<Text>\{[^\n]*\}<\/Text>/, () => text).trim();
      if (!one.content.includes(text.trim().slice(0, 200))) throw new Error(`${file}: the text is not in it`);
      guidesDone++;
    }
  });
}
if (guidesDone < 9) throw new Error('storybook-static/services/addon-docs: Storybook changed how it saves the guides');

console.log(`✓ ${Object.keys(pages).length + 1} plain pages in storybook-static/docs`);
