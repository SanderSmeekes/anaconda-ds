// Small guard rails, useful for you and for an AI agent working in this repo.
// 0. The token files follow the Design Tokens format.
// 1. Light and dark have the same colour tokens.
// 2. Components, patterns and templates only use tokens that exist, and never the palette or a raw colour.
// 3. Motion uses the motion tokens, all of them are used, and nothing is slower than 300ms.
// 4. Text and control colours have enough contrast in both themes.
// 5. Every component has a status.
import { globSync, readFileSync } from 'node:fs';
import { checkTokenFormat } from './token-format.mjs';

const read = (path) => readFileSync(path, 'utf8');
const parse = (css) =>
  Object.fromEntries([...css.matchAll(/(--ana-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));

const core = { ...parse(read('src/tokens/primitives.css')), ...parse(read('src/tokens/structure.css')) };
const themes = {
  light: parse(read('src/tokens/color.light.css')),
  dark: parse(read('src/tokens/color.dark.css')),
};
const errors = checkTokenFormat();

for (const [a, b] of [['light', 'dark'], ['dark', 'light']]) {
  for (const name of Object.keys(themes[a])) {
    if (!(name in themes[b])) errors.push(`${name} exists in ${a} but not in ${b}`);
  }
}

const known = { ...core, ...themes.light };
const strict = [...globSync('src/components/**/ana-*.js'), ...globSync('src/{patterns,templates}/**/*.js')];
for (const file of strict.filter((name) => !/components.*stories/.test(name))) {
  const code = read(file);
  for (const [, name] of code.matchAll(/var\((--ana-[\w-]+)/g)) {
    if (!(name in known)) errors.push(`${file}: ${name} does not exist`);
    if (name.startsWith('--ana-palette')) errors.push(`${file}: use a --ana-color token, not ${name}`);
  }
  for (const [raw] of code.matchAll(/#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch)a?\(/gi)) {
    errors.push(`${file}: raw colour ${raw}, use a token`);
  }
}

for (const file of globSync('src/components/**/ana-*.js')) {
  const code = read(file);
  for (const [raw] of code.matchAll(/\b\d*\.?\d+m?s\b|cubic-bezier\([^)]*\)|\bease(?:-in)?(?:-out)?\b|\b(?:scale|blur)\([\d.]+(?:px)?\)|transition(?:-property)?:\s*all\b/g)) {
    errors.push(`${file}: ${raw} in motion, use a --ana-motion token on one property`);
  }
}

const allCode = globSync('src/components/**/ana-*.js').map(read).join();
for (const [name, value] of Object.entries(core)) {
  if (!name.startsWith('--ana-motion')) continue;
  if (!allCode.includes(name)) errors.push(`${name} is not used by any component`);
  if (/duration-(?!spin)/.test(name) && parseFloat(value) > 300) errors.push(`${name} is ${value}, keep it under 300ms`);
}

for (const file of globSync('src/components/**/*.stories.js')) {
  if (!/tags: \['(draft|stable)'\]/.test(read(file))) errors.push(`${file}: add tags: ['draft'] or tags: ['stable']`);
}

const luminance = (hex) => {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((c) => parseInt(c, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const pairs = [
  ...['default', 'subtle', 'raised'].flatMap((s) => [
    ['text-default', `surface-${s}`, 4.5],
    ['text-muted', `surface-${s}`, 4.5],
    ['text-critical', `surface-${s}`, 4.5],
    ['border-strong', `surface-${s}`, 3],
    ['border-focus', `surface-${s}`, 3],
    ['border-critical', `surface-${s}`, 3],
    ['action-primary-default', `surface-${s}`, 3],
  ]),
  ['text-inverse', 'surface-inverse', 4.5],
  ...['primary', 'secondary'].flatMap((v) => [
    [`action-${v}-text`, `action-${v}-default`, 4.5],
    [`action-${v}-text`, `action-${v}-hover`, 4.5],
  ]),
  ...['neutral', 'info', 'positive', 'critical'].map((t) => [`feedback-${t}-text`, `feedback-${t}-background`, 4.5]),
];
for (const [theme, colors] of Object.entries(themes)) {
  const resolve = (name) => {
    const value = colors[`--ana-color-${name}`];
    const ref = value?.match(/var\((--[\w-]+)\)/);
    return ref ? core[ref[1]] : value;
  };
  for (const [fg, bg, min] of pairs) {
    const [hi, lo] = [luminance(resolve(fg)), luminance(resolve(bg))].sort((a, b) => b - a);
    const ratio = (hi + 0.05) / (lo + 0.05);
    if (ratio < min) errors.push(`${theme}: ${fg} on ${bg} is ${ratio.toFixed(2)}, needs ${min}`);
  }
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${Object.keys(known).length} tokens, ${pairs.length * 2} contrast pairs, no problems`);
