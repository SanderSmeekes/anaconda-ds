// Small guard rails, useful for you and for an AI agent working in this repo.
// 0. The token files follow the Design Tokens format.
// 1. Light and dark have the same colour tokens.
// 2. Components, blocks, templates and prototypes only use tokens that exist, and never the palette, the theme or a raw colour.
// 3. Motion uses the motion tokens, all of them are used, and nothing is slower than 300ms.
// 4. Text and control colours have enough contrast in every theme and mode.
// 5. A card stands out from the page behind it in every theme and mode.
// 6. Blocks, templates and prototypes use the text classes, and never style text by hand.
// 7. The version is the same in package.json, package-lock.json and the changelog.
// 8. Every icon that is used exists, and the list of names is complete.
// 9. Every component has a status, and says how it works with a keyboard.
// 10. A rule of a component says MUST, MUST NOT, SHOULD or SHOULD NOT.
// 11. README.md has the right number of components and themes, and docs/figma.md knows every component.
// 12. A link in a story has the class ana-link and an href.
// 13. Every card of Hiss or Kiss is in one round, or it is settled.
// 14. Every block is in a folder from docs/how-it-works.md and has a link to Figma.
// 16. Every component has a rule, and components that look like each other name each other.
// 17. The page All components has all of them.
// 15. The page Component API lists the right components for every property that is shared.
// 19. Templates, prototypes and experiments are each in their own part of the menu, and a template does not use a prototype.
// 18. A component has no words of its own in its code. They are in src/components/words.js, in every language.
import { globSync, readFileSync } from 'node:fs';
import { rules as gameRules, settled } from '../src/hiss-or-kiss/settled.js';
import { pairs as cards, rounds } from '../src/hiss-or-kiss/pairs.js';
import { situations, topics } from '../src/hiss-or-kiss/situations.js';
import { languages } from '../src/components/words.js';
import { checkTokenFormat } from './token-format.mjs';

