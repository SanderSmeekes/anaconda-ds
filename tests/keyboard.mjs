// Presses real keys in a real browser, so the keyboard tables in Storybook are true.
// Run `npm run build-storybook` first. This tests that build.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { preview } from 'vite';

const manifest = JSON.parse(readFileSync('custom-elements.json', 'utf8'));
const components = manifest.modules.flatMap(({ declarations }) => declarations).filter(({ tagName }) => tagName);

const server = await preview({ build: { outDir: 'storybook-static' }, preview: { port: 6007 }, logLevel: 'error' });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const page = await browser.newPage();
const press = (key) => page.keyboard.press(key);
// Playwright only catches the window to choose a file while something listens. Listening from the start means that the first key is not too early.
page.on('filechooser', () => {});

const problems = [];
const expect = (what, ok) => ok || problems.push(what);

// Puts a piece of HTML between two links, so there is always something to come from and to go to.
const show = async (html) => {
  await page.evaluate((content) => {
    window.events = [];
    document.body.innerHTML = `<a href="#" id="before">Before</a>${content}<a href="#" id="after">After</a>`;
    document.querySelector('#before').focus();
  }, html);
  await page.waitForTimeout(50);
};
const focused = () => page.evaluate(() => document.activeElement.id);
const count = (event) => page.evaluate((name) => window.events.filter((item) => item === name).length, event);
const get = (id, property) => page.evaluate(([i, p]) => document.getElementById(i)[p], [id, property]);
const hasFocusRing = (id) =>
  page.evaluate((i) => {
    // An option that is a card has the ring around the whole card, so around its label. A slider has it around its track.
    const { activeElement } = document.getElementById(i).shadowRoot;
    return [activeElement, activeElement.closest('label'), activeElement.parentElement?.querySelector(':scope > .track')].filter(Boolean).some((element) => {
      const { outlineStyle, outlineWidth } = getComputedStyle(element);
      return outlineStyle !== 'none' && parseFloat(outlineWidth) >= 2;
    });
  }, id);
const isOpen = (id) =>
  page.evaluate((i) => document.getElementById(i).shadowRoot.querySelector('.tip').matches(':popover-open'), id);

// Tab reaches a control, shows a focus ring, and can leave it again in both directions.
const canTabThrough = async (id) => {
  await press('Tab');
  expect('Tab moves to it', (await focused()) === id);
  expect('it shows a focus ring', await hasFocusRing(id));
  await press('Tab');
  expect('Tab leaves it', (await focused()) === 'after');
  await press('Shift+Tab');
  expect('Shift + Tab goes back to it', (await focused()) === id);
};
// Tab goes past something that is not a control.
const isSkipped = async () => {
  await press('Tab');
  expect('Tab skips it', (await focused()) === 'after');
};

// A modal and a drawer keep the keyboard inside until they close.
const dialogTest = async (name) => {
  await show(
    `<ana-button id="opener">Open</ana-button><${name} id="x" heading="Title"><ana-text-field id="field" label="Name"></ana-text-field><ana-button id="ok" slot="actions">OK</ana-button></${name}>`,
  );
  await page.evaluate(() => document.querySelector('#opener').addEventListener('click', () => (document.querySelector('#x').open = true)));
  await press('Tab');
  await press('Enter');
  await page.waitForTimeout(50);
  expect('it opens', await get('x', 'open'));
  const inside = () => page.evaluate(() => !['before', 'after', 'opener'].includes(document.activeElement.id));
  expect('focus moves inside', (await focused()) === 'x');
  await press('Tab');
  expect('Tab moves to the next control', (await focused()) === 'field');
  await press('Tab');
  expect('Tab moves to the actions', (await focused()) === 'ok');
  await press('Shift+Tab');
  expect('Shift + Tab goes back', (await focused()) === 'field');
  for (let i = 0; i < 5; i++) {
    await press('Tab');
    expect('Tab does not leave it', await inside());
  }
  await press('Escape');
  await page.waitForTimeout(50);
  expect('Escape closes it', !(await get('x', 'open')));
  expect('focus goes back to the button that opened it', (await focused()) === 'opener');
};

