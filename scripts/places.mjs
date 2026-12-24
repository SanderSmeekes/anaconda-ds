// Reads the code, and says which components every block, every page and every other component uses.
import { globSync, readFileSync } from 'node:fs';

const read = (file) => readFileSync(file, 'utf8');
const tagsIn = (code) => new Set([...code.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/<(ana-[\w-]+)/g)].map(([, tag]) => tag));
const words = (name) => name.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([A-Z])([A-Z][a-z])/g, '$1 $2').toLowerCase();
const idOf = (code, story) => {
  const base = code.match(/\n {2}id: '([\w-]+)'/)?.[1] ?? code.match(/title: '([^']+)'/)[1].toLowerCase().replace(/[ /]+/g, '-');
  return `${base}--${words(story).replaceAll(' ', '-')}`;
};
// Every story in a file, with its own code.
const storiesIn = (code) => [...code.matchAll(/^export const (\w+)([\s\S]*?)(?=^export const |$(?![\s\S]))/gm)].map(([all, name]) => ({ name, code: all, shown: all.match(/name: '([^']+)'/)?.[1] ?? words(name).replace(/^./, (letter) => letter.toUpperCase()) }));

export const findPlaces = () => {
  const components = globSync('src/components/*/ana-*.js')
    .filter((file) => !file.endsWith('.stories.js'))
    .sort()
    .map((file) => ({ kind: 'Component', name: file.match(/([\w-]+)\.js$/)[1], tags: tagsIn(read(file)) }));
  const blocks = globSync('src/blocks/*.stories.js')
    .sort()
    .flatMap((file) => storiesIn(read(file)).map(({ name, code, shown }) => ({ kind: 'Block', name: shown, story: idOf(read(file), name), tags: tagsIn(code) })));
  // The code of a page is not in its story, so look which story opens the page.
  const pages = globSync('src/{templates,prototypes}/*.stories.js')
    .sort()
    .flatMap((file) => {
      const code = read(file);
      const imports = [...code.matchAll(/import \{([^}]+)\} from '(?:\.|\.\.\/templates)\/([\w-]+)\.js'/g)].map(([, names, from]) => ({ names: names.split(',').map((name) => name.trim()), from }));
      return storiesIn(code).map(({ name, code: story, shown }) => {
        const tags = tagsIn(story);
        for (const { names, from } of imports) {
          for (const one of names.filter((one) => story.includes(`${one}(`))) for (const tag of tagsIn(codeOf(from, one))) tags.add(tag);
        }
        return { kind: /prototypes/.test(file) ? 'Prototype' : 'Template', name: shown, story: idOf(code, name), tags };
      });
    });
  return [...components, ...blocks, ...pages];
};

// Every function in a file, and what it takes from another file.
const cache = {};
const fileOf = (name) =>
  (cache[name] ??= (() => {
    const source = read(globSync(`src/{templates,prototypes}/${name}.js`)[0]);
    return {
      parts: Object.fromEntries([...source.matchAll(/^(?:export )?(?:async )?(?:const|function) (\w+)[\s\S]*?(?=^(?:export )?(?:async )?(?:const|let|function) \w|^\/\*|$(?![\s\S]))/gm)].map(([all, part]) => [part, all])),
      from: Object.fromEntries([...source.matchAll(/^import \{([^}]+)\} from '(?:\.|\.\.\/templates)\/([\w-]+)\.js'/gm)].flatMap(([, names, file]) => names.split(',').map((one) => [one.trim(), file]))),
    };
  })());

// The code of one page, with everything that it draws, also from another file.
const codeOf = (file, start) => {
  const found = new Set();
  let result = '';
  const add = (name, part) => {
    const { parts, from } = fileOf(name);
    if (found.has(`${name} ${part}`)) return;
    found.add(`${name} ${part}`);
    if (!parts[part]) return from[part] ? add(from[part], part) : undefined;
    result += parts[part];
    // A page that you only go to does not count.
    const code = parts[part].replace(/goTo\([^\n]*|(?:go|open|next)\([^\n]*Page[^\n]*/g, '');
    for (const [word] of code.matchAll(/\b[a-z]\w+\b/gi)) if ((Object.hasOwn(parts, word) || Object.hasOwn(from, word)) && !/Page$/.test(word)) add(name, word);
  };
  add(file, start);
  return result;
};
