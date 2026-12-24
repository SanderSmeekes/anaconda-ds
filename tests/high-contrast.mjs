// In the high contrast mode of Windows the browser takes away our background colours. So what is on, chosen or done has to show in a
// colour of the system, and what is off must not. It also checks that the parts stay in their place from right to left. Build Storybook first.
import { chromium } from 'playwright';
import { preview } from 'vite';

// What is on, and the same part when it is off.
const pairs = {
  checkbox: ['<ana-checkbox label="A" checked></ana-checkbox>', '<ana-checkbox label="A"></ana-checkbox>'],
  'checkbox card': ['<ana-checkbox variant="card" label="A" checked></ana-checkbox>', '<ana-checkbox variant="card" label="A"></ana-checkbox>'],
  radio: ['<ana-radio-group label="A" value="a"><ana-radio label="A" value="a"></ana-radio></ana-radio-group>', '<ana-radio-group label="A"><ana-radio label="A" value="a"></ana-radio></ana-radio-group>'],
  'radio card': ['<ana-radio-group variant="card" label="A" value="a"><ana-radio label="A" value="a"></ana-radio></ana-radio-group>', '<ana-radio-group variant="card" label="A"><ana-radio label="A" value="a"></ana-radio></ana-radio-group>'],
  'radio tile': ['<ana-radio-group variant="tile" label="A" value="a"><ana-radio label="A" value="a"></ana-radio></ana-radio-group>', '<ana-radio-group variant="tile" label="A"><ana-radio label="A" value="a"></ana-radio></ana-radio-group>'],
  switch: ['<ana-switch label="A" checked></ana-switch>', '<ana-switch label="A"></ana-switch>'],
  slider: ['<ana-slider label="A" value="80"></ana-slider>', '<ana-slider label="A" value="0"></ana-slider>'],
  meter: ['<ana-meter label="A" end="8" percent="80"></ana-meter>', '<ana-meter label="A" end="0" percent="0"></ana-meter>'],
  tabs: ['<ana-tabs label="A"><ana-tab label="A" open>A</ana-tab></ana-tabs>', ''],
  filter: ['<ana-filter label="A"><ana-filter-option label="A" value="a"></ana-filter-option></ana-filter>', ''],
  'sidebar item': ['<ana-sidebar-item label="A" href="#a" here></ana-sidebar-item>', '<ana-sidebar-item label="A" href="#a"></ana-sidebar-item>'],
  stepper: ['<ana-stepper orientation="vertical" label="A" current="3"><ana-step label="A"></ana-step><ana-step label="B"></ana-step></ana-stepper>', '<ana-stepper orientation="vertical" label="A" current="0"><ana-step label="A"></ana-step><ana-step label="B"></ana-step></ana-stepper>'],
};

const server = await preview({ build: { outDir: 'storybook-static' }, preview: { port: 6016 }, logLevel: 'silent' });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
let failed = false;
const say = (isRight, text) => {
  failed ||= !isRight;
  console.log(`${isRight ? '✓' : '✗'} ${text}`);
};

const open = async (options) => {
  const page = await browser.newPage({ viewport: { width: 480, height: 400 }, reducedMotion: 'reduce', ...options });
  await page.goto('http://localhost:6016/iframe.html?id=about-overview--all-components&viewMode=story');
  await page.waitForSelector('ana-card');
  return page;
};
const show = async (page, html) => {
  await page.evaluate((text) => (document.querySelector('#storybook-root').innerHTML = `<div style="padding: 20px">${text}</div>`), html);
  await page.waitForTimeout(150);
};

// Counts the pixels with the colour that the system uses for what is chosen.
const count = async (page) => {
  const image = (await page.screenshot()).toString('base64');
  return page.evaluate(async (text) => {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${text}`)).blob());
    const canvas = Object.assign(document.createElement('canvas'), { width: bitmap.width, height: bitmap.height });
    const context = canvas.getContext('2d');
    context.drawImage(bitmap, 0, 0);
    // That colour can be see-through, so it is drawn on the colour of the page first.
    const colorOf = (name) => {
      const probe = document.body.appendChild(document.createElement('i'));
      probe.style.color = name;
      const { color } = getComputedStyle(probe);
      probe.remove();
      return color;
    };
    const one = new OffscreenCanvas(1, 1).getContext('2d');
    for (const name of ['Canvas', 'Highlight']) {
      one.fillStyle = colorOf(name);
      one.fillRect(0, 0, 1, 1);
    }
    const [r, g, b] = one.getImageData(0, 0, 1, 1).data;
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
    let found = 0;
    for (let i = 0; i < data.length; i += 4) if (Math.abs(data[i] - r) + Math.abs(data[i + 1] - g) + Math.abs(data[i + 2] - b) < 6) found++;
    return found;
  }, image);
};

for (const colorScheme of ['light', 'dark']) {
  const page = await open({ forcedColors: 'active', colorScheme });
  for (const [name, [on, off]] of Object.entries(pairs)) {
    await show(page, on);
    const seen = await count(page);
    await show(page, off);
    const rest = await count(page);
    say(seen > rest + 20, `${name}, ${colorScheme}: ${seen} pixels when it is on, ${rest} when it is off`);
  }
  await page.close();
}

const page = await open({});
await page.evaluate(() => (document.documentElement.dir = 'rtl'));
await show(page, '<ana-switch label="A" checked></ana-switch>');
const [track, thumb] = await page.evaluate(() => ['.track', '.thumb'].map((name) => document.querySelector('ana-switch').shadowRoot.querySelector(name).getBoundingClientRect().toJSON()));
say(thumb.left >= track.left && thumb.right <= track.right && thumb.left - track.left < track.right - thumb.right, 'switch from right to left: the round part is at the left of its track when it is on');

await browser.close();
await server.close();
process.exit(failed ? 1 : 0);
