// Measures the contrast of text on the real pixels behind it. In Glossy, a surface has light and shade and shows what is behind it,
// so the colours in the tokens do not tell the whole story. Build Storybook first.
import { chromium } from 'playwright';
import { preview } from 'vite';

const MINIMUM = 7;
const themes = ['glossy', 'basic', 'fern', 'bubble'];
// The page, and the text on it to measure.
const pages = {
  'components-button--primary': ['ana-button .text'],
  'components-button--secondary': ['ana-button .text'],
  'components-button--critical': ['ana-button .text'],
  'components-card--default': ['ana-card h2', 'ana-card p'],
  'components-search--default': ['ana-search input'],
  'components-prompt--long-text': ['ana-prompt textarea'],
  'templates-account--account-settings': ['h1', 'ana-app-header .context', 'ana-card h2', '.muted', 'ana-switch .help', 'ana-text-field label', 'ana-text-field p', 'ana-button .text'],
  'templates-content--article-overview': ['h1', '.muted', 'ana-card p'],
  'templates-content--search-results': ['h1', 'h2', '.muted'],
  // With a number: the page is scrolled that far, so there is a drawing below the glass of the header.
  'templates-content--article-overview 260': ['ana-app-header .title', 'ana-nav-item .text'],
  'templates-content--article-overview 900': ['ana-app-header .title', 'ana-nav-item .text'],
  'components-text-field--amount': ['ana-text-field label', 'ana-text-field input', 'ana-text-field .sign', 'ana-text-field p'],
  'components-file-upload--with-files': ['ana-file-upload .drop', 'ana-file-upload .name', 'ana-file-upload p'],
  'components-banner--info': ['ana-banner p'],
  'components-badge--warning': ['ana-badge'],
  'templates-checkout--delivery': ['h1', 'ana-radio-group .text', 'ana-radio-group .message', 'ana-radio-group .end', 'ana-card p'],
  'templates-people--people-and-roles': ['h1', 'ana-table thead th', 'ana-table td', '.muted'],
  'components-meter--with-help': ['ana-meter label', 'ana-meter .end', 'ana-meter .help'],
  'components-slider--money': ['ana-slider label', 'ana-slider output', 'ana-slider .help'],
  'components-chip--person': ['ana-chip .label'],
  'components-filter--with-numbers': ['ana-filter label > span'],
  'templates-projects--project-detail': ['h1', '.muted', 'ana-list-item p'],
  'templates-checkout--shop': ['h1', 'ana-card p', '.muted', 'ana-nav-item .text', 'ana-nav-icon .count'],
  'templates-money--home': ['h1', 'ana-card h2', '.muted', '.digits', 'ana-accordion-item h4', 'ana-accordion-item .help', 'ana-meter label'],
  'templates-money--split-parts': ['h1', '.muted', '.digits', 'ana-radio-group .text'],
  'templates-money--cards': ['h1', '.digits', 'ana-switch .help', 'ana-slider label', 'ana-slider output'],
  'templates-parcels--overview': ['h1', '.muted', 'ana-card p', 'ana-switch .help'],
  'templates-appointments--day-and-time': ['h1', '.muted', 'ana-radio-group legend', 'ana-radio-group .text', 'ana-radio-group .message'],
  'templates-repairs--details': ['h1', '.muted', 'ana-card h2', 'ana-card p', 'ana-text-field label', 'ana-text-field p', 'ana-facts dt', 'ana-fact'],
  'experiments-bento--a-content-site': ['h1', '.muted', 'ana-card h2', 'ana-card p', 'blockquote'],
  'templates-portfolio--project': ['h1', '.muted', 'ana-sidebar .name', 'ana-sidebar .help', 'ana-sidebar-group .label', 'ana-sidebar-item .text', 'ana-sidebar-item .end', 'ana-facts dt'],
  'components-facts--total': ['ana-facts dt', 'ana-fact'],
  'prototype-commonroom--prototype': ['ana-card h1', 'ana-text-field label'],
  'templates-log-in--log-in': ['ana-card h1', 'ana-text-field label'],
};

const server = await preview({ build: { outDir: 'storybook-static' }, preview: { port: 6014 }, logLevel: 'silent' });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, reducedMotion: 'reduce' });

// Finds the text, and hides it so only what is behind it stays.
const hide = ([selectors, scrolled]) => {
  const found = [];
  const look = (root) => {
    for (const element of root.querySelectorAll('*')) {
      // Text in an accordion that is closed has a place on the page, but nobody sees it.
      if (!element.checkVisibility()) continue;
      const host = root.host?.localName;
      const hit = selectors.some((selector) => {
        const [first, rest] = selector.split(/ (.*)/);
        return host === first && rest ? element.matches(rest) : element.matches(selector);
      });
      // Without the space around the text: a line of light on the edge is never behind a letter.
      const box = element.getBoundingClientRect();
      const space = getComputedStyle(element);
      const [top, right, bottom, left] = ['Top', 'Right', 'Bottom', 'Left'].map((side) => parseFloat(space[`padding${side}`]) || 0);
      // And one pixel less, because the line around a field can be on half a pixel.
      const [x, y, width, height] = [box.x + left + 1, box.y + top + 1, box.width - left - right - 2, box.height - top - bottom - 2];
      if (hit && width > 4 && height > 4) found.push({ name: `${host ?? ''} ${element.localName}`.trim(), x: x + (scrolled ? 0 : scrollX), y: y + (scrolled ? 0 : scrollY), width, height, color: getComputedStyle(element).color });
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
    for (const [place, selectors] of Object.entries(pages)) {
      const [id, scroll] = place.split(' ');
      await page.goto(`http://localhost:6014/iframe.html?viewMode=story&id=${id}&globals=theme:${theme};mode:${mode}`);
      await page.waitForSelector(`#storybook-root ${selectors[0].split(' ')[0]}`);
      await page.waitForTimeout(300);
      if (scroll) {
        await page.evaluate((y) => scrollTo(0, y), Number(scroll));
        await page.waitForTimeout(150);
      }
      const texts = await page.evaluate(hide, [selectors, Boolean(scroll)]);
      if (!texts.length) throw new Error(`${id}: there is no text to measure`);
      const image = (await page.screenshot({ fullPage: !scroll })).toString('base64');
      for (const { name, lowest } of await page.evaluate(measure, [image, texts])) {
        least = Math.min(least, lowest);
        if (lowest < MINIMUM) weak.set(`${place} ${name}`, Math.min(lowest, weak.get(`${place} ${name}`) ?? 21));
      }
    }
    failed ||= weak.size > 0;
    console.log(weak.size ? `✗ ${theme} ${mode}: ${[...weak].map(([where, ratio]) => `${where} is ${ratio.toFixed(1)}`).join(', ')}` : `✓ ${theme} ${mode}, at least ${least.toFixed(1)}`);
  }
}

await browser.close();
await server.close();
process.exit(failed ? 1 : 0);