const tests = {
  'ana-button': async () => {
    await show('<ana-button id="x" icon="edit" icon-only>Edit</ana-button>');
    await canTabThrough('x');

    await show('<ana-button id="x">Save</ana-button>');
    await canTabThrough('x');
    await press('Enter');
    expect('Enter starts the action', (await count('click x')) === 1);
    await press('Space');
    expect('Space starts the action', (await count('click x')) === 2);
    expect('focus stays on the button', (await focused()) === 'x');

    await page.evaluate(() => (document.getElementById('x').loading = true));
    await press('Enter');
    expect('a loading button ignores keys', (await count('click x')) === 2);
    expect('a loading button keeps focus', (await focused()) === 'x');

    await show('<ana-button disabled>Save</ana-button>');
    await isSkipped();
  },
  'ana-file-upload': async () => {
    const add = (files) =>
      page.evaluate((list) => {
        const data = new DataTransfer();
        for (const [name, type, size] of list) data.items.add(new File([new Uint8Array(size)], name, { type }));
        const area = document.getElementById('x').shadowRoot.querySelector('.area');
        area.dispatchEvent(new DragEvent('drop', { dataTransfer: data, bubbles: true, cancelable: true, composed: true }));
      }, files);
    const names = () => page.evaluate(() => document.getElementById('x').files.map(({ name }) => name).join());
    const inside = () => page.evaluate(() => document.getElementById('x').shadowRoot.activeElement?.textContent.trim());
    await show('<form id="form"><ana-file-upload id="x" label="Photos" name="photos" accept="image/png" max-size="1" multiple required></ana-file-upload></form>');
    await press('Tab');
    expect('Tab moves to the button', (await inside()) === 'Choose files');
    for (const key of ['Enter', 'Space']) {
      const chooser = page.waitForEvent('filechooser', { timeout: 10000 }).catch(() => undefined);
      await press(key);
      expect(`${key} opens the files`, Boolean(await chooser));
    }
    await page.evaluate(() => document.getElementById('form').requestSubmit());
    await page.waitForTimeout(50);
    expect('an empty one that is required stops the form', (await count('submit form')) === 0 && (await get('x', 'error')) === 'Choose a file.');
    await add([['a.png', 'image/png', 10], ['b.pdf', 'application/pdf', 10], ['c.png', 'image/png', 2000000], ['d.png', 'image/png', 10]]);
    await page.waitForTimeout(400);
    expect('only the files that fit are in it', (await names()) === 'a.png,d.png');
    const error = await get('x', 'error');
    expect('the error names every wrong file', error.includes('b.pdf') && error.includes('PNG') && error.includes('c.png') && error.includes('1 MB'));
    expect('the form gets the files', (await page.evaluate(() => new FormData(document.getElementById('form')).getAll('photos').length)) === 2);
    await press('Tab');
    expect('Tab moves to the button to take out a file', (await inside()) === 'Take out a.png');
    await press('Enter');
    await page.waitForTimeout(400);
    expect('Enter takes it out', (await names()) === 'd.png');
    expect('the focus goes to the next file', (await inside()) === 'Take out d.png');
    await press('Space');
    await page.waitForTimeout(400);
    expect('Space takes it out too', (await names()) === '');
    expect('without files, the focus goes back to the start', (await inside()) === 'Choose files');
    await press('Tab');
    expect('Tab leaves it', (await focused()) === 'after');

    await show('<ana-file-upload label="Photos" disabled></ana-file-upload>');
    await isSkipped();
  },
  'ana-quantity': async () => {
    const inside = () => page.evaluate(() => document.getElementById('x').shadowRoot.activeElement?.textContent.trim());
    await show('<form id="form"><ana-quantity id="x" label="How many" name="many" value="2" max="3"></ana-quantity></form>');
    await press('Tab');
    expect('Tab moves to one less', (await inside()) === 'One less');
    await press('Enter');
    await page.waitForTimeout(50);
    expect('Enter makes it lower', (await get('x', 'value')) === 1);
    expect('at the lowest number, the focus goes to one more', (await inside()) === 'One more');
    await press('Space');
    await press('Enter');
    await page.waitForTimeout(50);
    expect('Space and Enter make it higher', (await get('x', 'value')) === 3);
    expect('at the highest number, the focus goes to one less', (await inside()) === 'One less');
    expect('it reports each change', (await count('change x')) === 3);
    expect('the form gets the number', (await page.evaluate(() => new FormData(document.getElementById('form')).get('many'))) === '3');
    await press('Tab');
    expect('Tab leaves it', (await focused()) === 'after');

    await show('<ana-quantity id="x" label="How many" value="1" removable></ana-quantity>');
    await page.evaluate(() => document.getElementById('x').addEventListener('remove', () => window.events.push('remove x')));
    await press('Tab');
    expect('at one, there is a bin', (await inside()) === 'Take it out');
    await press('Enter');
    expect('the bin tells the page', (await count('remove x')) === 1 && (await get('x', 'value')) === 1);

    await show('<ana-quantity label="How many" disabled></ana-quantity>');
    await isSkipped();
  },
  'ana-carousel': async () => {
    const inside = () => page.evaluate(() => document.getElementById('x').shadowRoot.activeElement?.textContent.trim());
    const says = () => page.evaluate(() => document.getElementById('x').shadowRoot.querySelector('.count').textContent);
    await show(`<ana-carousel id="x" label="Row" style="display: block; width: 400px">${'<div style="height: 80px"><a href="#">Link</a></div>'.repeat(3)}</ana-carousel>`);
    await page.waitForTimeout(100);
    expect('it says where you are', (await says()) === '1 of 3');
    for (let i = 0; i < 4; i++) await press('Tab');
    expect('Tab goes past the slides to the buttons', ['Previous', 'Next'].includes(await inside()));
    await page.evaluate(() => (document.getElementById('x').shadowRoot.querySelector('.row').scrollLeft = 0));
    await page.evaluate(() => document.getElementById('x').shadowRoot.querySelector('.next').focus());
    await page.waitForTimeout(700);
    const start = parseInt(await says());
    await press('Enter');
    await page.waitForTimeout(700);
    expect('Enter goes to the next one', parseInt(await says()) === Math.min(3, start + 1));
    while (parseInt(await says()) < 3) {
      await press('Space');
      await page.waitForTimeout(700);
    }
    expect('at the end, the focus goes to the other button', (await inside()) === 'Previous');
    await press('Enter');
    await page.waitForTimeout(700);
    expect('and that one goes back', (await says()) === '2 of 3');
    await press('Tab');
    await press('Tab');
    expect('Tab leaves it', (await focused()) === 'after');
  },
  gallery: async () => {
    const at = (code) => page.evaluate(code);
    await show(`<ana-carousel id="x" variant="gallery" label="Pictures" style="display: block; width: 400px">${'<div style="height: 80px"></div>'.repeat(3)}${[1, 2, 3].map((n) => `<b slot="small-${n}">${n}</b>`).join('')}</ana-carousel>`);
    await page.waitForTimeout(100);
    await press('Tab');
    await press('Tab');
    await press('Enter');
    await page.waitForTimeout(100);
    expect('Enter makes the second picture large', await at(() => document.querySelector('#x').shadowRoot.activeElement.getAttribute('aria-current') === 'true' && document.querySelector('#x').shadowRoot.querySelector('.row').scrollLeft >= 400));
    expect('only one is the large one', await at(() => document.querySelector('#x').shadowRoot.querySelectorAll("[aria-current='true']").length === 1));
  },
  'ana-embed': async () => {
    await show('<ana-embed id="x" label="Map" site="Maps" src="about:blank"></ana-embed>');
    await press('Tab');
    expect('Tab moves to the button', (await focused()) === 'x');
    expect('nothing loads yet', await page.evaluate(() => !document.getElementById('x').shadowRoot.querySelector('iframe')));
    await press('Enter');
    await page.waitForTimeout(100);
    expect('Enter shows it', await get('x', 'open'));
    expect('the focus goes into it', await page.evaluate(() => document.getElementById('x').shadowRoot.activeElement?.localName === 'iframe'));
  },
  'ana-app-header': async () => {
    await show('<ana-app-header brand="App" context="Settings" account="Mia Chen"></ana-app-header>');
    await isSkipped();

    await show('<ana-app-header brand="App"><ana-button id="x" slot="actions">Log in</ana-button></ana-app-header>');
    await canTabThrough('x');

    await show('<ana-app-header id="x" brand="App" href="#start"></ana-app-header>');
    await press('Tab');
    expect('Tab moves to the name of the app', (await focused()) === 'x');
    await press('Enter');
    expect('Enter opens the link', (await page.evaluate(() => location.hash)) === '#start');
    await press('Tab');
    expect('Tab leaves it', (await focused()) === 'after');
  },
  'ana-button-group': async () => {
    await show('<ana-button-group label="G"><ana-button id="x">A</ana-button><ana-button id="y">B</ana-button></ana-button-group>');
    await press('Tab');
    await press('Tab');
    expect('Tab moves to the next button', (await focused()) === 'y');
  },
  'ana-checkbox': async () => {
    await show('<form id="form"><ana-checkbox id="x" label="Agree"></ana-checkbox></form>');
    await canTabThrough('x');
    await press('Space');
    expect('Space turns it on', await get('x', 'checked'));
    await press('Space');
    expect('Space turns it off', !(await get('x', 'checked')));
    expect('it reports each change', (await count('change x')) === 2);
    await press('Enter');
    expect('Enter sends the form', (await count('submit form')) === 1);

    await show('<ana-checkbox label="Agree" disabled></ana-checkbox>');
    await isSkipped();
  },
  'ana-breadcrumb': async () => {
    await show(`<ana-breadcrumb><ana-breadcrumb-item id="x" label="Shop" href="#shop"></ana-breadcrumb-item><ana-breadcrumb-item id="y" label="Paper" href="#paper"></ana-breadcrumb-item><ana-breadcrumb-item label="Notebook"></ana-breadcrumb-item></ana-breadcrumb>`);
    await press('Tab');
    expect('Tab moves to the first page', (await focused()) === 'x');
    expect('it shows a focus ring', await hasFocusRing('x'));
    await press('Tab');
    expect('Tab moves to the next page', (await focused()) === 'y');
    await press('Tab');
    expect('the page you are on is skipped', (await focused()) === 'after');
  },
  'ana-breadcrumb-item': async () => {
    await show('<ana-breadcrumb><ana-breadcrumb-item id="x" label="Shop" href="#shop"></ana-breadcrumb-item><ana-breadcrumb-item label="Paper"></ana-breadcrumb-item></ana-breadcrumb>');
    await canTabThrough('x');
    await press('Enter');
    expect('Enter opens the link', (await count('click x')) === 1);
  },
  'ana-chip': async () => {
    await show('<ana-chip id="x" label="Noor Visser"></ana-chip>');
    await page.evaluate(() => document.getElementById('x').addEventListener('close', () => window.events.push('close x')));
    await canTabThrough('x');
    await press('Enter');
    expect('Enter takes it out', (await count('close x')) === 1);
    await press('Space');
    expect('Space takes it out', (await count('close x')) === 2);
  },
  'ana-slider': async () => {
    await show('<ana-slider id="x" label="Limit" min="0" max="500" step="10" value="200"></ana-slider>');
    await canTabThrough('x');
    const value = () => get('x', 'value');
    await press('ArrowRight');
    expect('Arrow right is one step more', (await value()) === 210);
    await press('ArrowUp');
    expect('Arrow up is one step more', (await value()) === 220);
    await press('ArrowLeft');
    await press('ArrowDown');
    expect('Arrow left and arrow down are one step less', (await value()) === 200);
    expect('it reports each change', (await count('change x')) === 4);
    await press('PageUp');
    expect('Page up is a bigger step', (await value()) > 210);
    await press('PageDown');
    expect('Page down goes back', (await value()) === 200);
    await press('End');
    expect('End goes to the highest number', (await value()) === 500);
    await press('Home');
    expect('Home goes to the lowest number', (await value()) === 0);

    // Not the keyboard, but it was broken once: take the round part itself, and move it.
    const middle = () =>
      page.evaluate(() => {
        const box = document.getElementById('x').shadowRoot.querySelector('.thumb').getBoundingClientRect();
        return [box.x + box.width / 2, box.y + box.height / 2];
      });
    await show('<ana-slider id="x" label="Limit" value="50"></ana-slider>');
    const [x, y] = await middle();
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 60, y, { steps: 4 });
    const moved = await value();
    await page.waitForTimeout(400);
    expect('you can take the round part and move it', moved > 50);
    expect('it stays below the mouse', Math.abs((await middle())[0] - x - 60) < 8);
    await page.mouse.up();

    await show('<form id="form"><ana-slider id="x" label="Limit" value="30"></ana-slider></form>');
    await press('Tab');
    await press('End');
    await page.evaluate(() => document.getElementById('form').reset());
    expect('a form that you reset brings back the first number', (await value()) === 30);

    await show('<ana-slider label="Limit" disabled></ana-slider>');
    await isSkipped();
  },
  'ana-filter': async () => {
    await show('<ana-filter id="x" label="Topics"><ana-filter-option label="Design" value="a"></ana-filter-option><ana-filter-option label="People" value="b"></ana-filter-option></ana-filter>');
    const label = () => page.evaluate(() => document.getElementById('x').shadowRoot.activeElement?.value ?? document.getElementById('x').shadowRoot.activeElement?.localName);
    await press('Tab');
    expect('Tab moves to the option that shows everything', (await label()) === '');
    expect('it shows a focus ring', await hasFocusRing('x'));
    const allIsOn = () => page.evaluate(() => document.getElementById('x').shadowRoot.querySelector('input').checked);
    await press('Space');
    await page.waitForTimeout(50);
    expect('that one cannot go off by itself', (await allIsOn()) && (await get('x', 'value')).length === 0);
    await press('Tab');
    await press('Tab');
    expect('Tab moves to the next option', (await label()) === 'b');
    await press('Space');
    await page.waitForTimeout(50);
    expect('Space turns it on', (await get('x', 'value')).join() === 'b' && !(await allIsOn()));
    await press('Shift+Tab');
    await press('Shift+Tab');
    await press('Space');
    await page.waitForTimeout(50);
    expect('Space on the first one turns all the others off', (await get('x', 'value')).length === 0 && (await allIsOn()));
    expect('the focus stays there', (await label()) === '');
    await press('Tab');
    await press('Tab');
    await press('Tab');
    expect('Tab leaves it', (await focused()) === 'after');
  },
  'ana-filter-option': async () => {
    await show('<ana-filter-option label="Design" value="a"></ana-filter-option>');
    await isSkipped();
  },
  'ana-menu': async () => {
    const menuOpen = () => page.evaluate(() => document.getElementById('x').shadowRoot.querySelector('.panel').matches(':popover-open'));
    await show('<ana-menu id="x" label="Your account"><ana-menu-item id="a" label="Settings" href="#a"></ana-menu-item><ana-menu-item id="b" label="Orders" href="#b"></ana-menu-item><ana-menu-item id="c" label="Log out"></ana-menu-item></ana-menu>');
    await canTabThrough('x');
    await press('Enter');
    expect('Enter opens it', await menuOpen());
    expect('focus stays on the button', (await focused()) === 'x');
    await press('Tab');
    expect('Tab goes to the first row', (await focused()) === 'a');
    await press('ArrowDown');
    expect('Arrow down goes to the next row', (await focused()) === 'b');
    await press('ArrowUp');
    expect('Arrow up goes to the previous row', (await focused()) === 'a');
    await press('End');
    expect('End goes to the last row', (await focused()) === 'c');
    await press('Home');
    expect('Home goes to the first row', (await focused()) === 'a');
    await press('Escape');
    expect('Escape closes it', !(await menuOpen()));
    expect('Escape brings focus back to the button', (await focused()) === 'x');
    await press('ArrowDown');
    expect('Arrow down opens it', await menuOpen());
    expect('Arrow down goes to the first row', (await focused()) === 'a');
    await press('End');
    await press('Tab');
    expect('Tab after the last row leaves it', (await focused()) === 'after');
    expect('Tab after the last row closes it', !(await menuOpen()));
    await press('Shift+Tab');
    await press('Space');
    expect('Space opens it', await menuOpen());
    await press('End');
    await press('Space');
    expect('Space on a row does the action', (await count('click c')) === 1);
    expect('it closes after that', !(await menuOpen()));
    expect('focus goes back to the button', (await focused()) === 'x');
  },
  'ana-menu-item': async () => {
    await show('<ana-menu id="x" label="Your account"><ana-menu-item id="a" label="Settings" href="#menu"></ana-menu-item><ana-menu-item id="b" label="Log out"></ana-menu-item></ana-menu>');
    await press('Tab');
    await press('ArrowUp');
    expect('Arrow up opens it at the last row', (await focused()) === 'b');
    expect('it shows a focus ring', await hasFocusRing('b'));
    await press('Enter');
    expect('Enter does the action', (await count('click b')) === 1);
    await press('ArrowDown');
    await press('Enter');
    expect('Enter opens the page', (await page.evaluate(() => location.hash)) === '#menu');
  },
  'ana-nav-icon': async () => {
    await show('<ana-app-header brand="App"><ana-nav-icon id="x" slot="actions" label="Cart" icon="cart" href="#cart" count="3"></ana-nav-icon></ana-app-header>');
    await canTabThrough('x');
    expect('a screen reader hears the number', (await page.evaluate(() => document.getElementById('x').shadowRoot.activeElement.getAttribute('aria-label'))) === 'Cart, 3');
    await press('Enter');
    expect('Enter opens the page', (await page.evaluate(() => location.hash)) === '#cart');
    await show('<ana-app-header brand="App"><ana-nav-icon id="x" slot="actions" label="Notifications" icon="notifications"></ana-nav-icon></ana-app-header>');
    await press('Tab');
    await press('Space');
    expect('Space does the action', (await count('click x')) === 1);
  },
  'ana-nav-item': async () => {
    await show('<ana-app-header brand="App"><ana-nav-item id="x" slot="links" label="Projects" href="#projects" here></ana-nav-item></ana-app-header>');
    await canTabThrough('x');
    await press('Enter');
    expect('Enter opens the page', (await page.evaluate(() => location.hash)) === '#projects');
  },
  'ana-sidebar-item': async () => {
    await show('<ana-sidebar brand="App"><ana-sidebar-item id="x" label="Files" href="#files" here></ana-sidebar-item></ana-sidebar>');
    await canTabThrough('x');
    await press('Enter');
    expect('Enter opens the page', (await page.evaluate(() => location.hash)) === '#files');
    expect('a screen reader hears where you are', (await page.evaluate(() => document.getElementById('x').shadowRoot.activeElement.getAttribute('aria-current'))) === 'page');
  },
  'ana-sidebar': async () => {
    const size = page.viewportSize();
    const sidebar =
      '<ana-sidebar id="x" brand="App" href="#start"><ana-sidebar-item id="one" label="One" href="#one"></ana-sidebar-item><ana-sidebar-group label="More"><ana-sidebar-item id="two" label="Two" href="#two"></ana-sidebar-item></ana-sidebar-group><ana-button id="last" slot="end">Last</ana-button></ana-sidebar>';
    const inside = () => page.evaluate(() => document.getElementById('x').shadowRoot.activeElement?.localName);
    const isMenuOpen = () => page.evaluate(() => document.getElementById('x').shadowRoot.querySelector('ana-drawer')?.open);
    await show(sidebar);
    const order = [];
    for (let i = 0; i < 5; i++) {
      await press('Tab');
      order.push(await focused());
    }
    expect('Tab goes to the name, the links and the end', order.join() === 'x,one,two,last,after');

    await page.setViewportSize({ width: 390, height: 700 });
    await show(sidebar);
    await press('Tab');
    expect('on a phone, Tab goes to the name', (await inside()) === 'a');
    await press('Tab');
    expect('and then to the button of the menu', (await inside()) === 'ana-button');
    await press('Tab');
    expect('and then out of it, because the links are in the menu', (await focused()) === 'after');
    await press('Shift+Tab');
    for (const key of ['Enter', 'Space']) {
      await press(key);
      await page.waitForTimeout(50);
      expect(`${key} opens the menu`, await isMenuOpen());
      await press('Tab');
      expect('Tab goes to the first link in it', (await focused()) === 'one');
      await press('Escape');
      await page.waitForTimeout(50);
      expect('Escape closes the menu', !(await isMenuOpen()));
      expect('the focus goes back to its button', (await inside()) === 'ana-button');
    }
    await press('Enter');
    await page.waitForTimeout(50);
    await press('Tab');
    await press('Tab');
    await press('Enter');
    await page.waitForTimeout(50);
    expect('Enter on a link opens the page and closes the menu', (await page.evaluate(() => location.hash)) === '#two' && !(await isMenuOpen()));

    await press('Enter');
    await page.waitForTimeout(50);
    await page.setViewportSize(size);
    await page.waitForTimeout(100);
    expect('on a larger screen, the links are on the page again', (await isMenuOpen()) === undefined && (await page.evaluate(() => document.documentElement.style.overflow !== 'hidden')));
  },
  'ana-modal': async () => dialogTest('ana-modal'),
  'ana-drawer': async () => dialogTest('ana-drawer'),
  'ana-stepper': async () => {
    const steps = '<ana-step label="One"></ana-step><ana-step label="Two"></ana-step><ana-step label="Three"></ana-step>';
    await show(`<ana-stepper id="x" label="Order" current="3" style="width: 640px">${steps}</ana-stepper>`);
    await isSkipped();
    await show(`<ana-stepper id="x" label="Order" current="3" can-go-back style="width: 640px">${steps}</ana-stepper>`);
    await page.evaluate(() => document.getElementById('x').addEventListener('back', ({ detail }) => (window.wentTo = detail)));
    const now = () => page.evaluate(() => document.getElementById('x').shadowRoot.activeElement?.querySelector('.name span')?.textContent);
    await press('Tab');
    expect('Tab moves to the first step that is done', (await now()) === 'One');
    expect('it shows a focus ring', await hasFocusRing('x'));
    await press('Tab');
    expect('Tab moves to the next one', (await now()) === 'Two');
    await press('Enter');
    expect('Enter goes back to that step', (await page.evaluate(() => window.wentTo)) === 2);
    await press('Tab');
    expect('the step that you are in is skipped', (await focused()) === 'after');
    await show(`<ana-stepper label="Order" current="3" can-go-back style="width: 320px">${steps}</ana-stepper>`);
    await page.waitForTimeout(50);
    await isSkipped();
  },
  'ana-checkbox-group': async () => {
    await show('<form id="form"><ana-checkbox-group id="x" label="Pick" required><ana-checkbox id="a" name="n" value="a" label="A"></ana-checkbox><ana-checkbox id="b" name="n" value="b" label="B"></ana-checkbox></ana-checkbox-group></form>');
    await press('Tab');
    expect('Tab moves to the first checkbox', (await focused()) === 'a');
    await press('Enter');
    await page.waitForTimeout(50);
    expect('without a choice, the form stops', (await count('submit form')) === 0 && (await get('x', 'error')) === 'Choose at least one.');
    expect('and the focus stays on the first one', (await focused()) === 'a');
    await press('Tab');
    expect('Tab moves to the next one', (await focused()) === 'b');
    await press('Space');
    await page.waitForTimeout(50);
    expect('one is enough, and the error goes away', (await get('x', 'error')) === '');
    await press('Enter');
    expect('Enter sends the form', (await count('submit form')) === 1);
    await press('Tab');
    expect('Tab leaves it', (await focused()) === 'after');
  },
  'ana-radio-group': async () => {
    // Not a key, but it went wrong before: the first option is above the screen, and someone presses the last one.
    await show('<ana-radio-group id="x" label="Pick" value="a"><ana-radio value="a" label="A"></ana-radio><ana-radio value="b" label="B"></ana-radio><ana-radio value="c" label="C"></ana-radio></ana-radio-group><div id="space" style="height: 3000px"></div>');
    const place = await page.evaluate(() => {
      const last = document.getElementById('x').shadowRoot.querySelector('#label-2');
      scrollTo(0, last.getBoundingClientRect().top - 4);
      const { x, y } = last.getBoundingClientRect();
      return [x + 4, y + 8];
    });
    await page.mouse.move(...place);
    await page.mouse.down();
    await page.waitForTimeout(50);
    await page.mouse.up();
    expect('a press chooses the option, also if the first one is not on the screen', (await get('x', 'value')) === 'c');
    const options = '<ana-radio value="a" label="A"></ana-radio><ana-radio value="b" label="B"></ana-radio><ana-radio value="c" label="C"></ana-radio>';
    await show(`<form id="form"><ana-radio-group id="x" label="Pick" value="b">${options}</ana-radio-group></form>`);
    await canTabThrough('x');
    await press('ArrowDown');
    expect('Arrow down chooses the next option', (await get('x', 'value')) === 'c');
    await press('ArrowLeft');
    expect('Arrow left chooses the previous option', (await get('x', 'value')) === 'b');
    await press('ArrowRight');
    await press('ArrowUp');
    expect('Arrow right and Arrow up do the same', (await get('x', 'value')) === 'b');
    expect('it reports each change', (await count('change x')) === 4);
    await press('Enter');
    expect('Enter sends the form', (await count('submit form')) === 1);

    await show(`<ana-radio-group id="x" label="Pick">${options}</ana-radio-group>`);
    await press('Tab');
    expect('nothing is chosen yet', (await get('x', 'value')) === '');
    await press('Space');
    expect('Space chooses the first option', (await get('x', 'value')) === 'a');

    await show(`<ana-radio-group id="x" label="Pick" value="a" variant="card">${options}</ana-radio-group>`);
    await canTabThrough('x');
    await press('ArrowDown');
    expect('as cards, the keys do the same', (await get('x', 'value')) === 'b');

    await show(`<ana-radio-group id="x" label="Pick" value="a" variant="tile">${options}</ana-radio-group>`);
    await canTabThrough('x');
    await press('ArrowRight');
    expect('as small cards, the keys do the same', (await get('x', 'value')) === 'b');

    await show(`<ana-radio-group label="Pick" disabled>${options}</ana-radio-group>`);
    await isSkipped();
  },
  'ana-radio': async () => {
    await show(
      '<ana-radio-group id="x" label="Pick" value="a"><ana-radio value="a" label="A"></ana-radio><ana-radio value="b" label="B" disabled></ana-radio><ana-radio value="c" label="C"></ana-radio></ana-radio-group>',
    );
    await press('Tab');
    await press('ArrowDown');
    expect('a disabled option is skipped', (await get('x', 'value')) === 'c');
  },
  'ana-switch': async () => {
    await show('<ana-switch id="x" label="Updates"></ana-switch>');
    await canTabThrough('x');
    await press('Space');
    expect('Space turns it on', await get('x', 'checked'));
    await press('Enter');
    expect('Enter turns it off', !(await get('x', 'checked')));
    expect('it reports each change', (await count('change x')) === 2);

    await show('<ana-switch id="x" label="Updates" help="Every Monday."></ana-switch>');
    await canTabThrough('x');

    await show('<ana-switch label="Updates" disabled></ana-switch>');
    await isSkipped();
  },
  'ana-text-field': async () => {
    await show('<form id="form"><ana-text-field id="x" label="Name"></ana-text-field></form>');
    await canTabThrough('x');
    await page.keyboard.type('Robin');
    expect('you can type in it', (await get('x', 'value')) === 'Robin');
    await press('Enter');
    expect('Enter sends the form', (await count('submit form')) === 1);

    await show('<ana-text-field label="Name" disabled></ana-text-field>');
    await isSkipped();

    const inputType = () => page.evaluate(() => document.getElementById('x').shadowRoot.querySelector('input').type);
    await show('<ana-text-field id="x" label="Password" type="password"></ana-text-field>');
    await press('Tab');
    await press('Tab');
    expect('Tab goes to the show button', (await focused()) === 'x' && (await hasFocusRing('x')));
    await press('Enter');
    expect('Enter shows the password', (await inputType()) === 'text');
    await press('Space');
    expect('Space hides the password', (await inputType()) === 'password');
    await press('Tab');
    expect('Tab leaves the field', (await focused()) === 'after');

    await show('<ana-text-field label="Password" type="password" disabled></ana-text-field>');
    await isSkipped();

    // What a field checks by itself.
    await show('<form id="form"><ana-text-field id="x" label="Email" type="email"></ana-text-field><ana-text-field id="y" label="Password" type="password" min-length="8"></ana-text-field></form>');
    await press('Tab');
    await page.keyboard.type('robin@');
    expect('it does not complain while you type', (await get('x', 'error')) === '');
    await press('Enter');
    await page.waitForTimeout(50);
    expect('half an address stops the form', (await count('submit form')) === 0 && (await get('x', 'error')).includes('full email address'));
    await page.keyboard.type('example.com');
    await page.waitForTimeout(50);
    expect('the error goes away when it is right', (await get('x', 'error')) === '');
    await press('Tab');
    await page.keyboard.type('short');
    await press('Enter');
    await page.waitForTimeout(50);
    expect('a short password stops the form', (await count('submit form')) === 0 && (await get('y', 'error')).includes('8 characters'));
    await page.keyboard.type('enough');
    await press('Enter');
    expect('the form goes when both are right', (await count('submit form')) === 1);

    // An amount.
    const text = () => page.evaluate(() => document.getElementById('x').shadowRoot.querySelector('input').value);
    await show('<form id="form"><ana-text-field type="amount" id="x" label="Total" name="total"></ana-text-field></form>');
    await canTabThrough('x');
    await page.keyboard.type('12,5');
    expect('the value is an amount while you type', (await get('x', 'value')) === '12.50');
    expect('the text stays as you type it', (await text()) === '12,5');
    await press('Tab');
    expect('leaving it writes the amount in full', (await text()) === '12.50');
    expect('leaving it gives one change', (await count('change x')) === 1);
    await press('Shift+Tab');
    await press('Enter');
    expect('Enter sends the form', (await count('submit form')) === 1);
    expect('the form gets the amount', (await page.evaluate(() => new FormData(document.getElementById('form')).get('total'))) === '12.50');

    const amounts = { 5: '5.00', '.5': '0.50', '007': '7.00', '€ 1.250,00': '1250.00', '1,250.5': '1250.50', '1.250.000': '1250000.00' };
    for (const [typed, value] of Object.entries(amounts)) {
      await show('<ana-text-field type="amount" id="x" label="Total"></ana-text-field>');
      await press('Tab');
      await page.keyboard.type(typed);
      expect(`${typed} is ${value}`, (await get('x', 'value')) === value);
    }
    // Not an amount, or it can mean two things.
    for (const typed of ['ten', '-5', '1.250', '1,2,3', '12.345', '.', '€']) {
      await show('<form id="form"><ana-text-field type="amount" id="x" label="Total"></ana-text-field></form>');
      await press('Tab');
      await page.keyboard.type(typed);
      await press('Enter');
      await page.waitForTimeout(50);
      expect(`${typed} stops the form`, (await count('submit form')) === 0 && (await get('x', 'value')) === '');
      expect(`${typed} shows an error and stays in the field`, (await get('x', 'error')).startsWith('Write only') && (await text()) === typed);
    }
    await press('Backspace');
    await page.waitForTimeout(50);
    expect('the error goes away when it is empty', (await get('x', 'error')) === '');

    await show('<ana-text-field type="amount" id="x" label="Total" currency="JPY"></ana-text-field>');
    await press('Tab');
    await page.keyboard.type('3,200');
    expect('a currency without decimals works', (await get('x', 'value')) === '3200');

    await show('<form id="form"><ana-text-field type="amount" id="x" label="Total" value="8"></ana-text-field></form>');
    expect('a value from the page is written in full', (await text()) === '8.00');
    await press('Tab');
    await page.keyboard.type('ten');
    await page.evaluate(() => document.getElementById('form').reset());
    await page.waitForTimeout(50);
    expect('a reset gives the first amount back', (await text()) === '8.00' && (await get('x', 'value')) === '8');

    await show('<ana-text-field type="amount" label="Total" disabled></ana-text-field>');
    await isSkipped();
  },
  required: async () => {
    await show('<form id="form"><ana-text-field id="x" label="Name" required></ana-text-field><ana-checkbox id="y" label="Agree" required></ana-checkbox></form>');
    await press('Tab');
    await press('Enter');
    await page.waitForTimeout(50);
    expect('an empty required field stops the form', (await count('submit form')) === 0);
    expect('the error is below the field', (await get('x', 'error')) === 'Fill in this field.');
    expect('the focus stays on the first field that is wrong', (await focused()) === 'x');
    await page.keyboard.type('Robin');
    await page.waitForTimeout(50);
    expect('the error goes away when it is filled in', (await get('x', 'error')) === '');
    await press('Enter');
    await page.waitForTimeout(50);
    expect('then the next field that is wrong gets the focus', (await focused()) === 'y');
    await press('Space');
    await press('Enter');
    expect('then the form is sent', (await count('submit form')) === 1);
  },
  'ana-link-card': async () => {
    await show('<ana-card style="width: 300px"><h2 slot="heading"><a class="ana-link ana-link-card" id="x" href="#x">Title</a></h2><p id="text">Text</p><ana-button slot="actions" id="y">Save</ana-button></ana-card>');
    await press('Tab');
    expect('Tab moves to the link', (await focused()) === 'x');
    expect('the ring is around the whole card', await page.evaluate(() => getComputedStyle(document.getElementById('x'), '::after').outlineStyle === 'solid'));
    await press('Tab');
    expect('the next Tab goes to the button', (await focused()) === 'y');
    await press('Tab');
    expect('Tab leaves the card', (await focused()) === 'after');
    const middle = await page.evaluate(() => {
      const { x, y, width, height } = document.getElementById('text').getBoundingClientRect();
      return [x + width / 2, y + height / 2];
    });
    await page.mouse.click(...middle);
    expect('you can press all of the card', (await count('click x')) === 1);
    await page.click('#y');
    expect('a button on the card still works', (await count('click y')) === 1 && (await count('click x')) === 1);
  },
  'ana-search': async () => {
    const results = '<ana-search-result label="One" href="#one"></ana-search-result><ana-search-result label="Two" href="#two"></ana-search-result>';
    await show(`<form id="form"><ana-search id="x" label="Search" name="q" style="width: 300px">${results}</ana-search></form>`);
    const on = () => page.evaluate(() => document.getElementById('x').shadowRoot.querySelector('[aria-selected="true"]')?.id ?? '');
    const shows = () => page.evaluate(() => document.getElementById('x').shadowRoot.querySelector('.panel').matches(':popover-open'));
    await press('Tab');
    expect('Tab moves to the field', (await focused()) === 'x');
    await page.waitForTimeout(30);
    expect('the results show', await shows());
    await press('ArrowDown');
    await press('ArrowDown');
    await page.waitForTimeout(30);
    expect('Arrow down goes to the next result', (await on()) === 'result-1');
    await press('ArrowDown');
    await page.waitForTimeout(30);
    expect('after the last result comes the first', (await on()) === 'result-0');
    expect('the focus stays in the field', await page.evaluate(() => document.getElementById('x').shadowRoot.activeElement.localName === 'input'));
    await press('Enter');
    await page.waitForTimeout(30);
    expect('Enter opens the result', (await page.evaluate(() => location.hash)) === '#one' && (await count('submit form')) === 0);
    await page.keyboard.type('Tw');
    await page.waitForTimeout(30);
    expect('typing goes on in the field', (await get('x', 'value')) === 'Tw');
    await press('Escape');
    await page.waitForTimeout(30);
    expect('Escape closes the results', !(await shows()) && (await get('x', 'value')) === 'Tw');
    await press('Enter');
    expect('Enter without a result sends the form', (await count('submit form')) === 1);
    await press('Tab');
    expect('Tab goes to the button that clears it', await page.evaluate(() => document.getElementById('x').shadowRoot.activeElement.className === 'clear'));
    await press('Tab');
    expect('Tab leaves it', (await focused()) === 'after');
    await press('Shift+Tab');
    await press('Shift+Tab');
    await press('Escape');
    await page.waitForTimeout(30);
    await press('Escape');
    expect('the next Escape clears the field', (await get('x', 'value')) === '');

    await show(`<ana-search id="x" label="Search" style="width: 36px; margin-left: 300px">${results}</ana-search>`);
    const inside = () => page.evaluate(() => document.getElementById('x').shadowRoot.activeElement?.localName + (document.getElementById('x').shadowRoot.activeElement?.className ?? ''));
    await press('Tab');
    expect('without room, Tab moves to the icon', (await inside()) === 'buttonopener');
    await press('Enter');
    await page.waitForTimeout(30);
    expect('Enter opens the bar', (await inside()) === 'input');
    await press('Escape');
    await page.waitForTimeout(30);
    await press('Escape');
    await page.waitForTimeout(30);
    expect('Escape closes the bar, and goes back to the icon', (await inside()) === 'buttonopener');
    // The bar opens with a movement. It has to get the focus and stay open.
    await page.waitForTimeout(300);
    await press('Enter');
    await page.waitForTimeout(400);
    expect('the bar stays open', (await inside()) === 'input');
  },
  'ana-select': async () => {
    const list = '<option value="a">A</option><option value="b">B</option><option value="c">C</option>';
    await show(`<form id="form"><ana-select id="x" label="Pick">${list}</ana-select></form>`);
    expect('without a value, the first option counts', (await get('x', 'value')) === 'a');
    await canTabThrough('x');
    await press('ArrowDown');
    expect('Arrow down chooses the next option', (await get('x', 'value')) === 'b');
    expect('it fires change', (await count('change x')) === 1);
    await press('ArrowUp');
    expect('Arrow up chooses the previous option', (await get('x', 'value')) === 'a');

    await show(`<form id="form"><ana-select id="x" label="Pick" required><option value="">Choose</option>${list}</ana-select></form>`);
    await page.evaluate(() => document.getElementById('form').requestSubmit());
    await page.waitForTimeout(50);
    expect('an empty required select stops the form', (await count('submit form')) === 0 && (await get('x', 'error')) !== '');

    await show(`<ana-select label="Pick" disabled>${list}</ana-select>`);
    await isSkipped();
  },
  'ana-tabs': async () => {
    await show(`<ana-tabs id="x" label="Views"><ana-tab id="a" label="One"><a href="#" id="link">Read</a></ana-tab>
      <ana-tab id="b" label="Two"><p>Text</p></ana-tab><ana-tab id="c" label="Three"><p>Text</p></ana-tab></ana-tabs>`);
    const open = async (id) => (await page.waitForTimeout(30), page.evaluate(() => [...document.querySelectorAll('ana-tab[open]')].map((tab) => tab.id).join())).then((now) => now === id);
    expect('the first tab is open', await open('a'));
    await press('Tab');
    expect('Tab moves to the open tab', (await focused()) === 'x');
    expect('it shows a focus ring', await hasFocusRing('x'));
    await press('Tab');
    expect('Tab goes to the link in the view', (await focused()) === 'link');
    await press('Shift+Tab');
    await press('ArrowRight');
    expect('Arrow right opens the next tab', await open('b'));
    expect('it fires change', (await count('change x')) === 1);
    await press('End');
    expect('End opens the last tab', await open('c'));
    await press('ArrowRight');
    expect('after the last tab comes the first', await open('a'));
    await press('ArrowLeft');
    expect('before the first tab comes the last', await open('c'));
    await press('Home');
    expect('Home opens the first tab', await open('a'));
    await press('End');
    await press('Tab');
    expect('Tab leaves the row, past the other tabs', (await focused()) === 'after');
  },
  'ana-tab': async () => {
    await show('<ana-tabs id="x" label="Views"><ana-tab label="One"><a href="#" id="link">Read</a></ana-tab><ana-tab label="Two"><a href="#">No</a></ana-tab></ana-tabs>');
    await press('Tab');
    await press('Tab');
    expect('Tab goes to the link in the open view', (await focused()) === 'link');
    await press('Tab');
    expect('Tab skips the views that are closed', (await focused()) === 'after');
  },
  'ana-text-area': async () => {
    await show('<form id="form"><ana-text-area id="x" label="Why"></ana-text-area></form>');
    await canTabThrough('x');
    await page.keyboard.type('One');
    await press('Enter');
    await page.keyboard.type('Two');
    expect('Enter starts a new line', (await get('x', 'value')) === 'One\nTwo');
    expect('Enter does not send the form', (await count('submit form')) === 0);

    await show('<ana-text-area label="Why" disabled></ana-text-area>');
    await isSkipped();
  },
  'ana-prompt': async () => {
    await show('<form id="form"><ana-prompt id="x" label="Ask" name="q"></ana-prompt></form>');
    await page.evaluate(() => document.getElementById('x').addEventListener('cancel', () => window.events.push('cancel')));
    const inside = () => page.evaluate(() => document.getElementById('x').shadowRoot.activeElement?.localName);
    const ring = (selector) => page.evaluate((s) => getComputedStyle(document.getElementById('x').shadowRoot.querySelector(s)).outlineStyle !== 'none', selector);
    const set = async (values) => {
      await page.evaluate((all) => Object.assign(document.getElementById('x'), all), values);
      await page.waitForTimeout(50);
    };
    const sent = () => count('submit form');
    await press('Tab');
    expect('Tab moves to the text', (await inside()) === 'textarea');
    expect('it shows a focus ring', await ring('.box'));
    await press('Enter');
    expect('Enter without text sends nothing', (await sent()) === 0);
    await page.keyboard.type('One');
    await press('Shift+Enter');
    await page.keyboard.type('Two');
    expect('Shift + Enter starts a new line', (await get('x', 'value')) === 'One\nTwo' && (await sent()) === 0);
    expect('the form has the text', await page.evaluate(() => new FormData(document.getElementById('form')).get('q')?.replace('\r', '') === 'One\nTwo'));
    await press('Escape');
    expect('Escape does nothing if nothing is running', (await count('cancel')) === 0);
    await press('Enter');
    expect('Enter sends the form', (await sent()) === 1);
    expect('the text stays until the page takes it away', (await get('x', 'value')) === 'One\nTwo');
    await press('Tab');
    expect('Tab goes to the button', (await inside()) === 'ana-button');
    expect('only the button shows a focus ring', !(await ring('.box')));
    await press('Enter');
    await press('Space');
    expect('Enter and Space on the button send the form', (await sent()) === 3);

    await set({ loading: true });
    expect('the focus stays on the button', (await inside()) === 'ana-button');
    await press('Enter');
    expect('Enter on the button stops it', (await count('cancel')) === 1);
    await press('Shift+Tab');
    await press('Enter');
    expect('Enter in the text sends nothing while it is busy', (await sent()) === 3 && (await get('x', 'value')) === 'One\nTwo');
    await press('Escape');
    expect('Escape stops it', (await count('cancel')) === 2 && (await inside()) === 'textarea');

    await set({ loading: false });
    await page.evaluate(() => document.getElementById('form').addEventListener('submit', () => (document.getElementById('x').loading = true), { once: true }));
    await page.locator('#x ana-button').dblclick();
    expect('a double click sends and does not stop', (await sent()) === 4 && (await count('cancel')) === 2);
    expect('the focus stays in the text after a click', (await inside()) === 'textarea');
    await press('Tab');
    await press('Tab');
    expect('Tab leaves it', (await focused()) === 'after');

    await show('<ana-modal id="modal" heading="Ask"><form><ana-prompt id="x" label="Ask" loading></ana-prompt></form></ana-modal>');
    await page.evaluate(() => (document.getElementById('modal').open = true));
    await page.waitForTimeout(50);
    await page.evaluate(() => document.getElementById('x').focus());
    await press('Escape');
    await page.waitForTimeout(50);
    expect('Escape leaves the modal around it open while it is busy', await get('modal', 'open'));

    await show('<form><ana-prompt label="Ask" disabled></ana-prompt></form>');
    await isSkipped();
  },
  'ana-accordion': async () => {
    await show(`<ana-accordion><ana-accordion-item id="x"><h3 slot="heading">One</h3><a href="#" id="link">Read</a></ana-accordion-item>
      <ana-accordion-item id="y"><h3 slot="heading">Two</h3><p>Text</p></ana-accordion-item></ana-accordion>`);
    await press('Tab');
    await press('Tab');
    expect('Tab skips what is in a closed item', (await focused()) === 'y');
    await press('Enter');
    await press('Shift+Tab');
    await press('Enter');
    expect('two items can be open at the same time', (await get('x', 'open')) && (await get('y', 'open')));
    // The browser first has to draw the content.
    await page.waitForTimeout(50);
    await press('Tab');
    expect('Tab goes to the link in an open item', (await focused()) === 'link');
  },
  'ana-accordion-item': async () => {
    await show('<ana-accordion><ana-accordion-item id="x"><h3 slot="heading">One</h3><p>Text</p></ana-accordion-item></ana-accordion>');
    await canTabThrough('x');
    await press('Enter');
    expect('Enter opens the item', (await get('x', 'open')) === true);
    expect('focus stays on the title', (await focused()) === 'x');
    await press('Space');
    expect('Space closes the item', (await get('x', 'open')) === false);
  },
  'ana-bento': async () => {
    const tile = (id) => `<ana-card><h2 slot="heading"><a class="ana-link ana-link-card" id="${id}" href="#${id}">Title</a></h2></ana-card>`;
    await show(`<ana-bento layout="end">${['x', 'y', 'z', 'w'].map(tile).join('')}</ana-bento>`);
    for (const id of ['x', 'y', 'z', 'w']) {
      await press('Tab');
      expect(`Tab goes through the tiles in the order of the page, now to ${id}`, (await focused()) === id);
    }
    await press('Tab');
    expect('Tab leaves it', (await focused()) === 'after');
  },
  'ana-timeline': async () => {
    await show('<ana-timeline><ana-timeline-item id="x" time="10:42" heading="News" href="#x"></ana-timeline-item><ana-timeline-item time="09:15" heading="No link"></ana-timeline-item><ana-timeline-item id="y" time="Monday" heading="More" href="#y"></ana-timeline-item></ana-timeline>');
    await press('Tab');
    expect('Tab moves to the first link', (await focused()) === 'x');
    await press('Tab');
    expect('Tab skips an item without a link', (await focused()) === 'y');
    await press('Tab');
    expect('Tab leaves it', (await focused()) === 'after');
  },
  'ana-timeline-item': async () => {
    await show('<ana-timeline><ana-timeline-item id="x" time="10:42" heading="News" href="#news"></ana-timeline-item></ana-timeline>');
    await press('Tab');
    expect('Tab moves to it', (await focused()) === 'x');
    const ring = await page.evaluate(() => getComputedStyle(document.getElementById('x').shadowRoot.activeElement, '::after').outlineStyle);
    expect('it shows a focus ring around all of it', ring === 'solid');
    await press('Enter');
    expect('Enter opens the link', (await page.evaluate(() => location.hash)) === '#news');
  },
  'ana-table': async () => {
    const rows = '<thead><tr><th scope="col"><ana-table-sort id="s" label="Name"></ana-table-sort></th><th scope="col">Role</th></tr></thead><tbody><tr><th scope="row">Mia</th><td><ana-button id="b">Change</ana-button></td></tr></tbody>';
    await show(`<ana-table id="x" label="People"><table>${rows}</table></ana-table>`);
    await press('Tab');
    expect('Tab moves to a title you can sort by', (await focused()) === 's');
    await press('Tab');
    expect('Tab moves to the button in a row', (await focused()) === 'b');
    await press('Tab');
    expect('Tab leaves it', (await focused()) === 'after');

    await show('<ana-table id="x" label="Numbers" narrow="scroll" style="width: 200px"><table style="width: 900px"><thead><tr><th>Page</th><th>May</th></tr></thead><tbody><tr><th>Shop</th><td>12</td></tr></tbody></table></ana-table>');
    await press('Tab');
    expect('Tab stops at a table that is too wide', (await focused()) === 'x');
    expect('it shows a focus ring', await hasFocusRing('x'));
    await press('ArrowRight');
    await page.waitForTimeout(300);
    expect('Arrow right scrolls it', await page.evaluate(() => document.getElementById('x').shadowRoot.querySelector('.scroll').scrollLeft > 0));
  },
  'ana-table-sort': async () => {
    await show('<ana-table label="People"><table><thead><tr><th scope="col"><ana-table-sort id="x" label="Name"></ana-table-sort></th><th scope="col"><ana-table-sort id="y" label="Date" direction="ascending"></ana-table-sort></th></tr></thead><tbody><tr><th scope="row">Mia</th><td>Today</td></tr></tbody></table></ana-table>');
    await press('Tab');
    expect('Tab moves to it', (await focused()) === 'x');
    expect('it shows a focus ring', await hasFocusRing('x'));
    await press('Enter');
    expect('Enter sorts', (await get('x', 'direction')) === 'ascending');
    expect('the other column is not sorted anymore', (await get('y', 'direction')) === 'none');
    await press('Space');
    expect('Space turns the order around', (await get('x', 'direction')) === 'descending');
  },
  'ana-toast': async () => {
    await show('<ana-button id="opener">Save</ana-button><ana-toast id="x">Saved. <ana-button id="undo" slot="actions" variant="text" size="sm">Undo</ana-button></ana-toast>');
    await press('Tab');
    await page.evaluate(() => (document.getElementById('x').open = true));
    await page.waitForTimeout(50);
    expect('focus stays where it was', (await focused()) === 'opener');
    expect('a screen reader hears it', (await page.evaluate(() => document.getElementById('x').shadowRoot.querySelector('[role=status]').textContent)) === 'Saved.');
    await press('Tab');
    expect('Tab moves to the button in it', (await focused()) === 'undo');
    await press('Tab');
    expect('Tab moves to the cross', (await focused()) === 'x');
    expect('the cross shows a focus ring', await hasFocusRing('x'));
    await press('Escape');
    await page.waitForTimeout(50);
    expect('Escape closes it', !(await get('x', 'open')));
    expect('focus goes back', (await focused()) === 'opener');
    await page.evaluate(() => (document.getElementById('x').open = true));
    await page.waitForTimeout(50);
    await press('Tab');
    await press('Tab');
    await press('Enter');
    await page.waitForTimeout(50);
    expect('Enter on the cross closes it', !(await get('x', 'open')));
  },
  'ana-toggletip': async () => {
    await show('<ana-toggletip id="x" label="About storage">Photos count. <a href="#" id="link">Read more</a></ana-toggletip>');
    await canTabThrough('x');
    await press('Enter');
    expect('Enter opens the text', await isOpen('x'));
    expect('focus stays on the button', (await focused()) === 'x');
    await press('Tab');
    expect('Tab goes to the link in the text', (await focused()) === 'link');
    await press('Escape');
    expect('Escape closes the text', !(await isOpen('x')));
    expect('Escape brings focus back to the button', (await focused()) === 'x');
    await press('Space');
    expect('Space opens the text', await isOpen('x'));
    await press('Space');
    expect('Space closes the text', !(await isOpen('x')));
  },
  'ana-tooltip': async () => {
    await show('<ana-tooltip id="x" text="Hint"><ana-button id="y">Share</ana-button></ana-tooltip>');
    await press('Tab');
    expect('Tab opens the hint', await isOpen('x'));
    expect('focus is on the control, not on the hint', (await focused()) === 'y');
    await press('Escape');
    expect('Escape closes the hint', !(await isOpen('x')));
    expect('Escape keeps focus on the control', (await focused()) === 'y');
    await press('Shift+Tab');
    await press('Tab');
    expect('the hint opens again', await isOpen('x'));
    await press('Tab');
    expect('the hint closes when you leave', !(await isOpen('x')));
  },
};
// One fieldset turns off everything in it, and on again.
tests.fieldset = async () => {
  const options = '<option value="a">A</option>';
  await show(`<form><fieldset id="all" disabled>
    <ana-button>Save</ana-button><ana-text-field label="Name"></ana-text-field><ana-text-field label="Secret" type="password"></ana-text-field>
    <ana-text-area label="Text"></ana-text-area><ana-checkbox label="Yes"></ana-checkbox><ana-switch label="On"></ana-switch>
    <ana-radio-group label="One"><ana-radio label="A" value="a"></ana-radio></ana-radio-group><ana-select label="Land">${options}</ana-select>
    <ana-slider label="Size"></ana-slider><ana-quantity label="Many" value="2"></ana-quantity><ana-file-upload label="File"></ana-file-upload>
    <ana-filter label="Kind"><ana-filter-option label="A" value="a"></ana-filter-option></ana-filter><ana-search label="Find"></ana-search><ana-prompt label="Ask"></ana-prompt>
  </fieldset></form>`);
  // Every control inside, also in a component inside a component.
  const states = () =>
    page.evaluate(() => {
      const inside = (root) => [...root.querySelectorAll('*')].flatMap((one) => [...(one.shadowRoot ? inside(one.shadowRoot) : []), ...(one.matches('button, input, select, textarea') ? [one] : [])]);
      return [...document.querySelectorAll('#all > *')].map((part) => [part.localName, inside(part.shadowRoot).map((one) => one.matches(':disabled'))]);
    });
  for (const [name, all] of await states()) expect(`${name} is off in a disabled fieldset`, all.length > 0 && all.every(Boolean));
  await isSkipped();
  await page.evaluate(() => (document.getElementById('all').disabled = false));
  await page.waitForTimeout(100);
  for (const [name, all] of await states()) expect(`${name} is on again`, !all.every(Boolean));
  await page.evaluate(() => (document.querySelector('ana-checkbox').disabled = true));
  await page.waitForTimeout(100);
  expect('its own disabled still works', (await states()).find(([name]) => name === 'ana-checkbox')[1][0]);
};
// The words of a component follow the nearest `lang`, also while the page is open.
tests.language = async () => {
  await show(`<div id="part" lang="nl-BE"><form>
    <ana-text-field id="name" label="Naam" required></ana-text-field><ana-text-field id="day" label="Dag" type="date" min="2027-01-12" value="2027-01-01"></ana-text-field>
    <ana-text-field id="price" label="Prijs" type="amount" value="veel"></ana-text-field><ana-select id="skip" label="Land" optional></ana-select>
    <ana-file-upload id="file" label="Foto"></ana-file-upload>
  </form><ana-modal id="modal" heading="Titel"></ana-modal><ana-filter id="filter" label="Soort"></ana-filter></div><ana-filter id="outside" label="Kind"></ana-filter>`);
  await page.evaluate(() => document.querySelector('form').requestSubmit());
  const says = async (what, ids) => {
    await page.waitForTimeout(100);
    for (const [id, text] of Object.entries(ids)) {
      const found = await page.evaluate((i) => document.getElementById(i).shadowRoot.textContent, id);
      expect(`${what}: ${id} says "${text}"`, found.includes(text));
    }
  };
  await says('nl-BE', { name: 'Vul dit veld in.', day: 'Kies 12 januari 2027 of later.', price: 'zoals 1250,50', skip: 'Optioneel', file: 'Kies een bestand', modal: 'Sluiten', filter: 'Alles', outside: 'All' });
  await page.evaluate(() => (document.getElementById('part').lang = 'en'));
  await says('en', { name: 'Fill in this field.', day: 'Choose 12 January 2027 or later.', price: 'like 1250.50', skip: 'Optional', file: 'Choose a file', modal: 'Close', filter: 'All' });
  await page.evaluate(() => (document.getElementById('part').lang = 'fr'));
  await says('a language that we do not have', { filter: 'All' });
};
const notControls = {
  'ana-list': '<ana-list><ana-list-item>Row</ana-list-item></ana-list>',
  'ana-list-item': '<ana-list-item>Row</ana-list-item>',
  'ana-facts': '<ana-facts><ana-fact label="Open">Today</ana-fact></ana-facts>',
  'ana-fact': '<ana-facts><ana-fact label="Open">Today</ana-fact></ana-facts>',
  'ana-avatar': '<ana-avatar label="Robin de Vries"></ana-avatar>',
  'ana-badge': '<ana-badge>Draft</ana-badge>',
  'ana-banner': '<ana-banner tone="info"><p>Text</p></ana-banner>',
  'ana-icon': '<ana-icon icon="info"></ana-icon>',
  'ana-media': '<ana-media caption="Text"><img src="data:," alt=""></ana-media>',
  'ana-card': '<ana-card><p>Text</p></ana-card>',
  'ana-search-result': '<ana-search-result label="One"></ana-search-result>',
  'ana-meter': '<ana-meter label="Food" end="€10" percent="40"></ana-meter>',
  'ana-skeleton': '<ana-skeleton label="Loading"></ana-skeleton>',
  'ana-spinner': '<ana-spinner label="Loading"></ana-spinner>',
  'ana-sidebar-group': '<ana-sidebar brand="App"><ana-sidebar-group label="More"></ana-sidebar-group></ana-sidebar>',
  'ana-step': '<ana-step label="One"></ana-step>',
};
for (const [name, html] of Object.entries(notControls)) {
  tests[name] = async () => {
    await show(html);
    await isSkipped();
  };
}

await page.goto('http://localhost:6007/iframe.html?id=about-overview--all-components&viewMode=story');
await page.waitForSelector('ana-card');
await page.evaluate(() => {
  for (const type of ['click', 'change', 'submit'])
    document.addEventListener(type, (event) => {
      if (type === 'submit') event.preventDefault();
      window.events.push(`${type} ${event.target.id || event.target.localName}`);
    });
});

let failed = false;
// Tests for what more components share, after the tests of each component.
const shared = ['gallery', 'required', 'fieldset', 'language', 'ana-link-card'];
for (const { tagName } of [...components, ...shared.map((tagName) => ({ tagName }))]) {
  problems.length = 0;
  if (tests[tagName]) await tests[tagName]();
  else problems.push('has no keyboard test, add one in tests/keyboard.mjs');
  failed ||= problems.length > 0;
  console.log(problems.length ? `✗ ${tagName}: ${problems.join('; ')}` : `✓ ${tagName}`);
}

await browser.close();
await server.close();
process.exit(failed ? 1 : 0);
