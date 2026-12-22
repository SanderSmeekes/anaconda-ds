// Fills the tables in docs/tokens.md from the token files.
// Write the text in docs/tokens.md yourself. Only the parts between the "table" comments are replaced.
import { readFileSync, writeFileSync } from 'node:fs';

const PAGE = 'docs/tokens.md';

const list = (node, path = []) =>
  '$value' in node
    ? [{ name: path.join('.'), ...node }]
    : Object.entries(node).flatMap(([key, child]) => (key.startsWith('$') ? [] : list(child, [...path, key])));
const read = (name) => list(JSON.parse(readFileSync(`tokens/${name}.tokens.json`, 'utf8')));

const primitives = read('primitives');
const structure = read('structure');
const light = read('color.light');
const dark = read('color.dark');
const themes = ['anaconda', 'fern', 'bubble', 'glossy'].map((name) => [name, read(`theme.${name}`)]);
const [, anaconda] = themes[0];

const shadow = ({ color, offsetX, offsetY, blur, spread }) =>
  `${[offsetX, offsetY, blur, spread].map(({ value, unit }) => `${value}${unit}`).join(' ')} ${color.hex} at ${Math.round(color.alpha * 100)}%`;
const text = ({ $value: v }) => (v[0]?.offsetX ? v.map(shadow).join(' and ') : value(v));
const value = (v) => v.hex ?? (v.unit ? `${v.value}${v.unit}` : [v].flat().join(', '));
const css = ({ name }) => `\`--ana-${name.replaceAll('.', '-')}\``;
const label = (name) => name.replace(/^(palette|theme)\./, '').replace('.', ' ');

// Follows a token to its value. The tables show the Anaconda theme, unless they say something else.
const target = ({ $value }) => [...primitives, ...anaconda].find(({ name }) => `{${name}}` === $value);
const follow = (token) => (target(token) ? follow(target(token)) : token);
const color = (token) => `${label(target(token).name)} \`${text(follow(token))}\``;
const table = (head, rows) =>
  [head, head.map(() => '---'), ...rows].map((cells) => `| ${cells.join(' | ')} |`).join('\n');

const tables = {
  color: () =>
    table(
      ['Token', 'Light', 'Dark', 'Use it for'],
      light.map((token) => [
        css(token),
        color(token),
        color(dark.find(({ name }) => name === token.name)),
        token.$description ?? '',
      ]),
    ),
  theme: () =>
    table(
      ['Token', 'Anaconda', 'Fern', 'Bubble', 'Glossy'],
      anaconda.map((token) => [
        `\`${token.name}\``,
        ...themes.map(([, tokens]) => {
          const own = tokens.find(({ name }) => name === token.name);
          return target(own) ? color(own) : text(own);
        }),
      ]),
    ),
  palette: () => table(['Token', 'Value'], primitives.map((token) => [css(token), `\`${text(token)}\``])),
};
const group = (name) => {
  const tokens = structure.filter((token) => token.name.startsWith(`${name}.`));
  if (!tokens.length) throw new Error(`${PAGE}: there are no tokens in "${name}"`);
  const described = tokens.some(({ $description }) => $description);
  return table(
    ['Token', 'Value', ...(described ? ['Use it for'] : [])],
    tokens.map((token) => [css(token), text(follow(token)), ...(described ? [token.$description ?? ''] : [])]),
  );
};

const page = readFileSync(PAGE, 'utf8');
const filled = page.replace(
  /(<!-- table: ([\w-]+) -->\n)[\s\S]*?(<!-- end -->)/g,
  (_, start, name, end) => `${start}\n${tables[name]?.() ?? group(name)}\n\n${end}`,
);

for (const { name } of structure) {
  const [first] = name.split('.');
  if (!filled.includes(`<!-- table: ${first} -->`)) throw new Error(`${PAGE}: add a table for "${first}"`);
}

writeFileSync(PAGE, filled);
console.log('Token tables updated in docs/tokens.md');
