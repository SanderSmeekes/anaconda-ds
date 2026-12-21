// Turns the token files in /tokens into CSS variables in /src/tokens.
import StyleDictionary from 'style-dictionary';

const builds = [
  { file: 'primitives.css', selector: ':root', from: 'primitives' },
  { file: 'theme.anaconda.css', selector: ':root, [data-theme="anaconda"]', from: 'theme.anaconda' },
  { file: 'theme.fern.css', selector: '[data-theme="fern"]', from: 'theme.fern' },
  { file: 'theme.bubble.css', selector: '[data-theme="bubble"]', from: 'theme.bubble' },
  // These point to the theme, so they are set again on every element that changes the theme.
  { file: 'structure.css', selector: ':root, [data-theme]', from: 'structure' },
  { file: 'color.light.css', selector: ':root, [data-theme], [data-mode="light"]', from: 'color.light' },
  { file: 'color.dark.css', selector: '[data-mode="dark"]', from: 'color.dark' },
];

// The token format stores these as objects. CSS needs text.
StyleDictionary.registerTransform({
  name: 'ana/value',
  type: 'value',
  filter: (token) => typeof token.$value === 'object' && ['color', 'duration', 'dimension'].includes(token.$type),
  transform: ({ $value }) => $value.hex ?? `${$value.value}${$value.unit}`,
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

console.log('Tokens built in src/tokens');