const read = (path) => readFileSync(path, 'utf8');
const parse = (css) =>
  Object.fromEntries([...css.matchAll(/(--ana-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));

const core = { ...parse(read('src/tokens/primitives.css')), ...parse(read('src/tokens/structure.css')) };
const themes = Object.fromEntries(
  globSync('src/tokens/theme.*.css').map((file) => [file.split('.')[1], parse(read(file))]),
);
const modes = {
  light: parse(read('src/tokens/color.light.css')),
  dark: parse(read('src/tokens/color.dark.css')),
};
const errors = checkTokenFormat();

for (const [a, b] of [['light', 'dark'], ['dark', 'light']]) {
  for (const name of Object.keys(modes[a])) {
    if (!(name in modes[b])) errors.push(`${name} exists in ${a} but not in ${b}`);
  }
}

const known = { ...core, ...modes.light };
const strict = [...globSync('src/components/**/{ana-*,*-styles,dialog}.js'), ...globSync('src/{blocks,templates,prototypes}/**/*.js')];
for (const file of strict.filter((name) => !/components.*stories/.test(name))) {
  const code = read(file);
  for (const [, name] of code.matchAll(/var\((--ana-[\w-]+)/g)) {
    if (!(name in known)) errors.push(`${file}: ${name} does not exist`);
    if (/^--ana-(palette|theme)/.test(name)) errors.push(`${file}: use a token by purpose, not ${name}`);
  }
  for (const [raw] of code.matchAll(/#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch)a?\(/gi)) {
    errors.push(`${file}: raw colour ${raw}, use a token`);
  }
}

for (const file of globSync('src/components/**/{ana-*,*-styles,dialog}.js')) {
  const code = read(file);
  for (const [raw] of code.matchAll(/\b\d*\.?\d+m?s\b|cubic-bezier\([^)]*\)|\bease(?:-in)?(?:-out)?\b|\b(?:scale|blur)\([\d.]+(?:px)?\)|transition(?:-property)?:\s*all\b/g)) {
    errors.push(`${file}: ${raw} in motion, use a --ana-motion token on one property`);
  }
}

const iconNames = Object.fromEntries([...read('src/components/icon/icons.js').matchAll(/^ {2}(\w+): \w+,$/gm)].map(([, name]) => [name, true]));
const documented = read('src/components/icon/ana-icon.js').match(/Which icon[\s\S]*?@type \{(.*)\}/)[1].match(/\w+/g);
if (documented.join() !== Object.keys(iconNames).join()) errors.push('ana-icon.js: the list of names is not the same as in icons.js');
for (const [, a, b] of read('src/components/icon/icons.js').matchAll(/^ {2}\['(\w+)', '(\w+)'\],$/gm)) {
  for (const name of [a, b]) if (!iconNames[name]) errors.push(`icons.js: there is no icon called ${name} for a pair`);
}
for (const file of globSync('src/**/*.js')) {
  for (const [, name] of read(file).matchAll(/\sicon="([\w-]+)"/g)) {
    if (!iconNames[name]) errors.push(`${file}: there is no icon called ${name}`);
  }
}

const textClasses = [...read('src/tokens/text.css').matchAll(/\.(ana-text-[\w-]+)/g)].map(([, name]) => name);
for (const file of globSync('src/{blocks,templates,prototypes}/**/*.js')) {
  const code = read(file);
  for (const [, name] of code.matchAll(/\b(ana-text-(?!field|area)[\w-]+)/g)) {
    if (!textClasses.includes(name)) errors.push(`${file}: the class ${name} does not exist`);
  }
  for (const [raw] of code.matchAll(/\b(?:font-size|font-weight|line-height)\s*:/g)) {
    errors.push(`${file}: ${raw} use a text class, like ana-text-3xl-semibold`);
  }
}

for (const file of globSync('src/**/*.stories.js')) {
  const code = read(file).replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [raw] of code.matchAll(/<a\s[^>]*/g)) {
    if (!/class="[^"]*\bana-link\b/.test(raw) || !/\shref=/.test(raw)) errors.push(`${file}: a link needs class="ana-link" and an href: ${raw.slice(0, 60)}`);
  }
}

// Every component is in one of the folders in docs/how-it-works.md, and keeps its address if it moves.
const componentFolders = Object.fromEntries(
  [...read('docs/how-it-works.md').split('## Which folder is a component in?')[1].split('\n## ')[0].matchAll(/^\| ([A-Z]\w+) \| .* \| (.*) \|$/gm)].map(([, name, list]) => [name, list.toLowerCase().split(', ')]),
);
for (const file of globSync('src/components/**/*.stories.js')) {
  const [, folder, name] = read(file).match(/title: 'Components\/(?:(\w+)\/)?([\w ]+)'/) ?? [];
  if (!componentFolders[folder]?.includes(name?.toLowerCase())) errors.push(`${file}: ${name} is not in the folder ${folder} in docs/how-it-works.md`);
  if (!read(file).includes(`id: 'components-${name?.toLowerCase().replaceAll(' ', '-')}'`)) errors.push(`${file}: add the id without the folder, so old links still work`);
}

const folders = [...read('docs/how-it-works.md').split('## Which folder is a block or a page in?')[1].split('\n## ')[0].matchAll(/^\| ([A-Z][\w ]+) \| .* \| (Yes)? ?\| (Yes)? ?\|$/gm)];
const foldersFor = (place) => folders.filter((row) => row[place]).map(([, name]) => name);
// The button that finishes a form is in a button group, so it is right on a phone.
for (const file of globSync('src/{blocks,templates,prototypes}/**/*.js')) {
  const text = readFileSync(file, 'utf8');
  for (const { index } of text.matchAll(/<ana-button\b[^>]*type="submit"/g)) {
    const before = text.slice(0, index);
    if (before.lastIndexOf('<ana-button-group') <= before.lastIndexOf('</ana-button-group>')) {
      errors.push(`${file}: line ${before.split('\n').length}: a submit button MUST be in ana-button-group`);
    }
  }
}

for (const file of globSync('src/blocks/*.stories.js')) {
  const code = read(file);
  const folder = code.match(/title: 'Blocks\/([\w ]+)'/)?.[1];
  if (!foldersFor(2).includes(folder)) errors.push(`${file}: there is no folder called ${folder} in docs/how-it-works.md`);
  const links = code.match(/figma\.com\/design\/[^"]*node-id=\d+-\d+/g)?.length ?? 0;
  const stories = code.match(/^export const /gm).length;
  if (links !== stories) errors.push(`${file}: ${stories} blocks, but ${links} links to Figma`);
}

const inMenu = read('.storybook/main.js').match(/const folders = \[(.+)\]/)[1].replaceAll("'", '').split(', ');
if (inMenu.join() !== folders.map(([, name]) => name).join()) errors.push('.storybook/main.js: folders is not the same as the table in docs/how-it-works.md');

for (const file of globSync('src/templates/*.stories.js')) {
  const folder = read(file).match(/title: 'Templates\/([\w ]+)'/)?.[1];
  if (!foldersFor(3).includes(folder)) errors.push(`${file}: there is no folder for templates called ${folder} in docs/how-it-works.md`);
}

// A template is a page to copy, a prototype is a site to walk through, and an experiment is an open question. docs/how-it-works.md says how to choose.
for (const [folder, part] of Object.entries({ templates: 'Templates', prototypes: 'Prototypes', experiments: 'Experiments' })) {
  for (const file of globSync(`src/${folder}/**/*.{stories.js,mdx}`)) {
    const title = read(file).match(/title(?:: '|=")([^'"]+)/)?.[1];
    if (title && !title.startsWith(`${part}/`)) errors.push(`${file}: the title should start with ${part}/, and it is ${title}`);
  }
}
for (const file of globSync('src/{components,blocks,patterns,templates}/**/*.js')) {
  if (/(?:from|import) ?\(?'[^']*\/(?:prototypes|experiments)\//.test(read(file))) errors.push(`${file}: it MUST NOT use something from a prototype or an experiment`);
}

const { version } = JSON.parse(read('package.json'));
const lock = JSON.parse(read('package-lock.json'));
const newest = read('CHANGELOG.md').match(/^## (\S+)/m)?.[1];
if (!/^## \S+\n\n\*\d+ \w+ \d{4}, \d\d:\d\d\*$/m.test(read('CHANGELOG.md').split('\n').slice(0, 5).join('\n'))) errors.push('CHANGELOG.md: write the date and the time of the newest version, like *22 December 2026, 14:05*');
for (const [where, found] of [['package-lock.json', lock.version], ['package-lock.json', lock.packages[''].version], ['CHANGELOG.md', newest]]) {
  if (found !== version) errors.push(`package.json has version ${version}, but ${where} has ${found}`);
}

const allCode = globSync('src/components/**/{ana-*,*-styles,dialog,motion}.js').map(read).join();
for (const [name, value] of Object.entries(core)) {
  if (!name.startsWith('--ana-motion')) continue;
  if (!allCode.includes(name)) errors.push(`${name} is not used by any component`);
  if (/duration-(?!spin)/.test(name) && parseFloat(value) > 300) errors.push(`${name} is ${value}, keep it under 300ms`);
}

for (const file of globSync('src/components/**/*.stories.js')) {
  if (!/tags: \[(?:'!autodocs', )?'(draft|stable)'\]/.test(read(file))) errors.push(`${file}: add tags: ['draft'] or tags: ['stable']`);
}

const manifest = JSON.parse(read('custom-elements.json'));
for (const { tagName, keyboard } of manifest.modules.flatMap(({ declarations }) => declarations)) {
  if (tagName && !keyboard?.every(({ key, description }) => key && description))
    errors.push(`${tagName}: add a comment like "@keyboard Enter - Starts the action.", or "@keyboard none - Why not."`);
}

for (const { tagName, rules = [] } of manifest.modules.flatMap(({ declarations }) => declarations)) {
  for (const rule of rules) if (!/\b(MUST|SHOULD)\b/.test(rule)) errors.push(`${tagName}: use MUST or SHOULD in the rule "${rule}"`);
}

const overview = read('src/overview.stories.js');
for (const [folder, names] of Object.entries(componentFolders).slice(1)) {
  const part = overview.split(`\n  ${folder}: {`)[1]?.split('\n  },')[0] ?? '';
  for (const name of names) if (!new RegExp(`^ {4}'?${name}'?: html`, 'mi').test(part)) errors.push(`src/overview.stories.js: ${name} is not in the folder ${folder}`);
}

// Two components that look like each other name each other.
const all = manifest.modules.flatMap(({ declarations }) => declarations).filter(({ tagName }) => tagName);
for (const { tagName, instead = [], never = [], rules } of all) {
  for (const { what, why } of never) if (!what || !why) errors.push(`${tagName}: write @never like "@never \`required\` and \`optional\` - A field is one or the other."`);
  const isPart = all.some((one) => one !== undefined && tagName !== one.tagName && tagName.startsWith(`${one.tagName}-`)) || !globSync(`src/components/*/${tagName}.stories.js`).length;
  if (!rules && !isPart && tagName !== 'ana-icon') errors.push(`${tagName}: add at least one @rule`);
  for (const { use, when } of instead) {
    if (!when) errors.push(`${tagName}: write @instead like "@instead ana-menu - Every option starts an action."`);
    if (use === '.ana-link') continue;
    const other = all.find((one) => one.tagName === use);
    if (!other) errors.push(`${tagName}: @instead has a component that does not exist: ${use}`);
    else if (!other.instead?.some((one) => one.use === tagName)) errors.push(`${use}: it should also say when to use ${tagName} with @instead`);
  }
}

const readme = read('README.md');
for (const [what, number] of [['components', new Set(globSync('src/components/*/ana-*.js').map((file) => file.split(/[\\/]/)[2])).size], ['themes', Object.keys(themes).length]]) {
  const found = readme.match(new RegExp(`(\\d+) ${what}`))?.[1];
  if (Number(found) !== number) errors.push(`README.md: there are ${number} ${what}, but it says ${found ?? 'nothing'}`);
}
const figma = read('docs/figma.md');
const inFigmaDoc = [...figma.matchAll(/^\| `(ana-[\w-]+)/gm), ...figma.match(/^Only in code for now: .*$/m)[0].matchAll(/`(ana-[\w-]+)`/g)].map(([, name]) => name);
for (const { tagName } of manifest.modules.flatMap(({ declarations }) => declarations)) {
  if (tagName && !inFigmaDoc.includes(tagName) && tagName !== 'ana-icon') errors.push(`docs/figma.md: add ${tagName} to the table, or to "Only in code for now"`);
}

for (const id of [...Object.keys(situations), ...Object.keys(cards)]) {
  const found = rounds.flat().filter((card) => card === id).length + (id in settled ? 1 : 0);
  if (found !== 1) errors.push(`Hiss or Kiss: ${id} should be in one round or in settled.js, and it is in ${found} places`);
}
for (const [id, { topic }] of Object.entries(situations)) if (!topics[topic]) errors.push(`Hiss or Kiss: ${id} has a topic that does not exist: ${topic}`);
for (const [id, { ask, place, left, right }] of Object.entries(cards)) {
  if (!ask?.endsWith('?') || !place) errors.push(`Hiss or Kiss: ${id} needs a question, and a place that says where someone is`);
  if (!left?.name || !right?.name || left.name === right.name) errors.push(`Hiss or Kiss: ${id} needs two names that are different`);
}
const allRules = manifest.modules.flatMap(({ declarations }) => declarations.flatMap(({ rules = [] }) => rules)).join('\n') + read('CLAUDE.md');
for (const [topic, rule] of Object.entries(gameRules)) {
  if (!allRules.includes(rule)) errors.push(`Hiss or Kiss: the rule about ${topic} in settled.js is not the same as in the component or CLAUDE.md`);
}
for (const id of [...rounds.flat(), ...Object.keys(settled)]) if (!situations[id] && !cards[id]) errors.push(`Hiss or Kiss: there is no card called ${id}`);

const used = {};
for (const { tagName, attributes = [] } of manifest.modules.flatMap(({ declarations }) => declarations)) {
  for (const { name, description } of tagName ? attributes : []) if (description) (used[name] ??= []).push(tagName);
}
const shared = Object.fromEntries(
  [...read('docs/component-api.md').split('## Names we use again')[1].split('\n## ')[0].matchAll(/^\| `([\w-]+)` \|.*\| (.*) \|$/gm)].map(
    ([, name, components]) => [name, components.match(/ana-[\w-]+/g).sort().join(', ')],
  ),
);
for (const name of new Set([...Object.keys(shared), ...Object.keys(used)])) {
  const expected = used[name]?.length > 1 ? used[name].sort().join(', ') : undefined;
  if (shared[name] !== expected) errors.push(`docs/component-api.md: ${name} should have ${expected ?? 'no row'}, and has ${shared[name] ?? 'no row'}`);
}

const luminance = (hex) => {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((c) => parseInt(c, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
// Stricter than the usual minimum of 4.5, because that still looks weak on a filled button.
const TEXT = 7;
const pairs = [
  // Only normal text goes on the grey of a table or a piece of code, so not an error.
  ['text-default', 'surface-muted', TEXT],
  ['text-muted', 'surface-muted', TEXT],
  ['border-strong', 'surface-muted', 3],
  ['border-focus', 'surface-muted', 3],
  ...['default', 'subtle', 'raised'].flatMap((s) => [
    ['text-default', `surface-${s}`, TEXT],
    ['text-muted', `surface-${s}`, TEXT],
    ['text-critical', `surface-${s}`, TEXT],
    ['border-strong', `surface-${s}`, 3],
    ['border-focus', `surface-${s}`, 3],
    ['border-critical', `surface-${s}`, 3],
    ['action-primary-default', `surface-${s}`, 3],
    ['selected-default', `surface-${s}`, 3],
    ['action-critical-default', `surface-${s}`, 3],
  ]),
  // A mark like a check is not text, so the usual minimum is enough.
  ['selected-mark', 'selected-default', 4.5],
  ['text-inverse', 'surface-inverse', TEXT],
  // A ghost button gets this fill on hover.
  ['text-default', 'action-secondary-default', TEXT],
  // The search bar has this fill, with a muted icon and a muted word in it.
  ['text-muted', 'action-secondary-default', TEXT],
  ['action-disabled-text', 'action-disabled-default', 3],
  ...['primary', 'secondary', 'critical'].flatMap((v) => [
    [`action-${v}-text`, `action-${v}-default`, TEXT],
    [`action-${v}-text`, `action-${v}-hover`, TEXT],
  ]),
  ...['neutral', 'info', 'positive', 'warning', 'critical'].map((t) => [`feedback-${t}-text`, `feedback-${t}-background`, TEXT]),
];
const combinations = Object.entries(themes).flatMap(([theme, choices]) =>
  Object.entries(modes).map(([mode, colors]) => [`${theme} ${mode}`, { ...core, ...choices, ...colors }]),
);
for (const [combination, tokens] of combinations) {
  const follow = (value) => {
    const next = value.match(/var\((--[\w-]+)\)/)?.[1];
    return next ? follow(tokens[next]) : value;
  };
  const resolve = (name) => follow(tokens[`--ana-color-${name}`]);
  if (resolve('surface-raised') === resolve('surface-subtle')) errors.push(`${combination}: a card has the same colour as the page behind it`);
  for (const [fg, bg, min] of pairs) {
    const [hi, lo] = [luminance(resolve(fg)), luminance(resolve(bg))].sort((a, b) => b - a);
    const ratio = (hi + 0.05) / (lo + 0.05);
    if (ratio < min) errors.push(`${combination}: ${fg} on ${bg} is ${ratio.toFixed(2)}, needs ${min}`);
  }
}

for (const file of globSync('src/components/**/*.js').filter((name) => !/stories|icons\.js|words\.js/.test(name))) {
  // Without the styles, the comments and what is between ${ }.
  let code = read(file).replace(/css`[\s\S]*?`;?/g, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  for (let before; before !== code; ) [before, code] = [code, code.replace(/\$\{[^{}`]*\}/g, '')];
  const found = [
    ...code.matchAll(/(?<!=)>([^<>`;={}()]*[A-Za-z]{2}[^<>`;={}()]*)<\/?[a-z]/g),
    ...code.matchAll(/(?:aria-label|aria-roledescription|title|placeholder|alt)="([^"$]*[A-Za-z]{2}[^"]*)"/g),
    ...code.matchAll(/['`]([A-Z][a-z]+ [^'`\n]*)['`]/g),
  ];
  for (const [, text] of found) errors.push(`${file}: "${text.trim()}" is a fixed word, put it in src/components/words.js`);
}
for (const [name, words] of Object.entries(languages)) {
  for (const word of Object.keys(languages.en)) if (typeof words[word] !== typeof languages.en[word]) errors.push(`src/components/words.js: ${name} has no "${word}"`);
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${Object.keys(known).length} tokens, ${combinations.length} looks, ${pairs.length * combinations.length} contrast pairs, no problems`);
