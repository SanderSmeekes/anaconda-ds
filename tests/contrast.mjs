// Measures the contrast of text on the real pixels behind it. In Glossy, a surface has light and shade and shows what is behind it,
// so the colours in the tokens do not tell the whole story. Build Storybook first.
import { chromium } from 'playwright';
import { preview } from 'vite';

const MINIMUM = 7;
const themes = ['anaconda', 'fern', 'bubble', 'glossy'];
// The page, and the text on it to measure.
const pages = {
  'components-button--primary': ['ana-button .text'],
  'components-button--secondary': ['ana-button .text'],
  'components-button--critical': ['ana-button .text'],
  'components-card--default': ['ana-card h2', 'ana-card p'],
  'components-search--default': ['ana-search input'],
  'templates-account--account-settings': ['h1', 'ana-app-header .context', 'ana-card h2', '.muted', 'ana-switch .help', 'ana-text-field label', 'ana-text-field p', 'ana-button .text'],
  'templates-content--stories': ['h1', '.muted', 'ana-card p'],
  'templates-content--search-results': ['h1', 'h2', '.muted'],
};

const server = await preview({ build: { outDir: 'storybook-static' }, preview: { port: 6014 }, logLevel: 'silent' });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, reducedMotion: 'reduce' });

// Finds the text, and hides it so only what is behind it stays.
const hide = (selectors) => {
  const found = [];
  const look = (root) => {
    for (const element of root.querySelectorAll('*')) {
      const host = root.host?.localName;
      const hit = selectors.some((selector) => {
        const [first, rest] = selector.split(/ (.*)/);
        return host === first && rest ? element.matches(rest) : element.matches(selector);
      });
      const { x, y, width, height } = element.getBoundingClientRect();
      if (hit && width > 4 && height > 4) found.push({ name: `${host ?? ''} ${element.localName}`.trim(), x: x + scrollX, y: y + scrollY, width, height, color: getComputedStyle(element).color });
      if (element.shadowRoot) look(element.shadowRoot);
    }
  };
  look(document.querySelector('#storybook-root'));
  const style = '* { color: transparent !important; text-decoration-color: transparent !important; caret-color: transparent !important } ::placeholder { color: transparent !important } svg { visibility: hidden }';
  const add = (root) => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(style);
    root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    for (const element of root.querySelectorAll('*')) if (element.shadowRoot) add(element.shadowRoot);
  };
  add(document);
  return found;
};

// The lowest contrast between the text and any pixel behind it.
const measure = async ([image, texts]) => {
  const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${image}`)).blob());
  const canvas = Object.assign(document.createElement('canvas'), { width: bitmap.width, height: bitmap.height });
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(bitmap, 0, 0);
  const luminance = (rgb) => {
    const [r, g, b] = rgb.map((c) => c / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  return texts.map(({ name, x, y, width, height, color }) => {
    const text = luminance(color.match(/[\d.]+/g).slice(0, 3).map(Number));
    const { data } = context.getImageData(Math.ceil(x), Math.ceil(y), Math.max(1, Math.floor(width) - 1), Math.max(1, Math.floor(height) - 1));
    let lowest = 21;
    for (let i = 0; i < data.length; i += 4) {
      const [high, low] = [text, luminance([data[i], data[i + 1], data[i + 2]])].sort((a, b) => b - a);
      lowest = Math.min(lowest, (high + 0.05) / (low + 0.05));
    }
    return { name, lowest };
  });
};

let failed = false;
for (const theme of themes) {
  for (const mode of ['light', 'dark']) {
    const weak = new Map();
    let least = 21;
    for (const [id, selectors] of Object.entries(pages)) {
      await page.goto(`http://localhost:6014/iframe.html?viewMode=story&id=${id}&globals=theme:${theme};mode:${mode}`);
      await page.waitForSelector(`#storybook-root ${selectors[0].split(' ')[0]}`);
      await page.waitForTimeout(300);
      const texts = await page.evaluate(hide, selectors);
      if (!texts.length) throw new Error(`${id}: there is no text to measure`);
      const image = (await page.screenshot({ fullPage: true })).toString('base64');
      for (const { name, lowest } of await page.evaluate(measure, [image, texts])) {
        least = Math.min(least, lowest);
        if (lowest < MINIMUM) weak.set(`${id} ${name}`, Math.min(lowest, weak.get(`${id} ${name}`) ?? 21));
      }
    }
    failed ||= weak.size > 0;
    console.log(weak.size ? `✗ ${theme} ${mode}: ${[...weak].map(([where, ratio]) => `${where} is ${ratio.toFixed(1)}`).join(', ')}` : `✓ ${theme} ${mode}, at least ${least.toFixed(1)}`);
  }
}

await browser.close();
await server.close();
process.exit(failed ? 1 : 0);
