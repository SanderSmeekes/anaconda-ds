// Turns the token files in /tokens into CSS variables in /src/tokens.
import StyleDictionary from 'style-dictionary';

const builds = [
  { file: 'primitives.css', selector: ':root', from: 'tokens/primitives.tokens.json' },
  { file: 'structure.css', selector: ':root', from: 'tokens/structure.tokens.json' },
  { file: 'color.light.css', selector: ':root, [data-theme="light"]', from: 'tokens/color.light.tokens.json' },
  { file: 'color.dark.css', selector: '[data-theme="dark"]', from: 'tokens/color.dark.tokens.json' },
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
    // Colours point to the palette, so primitives are always loaded too.
    include: from.includes('primitives') ? [] : ['tokens/primitives.tokens.json'],
    source: [from],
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
