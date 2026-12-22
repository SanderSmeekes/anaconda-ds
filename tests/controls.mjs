// Uses every control in Storybook, and looks if the component in the first story follows. Build Storybook first.
import { readFileSync } from 'node:fs';
import { preview } from 'vite';
import { chromium } from 'playwright';

const server = await preview({ build: { outDir: 'storybook-static' }, preview: { port: 6013 }, logLevel: 'silent' });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage();

const { entries } = JSON.parse(readFileSync('storybook-static/index.json', 'utf8'));
const { modules } = JSON.parse(readFileSync('custom-elements.json', 'utf8'));
const components = modules.flatMap(({ declarations = [] }) => declarations).filter(({ tagName }) => tagName);

// Another value than the one it has now.
const other = (text, now) => {
  const options = [...text.matchAll(/'([^']*)'/g)].map(([, option]) => option);
  if (options.length) return options.find((option) => option !== now);
  if (text === 'boolean') return !now;
  if (text === 'number') return (now ?? 0) + 1;
  return `${now ?? ''} test`.trim();
};

let failed = false;
for (const { tagName, attributes = [] } of components) {
  const story = Object.values(entries).find(({ type, title, importPath }) => type === 'story' && title.startsWith('Components/') && importPath.endsWith(`${tagName}.stories.js`));
  // Parts like ana-tab have no story of their own.
  if (!story || !attributes.length) continue;
  await page.goto(`http://localhost:6013/iframe.html?id=${story.id}&viewMode=story`);
  await page.waitForSelector(tagName, { state: 'attached' });
  const missing = [];
  // A story can start with the old name of a property. Then nothing happens, and the first example is empty.
  const source = readFileSync(story.importPath, 'utf8');
  const start = source.match(/\n  args: \{(.*)\},?\n/)?.[1] ?? '';
  for (const [, name] of start.matchAll(/(?:^|, | )'?([\w-]+)'?: /g))
    if (!attributes.some((attribute) => attribute.name === name) && !source.includes(`${name}: { control: 'text', description:`)) missing.push(`${name} does not exist`);
  // Some controls only show for one kind, and Storybook drops them for the others. So choose that kind first.
  const onlyFor = Object.fromEntries([...source.matchAll(/(\w+): \{.*if: \{ arg: '(\w+)', eq: '(\w+)' \}/g)].map(([, name, arg, eq]) => [name, { [arg]: eq }]));
  for (const { name, fieldName, type } of attributes) {
    const field = fieldName ?? name;
    const read = () => page.evaluate(([tag, key]) => document.querySelector(tag)[key], [tagName, field]);
    if (onlyFor[name])
      await page.evaluate(([storyId, updatedArgs]) => window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', { storyId, updatedArgs }), [story.id, onlyFor[name]]);
    const now = await read();
    // A select only takes a value that is in its list.
    const options = field === 'value' && (await page.evaluate((tag) => [...document.querySelectorAll(`${tag} > option`)].map((option) => option.value), tagName));
    const next = options?.length ? options.find((option) => option !== now) : other(type?.text ?? 'string', now);
    await page.evaluate(
      ([storyId, updatedArgs]) => window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', { storyId, updatedArgs }),
      [story.id, { [name]: next }],
    );
    // Storybook needs a moment. Only a control that does nothing waits until the end.
    for (let wait = 0; wait < 40 && (await read()) !== next; wait++) await page.waitForTimeout(25);
    if ((await read()) !== next) missing.push(name);
  }
  failed ||= missing.length > 0;
  console.log(missing.length ? `✗ ${tagName}: these controls do nothing: ${missing.join(', ')}` : `✓ ${tagName}`);
}

await browser.close();
await server.close();
process.exit(failed ? 1 : 0);
