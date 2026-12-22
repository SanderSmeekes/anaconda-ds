// Turns the token files in /tokens into CSS variables in /src/tokens.
import { readFileSync, writeFileSync } from 'node:fs';
import StyleDictionary from 'style-dictionary';

const builds = [
  { file: 'primitives.css', selector: ':root', from: 'primitives' },
  { file: 'theme.anaconda.css', selector: ':root, [data-theme="anaconda"]', from: 'theme.anaconda' },
  { file: 'theme.fern.css', selector: '[data-theme="fern"]', from: 'theme.fern' },
  { file: 'theme.bubble.css', selector: '[data-theme="bubble"]', from: 'theme.bubble' },
  { file: 'theme.glossy.css', selector: '[data-theme="glossy"]', from: 'theme.glossy' },
  // These point to the theme, so they are set again on every element that changes the theme.
  { file: 'structure.css', selector: ':root, [data-theme]', from: 'structure' },
  { file: 'color.light.css', selector: ':root, [data-theme], [data-mode="light"]', from: 'color.light' },
  { file: 'color.dark.css', selector: '[data-mode="dark"]', from: 'color.dark' },
];

const size = ({ value, unit }) => `${value}${unit}`;
const shadow = ({ color, offsetX, offsetY, blur, spread }) => {
  const [r, g, b] = color.components.map((part) => Math.round(part * 255));
  return `${[offsetX, offsetY, blur, spread].map(size).join(' ')} rgb(${r} ${g} ${b} / ${color.alpha})`;
};

// The token format stores these as objects. CSS needs text.
StyleDictionary.registerTransform({
  name: 'ana/value',
  type: 'value',
  filter: (token) => typeof token.$value === 'object' && ['color', 'duration', 'dimension', 'shadow'].includes(token.$type),
  transform: ({ $type, $value }) => ($type === 'shadow' ? [$value].flat().map(shadow).join(', ') : ($value.hex ?? size($value))),
});

for (const { file, selector, from } of builds) {
  const sd = new StyleDictionary({
    // A token can point to a primitive or to the theme, so those are loaded too.
    include: ['primitives', ...(from.startsWith('theme') ? [] : ['theme.anaconda'])]
      .filter((name) => name !== from && from !== 'primitives')
      .map((name) => `tokens/${name}.tokens.json`),
    source: [`tokens/${from}.tokens.json`],
    log: { verbosity: 'silent', warnings: 'disabled' },
    platforms: {
      css: {
        transforms: ['name/kebab', 'ana/value', 'fontFamily/css', 'cubicBezier/css'],
        prefix: 'ana',
        buildPath: 'src/tokens/',
        files: [
          {
            destination: file,
            format: 'css/variables',
            filter: (token) => token.isSource,
            options: { selector, outputReferences: true },
          },
        ],
      },
    },
  });
  await sd.buildAllPlatforms();
}

// One class for every text style in Figma: text/md/semibold is .ana-text-md-semibold.
const { font } = JSON.parse(readFileSync('tokens/structure.tokens.json', 'utf8'));
const keys = (group) => Object.keys(group).filter((key) => !key.startsWith('$'));
const classes = keys(font.size).flatMap((size) =>
  keys(font.weight).map(
    (weight) => `.ana-text-${size}-${weight} {
  margin: 0;
  font: var(--ana-font-weight-${weight}) var(--ana-font-size-${size}) / var(--ana-font-line-height-${size}) var(--ana-font-family-body);
  letter-spacing: var(--ana-font-letter-spacing-${size});
}`,
  ),
);
writeFileSync('src/tokens/text.css', `/* Do not edit. Made by scripts/build-tokens.mjs. */\n\n${classes.join('\n')}\n`);

console.log('Tokens built in src/tokens');
