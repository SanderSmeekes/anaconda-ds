// Checks the token files against the Design Tokens format, version 2025.10.
// https://www.designtokens.org/tr/2025.10/format/
import { globSync, readFileSync } from 'node:fs';

const isNumber = Number.isFinite;
const isUnit = (value, units) =>
  isNumber(value?.value) && units.includes(value?.unit) && Object.keys(value).length === 2;

// The types used here. Add one when a new kind of token needs it.
const types = {
  color: (v) =>
    v?.colorSpace === 'srgb' &&
    v.components?.length === 3 &&
    v.components.every((c) => isNumber(c) && c >= 0 && c <= 1) &&
    (v.alpha === undefined || (v.alpha >= 0 && v.alpha <= 1)) &&
    /^#[0-9a-f]{6}$/i.test(v.hex) &&
    // The hex is a copy of the components, so both must say the same.
    v.components.every((c, i) => Math.round(c * 255) === parseInt(v.hex.slice(1 + i * 2, 3 + i * 2), 16)),
  dimension: (v) => isUnit(v, ['px', 'rem']),
  duration: (v) => isUnit(v, ['ms', 's']),
  number: isNumber,
  cubicBezier: (v) => v?.length === 4 && v.every(isNumber) && [v[0], v[2]].every((x) => x >= 0 && x <= 1),
  fontFamily: (v) => [v].flat().length > 0 && [v].flat().every((name) => typeof name === 'string'),
  shadow: (v) =>
    [v].flat().length > 0 &&
    [v].flat().every((s) => types.color(s.color) && ['offsetX', 'offsetY', 'blur', 'spread'].every((key) => types.dimension(s[key]))),
  fontWeight: (v) => isNumber(v) && v >= 1 && v <= 1000,
};
const known = ['$value', '$type', '$description', '$extensions', '$deprecated'];

function read(file, errors) {
  const tokens = new Map();
  const walk = (node, path, inherited) => {
    const at = `${file}: ${path.join('.') || 'top level'}`;
    const type = node.$type ?? inherited;
    const children = Object.entries(node).filter(([key]) => !key.startsWith('$'));
    for (const key of Object.keys(node)) {
      if (key.startsWith('$') && !known.includes(key)) errors.push(`${at}: ${key} is not part of the format`);
      if (!key.startsWith('$') && /[{}.]/.test(key)) errors.push(`${at}: the name "${key}" cannot have { } or .`);
    }
    if ('$value' in node) {
      if (children.length) errors.push(`${at}: a token cannot hold other tokens`);
      tokens.set(path.join('.'), { type, value: node.$value, at });
      return;
    }
    for (const [key, child] of children) {
      if (typeof child !== 'object' || child === null) errors.push(`${at}: "${key}" is not a token or a group`);
      else walk(child, [...path, key], type);
    }
  };
  walk(JSON.parse(readFileSync(file, 'utf8')), [], undefined);
  return tokens;
}

export function checkTokenFormat() {
  const errors = [];
  const primitives = read('tokens/primitives.tokens.json', errors);
  const theme = read('tokens/theme.anaconda.tokens.json', []);

  for (const file of globSync('tokens/*.json')) {
    if (!file.endsWith('.tokens.json')) errors.push(`${file}: the name must end in .tokens.json`);
    const own = read(file, file.includes('primitives') ? [] : errors);
    const all = new Map([...primitives, ...theme, ...own]);

    if (file.includes('theme.')) {
      for (const name of theme.keys()) if (!own.has(name)) errors.push(`${file}: ${name} is missing`);
      for (const name of own.keys()) if (!theme.has(name)) errors.push(`${file}: ${name} is not in the other themes`);
    }

    for (const { type, value, at } of own.values()) {
      const alias = typeof value === 'string' && value.match(/^\{(.+)\}$/)?.[1];
      if (alias) {
        const target = all.get(alias);
        if (!target) errors.push(`${at}: points to ${alias}, which does not exist`);
        else if (type && target.type !== type) errors.push(`${at}: is a ${type} but points to a ${target.type}`);
        // Always one layer down, so it is clear where a value comes from.
        else if (!primitives.has(alias) && (file.includes('theme.') || !theme.has(alias)))
          errors.push(`${at}: must point to a layer below, not to ${alias}`);
      } else if (!types[type]) errors.push(`${at}: has no known $type`);
      else if (!types[type](value)) errors.push(`${at}: the value is not a valid ${type}`);
      else if (file.includes('color.')) errors.push(`${at}: must point to the theme or a primitive, not hold a value`);
    }
  }
  return errors;
}
