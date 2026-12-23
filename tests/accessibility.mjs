// Looks at every example with axe, in light and dark: names, roles, contrast and more. Build Storybook first.
// It finds about half of all problems. It does not replace a real person with a screen reader.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { preview } from 'vite';

// What we know and accept, with the reason. Everything else is an error.
const accepted = [
  { rule: 'scrollable-region-focusable', where: 'ana-carousel', why: 'You cannot reach the row itself with Tab, but the buttons below it do the same.' },
  { rule: 'color-contrast', where: 'action-disabled', why: 'The token for something that is off. That is the only text that may be lighter.' },
  { rule: 'color-contrast', where: 'ana-file-upload .drop', only: 'components-file-upload--disabled', why: 'It is off.' },
  { rule: 'color-contrast', where: 'ana-slider output', only: 'components-slider--disabled', why: 'It is off.' },
];

const server = await preview({ build: { outDir: 'storybook-static' }, preview: { port: 6017 }, logLevel: 'silent' });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const stories = Object.values(JSON.parse(readFileSync('storybook-static/index.json', 'utf8')).entries).filter(({ type }) => type === 'story');
const jobs = stories.flatMap(({ id }) => ['light', 'dark'].map((mode) => ({ id, mode })));
const total = jobs.length;
const found = new Map();

const work = async () => {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, reducedMotion: 'reduce' });
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const { id, mode } = job;
    await page.goto(`http://localhost:6017/iframe.html?viewMode=story&id=${id}&globals=mode:${mode}`);
    await page.waitForSelector('#storybook-root > *', { state: 'attached' });
    await page.waitForTimeout(200);
    await page.evaluate(axe);
    const problems = await page.evaluate(async () => {
      // An example is not a whole page, so it does not need a landmark. Someone who talks to the computer says what they see, so a name starts with that.
      const rules = { region: { enabled: false }, 'label-content-name-mismatch': { enabled: true } };
      const { violations } = await window.axe.run('#storybook-root', { resultTypes: ['violations'], rules });
      return violations.flatMap(({ id: rule, help, nodes }) => nodes.map(({ target, html }) => ({ rule, help, where: `${target.flat().join(' ')} ${html.slice(0, 200)}` })));
    });
    for (const { rule, help, where } of problems) {
      if (accepted.some((one) => one.rule === rule && where.includes(one.where) && (!one.only || one.only === id))) continue;
      const key = `${rule}: ${help}\n    ${where.replace(/\s+/g, ' ')}`;
      found.set(key, [...(found.get(key) ?? []), `${id} in ${mode}`]);
    }
  }
};
await Promise.all([work(), work(), work()]);

for (const [problem, places] of found) console.log(`✗ ${problem}\n    in ${places.slice(0, 3).join(', ')}${places.length > 3 ? ` and ${places.length - 3} more` : ''}`);
if (!found.size) console.log(`✓ ${total} examples, no problems. We accept ${accepted.length}, with a reason.`);
await browser.close();
await server.close();
process.exit(found.size ? 1 : 0);
