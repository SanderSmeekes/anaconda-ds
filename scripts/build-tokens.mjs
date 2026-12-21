// Turns the JSON in /tokens into CSS variables in /src/tokens.
import StyleDictionary from 'style-dictionary';

const builds = [
  { file: 'core.css', selector: ':root', from: 'tokens/core.json' },
  { file: 'color.light.css', selector: ':root, [data-theme="light"]', from: 'tokens/color.light.json' },
  { file: 'color.dark.css', selector: '[data-theme="dark"]', from: 'tokens/color.dark.json' },
];

for (const { file, selector, from } of builds) {
  const sd = new StyleDictionary({
    // Colour files point to the palette, so core is always loaded with them.
    include: from === 'tokens/core.json' ? [] : ['tokens/core.json'],
    source: [from],
    log: { verbosity: 'silent', warnings: 'disabled' },
    platforms: {
      css: {
        transformGroup: 'css',
        prefix: 'pb',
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
