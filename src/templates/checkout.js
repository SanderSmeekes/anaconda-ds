import { html, nothing, render } from 'lit';
import '../index.js';
import { logo } from '../blocks/images/commonroom.js';
import boat from '../blocks/images/boat.svg';
import letters from '../blocks/images/letters.svg';
import mail from '../blocks/images/mail.svg';
import museum from '../blocks/images/museum.svg';
import palette from '../blocks/images/palette.svg';
import plant from '../blocks/images/plant.svg';
import { accountMenu, follow, goTo, setCart } from './commonroom.js';
import './checkout.css';

// The whole way from the cart to the thank you page. There is no server, so everything lives in one object, `order`,
// and every page is a function that draws it. That is why you can go back and still see what you filled in.

export const products = {
  print: { name: 'Print: The museum', text: 'A3, on thick paper', price: 2400, image: museum, kind: 'Prints', about: 'Sam drew the museum for a story about buying a ticket. The colours are a bit brighter on paper than on your screen.' },
  cards: { name: 'Postcards: A week on a boat', text: 'Set of 8, with envelopes', price: 1250, image: boat, kind: 'Cards', about: 'A set of eight, with four drawings from the week that we worked on a boat. The back is empty, so you can write a lot.' },
  notebook: { name: 'Notebook: Fewer colours', text: 'A5, 120 pages with dots', price: 950, image: palette, kind: 'Notebooks', about: 'For lists, drawings and things you do not want to forget. The dots are light, so you hardly see them when you write.' },
  plant: { name: 'Print: Grow slowly', text: 'A3, on thick paper', price: 2400, image: plant, kind: 'Prints', about: 'A small reminder that good things take time. It looks best next to a real plant.' },
  letters: { name: 'Poster: One font', text: '50 by 70 centimetres', price: 1800, image: letters, kind: 'Prints', about: 'One font, printed as large as we could. For people who see letters everywhere.' },
  mail: { name: 'Cards: You have mail', text: 'Set of 6, with envelopes', price: 1100, image: mail, kind: 'Cards', about: 'Six cards for someone who does not expect them. Every card has a yellow envelope.' },
};

const methods = {
  standard: { name: 'Standard', text: 'Thursday 24 December, during the day.', price: 395 },
  evening: { name: 'Evening', text: 'Wednesday 23 December, between 18:00 and 22:00.', price: 695 },
  shop: { name: 'Pick it up', text: 'At a shop near you, from Thursday 24 December.', price: 0 },
};

const shops = {
  market: { name: 'Bookshop The Market', street: 'Market Square 3', text: 'Open until 18:00, 200 metres away.' },
  station: { name: 'Station Kiosk', street: 'Station Road 1', text: 'Open until 22:00, 900 metres away.' },
};

const payments = {
  bank: { name: 'iDEAL', text: 'With the app of your own bank.' },
  card: { name: 'Credit card', text: 'You fill in your card on the next page.' },
  later: { name: 'Pay later', text: 'Within 14 days after you get it.' },
};

const mia = {
  who: 'member',
  name: 'Mia Chen',
  email: 'mia.chen@example.com',
  saved: {
    home: { label: 'Home', name: 'Mia Chen', street: 'Lime Street 12', postcode: '1234 AB', city: 'Amsterdam' },
    work: { label: 'Work', name: 'Mia Chen, Commonroom', street: 'Harbour Road 80', postcode: '1234 CD', city: 'Amsterdam' },
  },
  address: 'home',
};

/** A new order. With `account` or `guest`, someone already made that choice, so a page can also start in the middle. */
export const newOrder = (start) => ({
  lines: { print: 1, cards: 1, notebook: 2 },
  removed: null,
  who: '',
  name: '',
  email: '',
  saved: {},
  address: 'other',
  typed: { first: '', last: '', street: '', number: '', postcode: '', city: '', phone: '' },
  method: 'standard',
  shop: '',
  payment: 'bank',
  ...(start === 'account' && structuredClone(mia)),
  ...(start === 'guest' && { who: 'guest', email: 'robin@example.com', typed: { first: 'Robin', last: 'de Vries', street: 'Lime Street', number: '12', postcode: '1234 AB', city: 'Amsterdam', phone: '' } }),
});

// The order of Mia in the prototype. It starts empty, and after paying there is a new one.
let kept = null;
export const currentOrder = () => (kept ??= { ...newOrder('account'), lines: {} });
setCart(() => (kept ? countOf(kept) : 0));

export const money = (cents) => (cents ? `€${(cents / 100).toFixed(2)}` : 'Free');
const lines = (order) => Object.entries(order.lines).map(([id, count]) => ({ id, count, ...products[id] }));
export const countOf = (order) => lines(order).reduce((sum, { count }) => sum + count, 0);
const subtotal = (order) => lines(order).reduce((sum, { price, count }) => sum + price * count, 0);
const total = (order) => subtotal(order) + methods[order.method].price;
const addressOf = ({ saved, address, typed }) =>
  saved[address] ?? { ...typed, name: `${typed.first} ${typed.last}`, street: `${typed.street} ${typed.number}` };
// A postcode never breaks over two lines.
const oneLine = ({ street, postcode, city }) => `${street}, ${postcode.replaceAll(' ', '\u00a0')} ${city}`;
const passwordError = (text) => (text.length < 8 ? 'Use at least 8 characters.' : '');
const wrongEmail = 'Enter your full email address, like robin@example.com.';
const isEmail = (text) => /^\S+@\S+\.\S+$/.test(text);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* The frame of every page */

const shell = (order, content) => html`
  <div class="commonroom" @click=${follow}>
    <ana-app-header brand="Commonroom" href="#stories">${logo}${['member', 'new'].includes(order.who) ? accountMenu(order.name, order.email) : nothing}</ana-app-header>
    <main>${content}</main>
  </div>
`;

// Draws the same page again, after a choice that changes something on it.
const redraw = (element, page, order) => {
  const root = element.closest('.commonroom').parentElement;
  render(page(order), root);
  return root;
};

const go = (page, order) => (event) => {
  event.preventDefault();
  goTo(event.currentTarget, () => page(order));
};

const stepper = (current) => html`
  <ana-stepper label="Your order" current=${current}>
    <ana-step label="Contact"></ana-step>
    <ana-step label="Address"></ana-step>
    <ana-step label="Delivery"></ana-step>
    <ana-step label="Payment"></ana-step>
  </ana-stepper>
`;

// The buttons to go on and back, the same on every step.
const buttons = (next, back, page, order) => html`
  <ana-button-group label="Go on or back">
    <ana-button type="submit">${next}</ana-button>
    <ana-button variant="ghost" @click=${go(page, order)}>${back}</ana-button>
  </ana-button-group>
`;

/** One step: how far you are, the question, and what you buy next to it. The steps show the way back, so there is no breadcrumb. */
const step = (order, number, title, content) =>
  shell(
    order,
    html`
      <div class="checkout with-order">
        <div class="wide">${stepper(number)}</div>
        <h1 class="wide ana-text-3xl-semibold" tabindex="-1">${title}</h1>
        <div class="steps">${content}</div>
        ${orderCard(order, stepPages[number], { delivery: number > 2 })}
      </div>
    `,
  );

const rows = (order, delivery) => html`
  <ana-list-item><p>Products</p><span slot="end" class="price">${money(subtotal(order))}</span></ana-list-item>
  <ana-list-item>
    <p>Delivery</p>
    <span slot="end" class="price">${delivery ? money(methods[order.method].price) : 'Not chosen yet'}</span>
  </ana-list-item>
  <ana-list-item>
    <p class="ana-text-md-semibold">${delivery ? 'Total' : 'So far'}</p>
    <span slot="end" class="price ana-text-md-semibold" role="status">${money(delivery ? total(order) : subtotal(order))}</span>
  </ana-list-item>
`;

/** The rows of the cart. `page` is the page they are on, so it can draw itself again. */
const cart = (order, page, around = (list) => list) => {
  const change = (id, by) => ({ currentTarget }) => {
    order.lines[id] += by;
    order.removed = null;
    redraw(currentTarget, page, order);
  };
  const remove = (id) => ({ currentTarget }) => {
    order.removed = { id, before: order.lines };
    order.lines = Object.fromEntries(Object.entries(order.lines).filter(([other]) => other !== id));
    // The button is gone, so the focus goes to the way back.
    const root = redraw(currentTarget, page, order);
    setTimeout(() => root.querySelector('[data-part="undo"]').focus());
  };
  const undo = ({ currentTarget }) => {
    order.lines = order.removed.before;
    const { id } = order.removed;
    order.removed = null;
    const root = redraw(currentTarget, page, order);
    setTimeout(() => root.querySelector(`[data-line="${id}"] ana-button`).focus());
  };

  return html`
    <div role="status">${order.removed
      ? html`
          <ana-banner>
            <p>We took out ${products[order.removed.id].name}.</p>
            <ana-button slot="actions" variant="text" size="sm" data-part="undo" @click=${undo}>Put it back</ana-button>
          </ana-banner>
        `
      : nothing}</div>
    ${around(html`<ana-list>
      ${lines(order).map(
        ({ id, name, text, count, price, image }) => html`
          <ana-list-item data-line=${id}>
            <img slot="start" class="small-image" src=${image} alt="" />
            <div class="cart-line">
              <p class="ana-text-md-semibold">${name}</p>
              <p class="price ana-text-md-semibold">${money(price * count)}</p>
              <p class="ana-text-sm-regular muted">${text}</p>
              <div class="amount" role="group" aria-label=${`How many: ${name}`}>
                ${count > 1
                  ? html`<ana-button size="sm" variant="secondary" icon="less" icon-only @click=${change(id, -1)}>One less</ana-button>`
                  : html`<ana-button size="sm" variant="secondary" icon="delete" icon-only @click=${remove(id)}>Take it out</ana-button>`}
                <span class="number ana-text-sm-semibold" role="status">${count}</span>
                <ana-button size="sm" variant="secondary" icon="add" icon-only ?disabled=${count > 8} @click=${change(id, 1)}>One more</ana-button>
              </div>
            </div>
          </ana-list-item>
        `,
      )}
    </ana-list>`)}
  `;
};

/** What you buy and what it costs, next to every step. You change it in a drawer, so you do not lose your place. */
const orderCard = (order, page, { delivery = false } = {}) => {
  const open = ({ currentTarget }) => {
    order.removed = null;
    redraw(currentTarget, page, order).querySelector('[data-part="cart"]').open = true;
  };
  const close = ({ currentTarget }) => (currentTarget.closest('ana-drawer').open = false);
  // Nothing left to order, so there is nothing to check out.
  const closed = ({ currentTarget }) => {
    order.removed = null;
    if (!lines(order).length) goTo(currentTarget, () => cartPage(order));
  };
  return html`
    <div class="aside">
      <ana-card>
        <h2 slot="heading">Your order</h2>
        ${page ? html`<ana-button slot="end" size="sm" variant="secondary" description="your order" @click=${open}>Change</ana-button>` : nothing}
        <ana-list>
          ${lines(order).map(
            ({ name, count, price, image }) => html`
              <ana-list-item>
                <img slot="start" class="small-image small" src=${image} alt="" />
                <p class="ana-text-sm-semibold">${name}</p>
                <p class="ana-text-sm-regular muted">${count} × ${money(price)}</p>
              </ana-list-item>
            `,
          )}
          ${rows(order, delivery)}
        </ana-list>
      </ana-card>
      ${page
        ? html`
            <ana-drawer data-part="cart" heading="Change your order" @close=${closed}>
              <div class="in-drawer">
                ${cart(order, page)}
                ${lines(order).length ? nothing : html`<p>There is nothing left to order.</p>`}
              </div>
              <ana-button slot="actions" @click=${close}>Done</ana-button>
            </ana-drawer>
          `
        : nothing}
    </div>
  `;
};

/* 1. The cart */

export const cartPage = (order) => {
  const list = lines(order);
  const count = countOf(order);

  return shell(
    order,
    html`
      <div class=${list.length ? 'checkout with-order' : 'checkout'}>
        <ana-breadcrumb class="wide">
          <ana-breadcrumb-item label="Shop" href="#shop"></ana-breadcrumb-item>
          <ana-breadcrumb-item label="Cart"></ana-breadcrumb-item>
        </ana-breadcrumb>
        <div class="title wide">
          <h1 class="ana-text-3xl-semibold" tabindex="-1">${list.length ? 'Your cart' : 'Your cart is empty'}</h1>
          <p class="ana-text-md-regular muted">${list.length ? `${count} ${count === 1 ? 'product' : 'products'}` : 'Find something nice in the shop.'}</p>
        </div>
        <div class="steps">
          ${cart(order, cartPage, (rows) => (list.length ? html`<ana-card>${rows}</ana-card>` : rows))}
          ${list.length ? nothing : html`<p class="ana-text-md-semibold"><a class="ana-link" href="#shop">Go to the shop</a></p>`}
        </div>
        ${list.length
          ? html`
              <div class="aside">
                <ana-card>
                  <h2 slot="heading">What you pay</h2>
                  <ana-list>${rows(order, false)}</ana-list>
                  <p class="ana-text-sm-regular muted">Prices include VAT.</p>
                  <ana-button slot="actions" @click=${go(order.who ? addressPage : contactPage, order)}>Go to checkout</ana-button>
                </ana-card>
              </div>
            `
          : nothing}
      </div>
    `,
  );
};

/* 2. Who you are. Nobody has to choose what kind of customer they are: you fill in your email address and go on.
   An account is a faster way to do the same, so it is below that, in a modal. */

export const contactPage = (order) => {
  const next = (event) => {
    event.preventDefault();
    const email = event.currentTarget.querySelector('[name="email"]');
    email.error = isEmail(email.value) ? '' : wrongEmail;
    if (email.error) return email.focus();
    Object.assign(order, { who: 'guest', email: email.value });
    goTo(event.currentTarget, () => addressPage(order));
  };
  const open = (tab) => ({ currentTarget }) => {
    const modal = currentTarget.closest('.steps').querySelector('ana-modal');
    modal.querySelector(`[data-tab="${tab}"]`).open = true;
    modal.open = true;
  };
  const enter = (as) => async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const [email, password] = ['email', 'password'].map((name) => form.querySelector(`[name="${name}"]`));
    email.error = isEmail(email.value) ? '' : wrongEmail;
    password.error = as === 'new' ? passwordError(password.value) : '';
    const wrong = [email, password].find(({ error }) => error);
    if (wrong) return wrong.focus();
    const submit = form.querySelector('[type="submit"]');
    if (submit.loading) return;
    submit.loading = true;
    await wait(800);
    const modal = form.closest('ana-modal');
    // Someone can close it in the meantime.
    if (!modal?.open) return (submit.loading = false);
    // Any email address with any password works, and then you are Mia. She has two addresses.
    if (as === 'member') Object.assign(order, structuredClone(mia));
    else {
      const name = form.querySelector('[name="name"]').value.trim();
      Object.assign(order, { who: 'new', name, email: email.value, typed: { ...order.typed, first: name.split(' ')[0], last: name.split(' ').slice(1).join(' ') } });
    }
    modal.open = false;
    goTo(form, () => addressPage(order));
  };

  return step(
    order,
    1,
    'Where can we reach you?',
    html`
      <form @submit=${next}>
        <ana-card>
          <ana-text-field
            class="short"
            label="Email"
            name="email"
            type="email"
            autocomplete="email"
            help="For your receipt and news about your order. Nothing else."
            .value=${order.email}
            required
          ></ana-text-field>
          ${buttons('Continue as a guest', 'Back to cart', cartPage, order)}
        </ana-card>
      </form>
      <ana-card>
        <h2 slot="heading">Want to go faster?</h2>
        <p>Log in and pick a saved address, or sign up for next time.</p>
        <ana-button slot="actions" variant="secondary" @click=${open('in')}>Log in</ana-button>
        <ana-button slot="actions" variant="ghost" @click=${open('up')}>Sign up</ana-button>
      </ana-card>
      <ana-modal heading="Your account">
        <ana-tabs label="Your account">
          <ana-tab label="Log in" data-tab="in" open>
            <form @submit=${enter('member')}>
              <ana-text-field label="Email" name="email" type="email" autocomplete="username" required></ana-text-field>
              <ana-text-field label="Password" name="password" type="password" autocomplete="current-password" required></ana-text-field>
              <ana-button type="submit">Log in</ana-button>
            </form>
          </ana-tab>
          <ana-tab label="Sign up" data-tab="up">
            <form @submit=${enter('new')}>
              <ana-text-field label="Name" name="name" autocomplete="name" required></ana-text-field>
              <ana-text-field label="Email" name="email" type="email" autocomplete="username" required></ana-text-field>
              <ana-text-field label="Password" name="password" type="password" autocomplete="new-password" help="At least 8 characters." required></ana-text-field>
              <ana-button type="submit">Sign up</ana-button>
            </form>
          </ana-tab>
        </ana-tabs>
      </ana-modal>
    `,
  );
};

/* 3. The address */

export const addressPage = (order) => {
  const hasSaved = Object.keys(order.saved).length > 0;
  const other = !order.saved[order.address];
  const choose = ({ currentTarget }) => {
    order.address = currentTarget.value;
    redraw(currentTarget, addressPage, order);
  };
  const remember = ({ target }) => {
    if (target.name in order.typed) order.typed[target.name] = target.value;
  };
  const known = ['member', 'new'].includes(order.who);
  const field = (label, name, autocomplete, more = {}) => html`
    <ana-text-field label=${label} name=${name} autocomplete=${autocomplete} type=${more.type ?? 'text'} help=${more.help ?? ''} .value=${order.typed[name]} ?required=${!more.optional}></ana-text-field>
  `;

  // Two fields next to each other if people think of them together. The width says how much fits in it.
  const fields = html`
    <ana-card>
      <h2 slot="heading">${hasSaved ? 'Another address' : 'Your address'}</h2>
      <div class="fields">
        <div class="half">${field('First name', 'first', 'given-name')} ${field('Last name', 'last', 'family-name')}</div>
        <div class="long-short">${field('Street', 'street', 'address-line1')} ${field('Number', 'number', 'address-line2')}</div>
        <div class="short-long">${field('Postcode', 'postcode', 'postal-code')} ${field('City', 'city', 'address-level2')}</div>
        <div class="half">${field('Phone (optional)', 'phone', 'tel', { type: 'tel', optional: true, help: 'Only if we cannot find your door.' })}</div>
      </div>
      ${known ? html`<ana-checkbox name="keep" label="Save this address for next time" checked></ana-checkbox>` : nothing}
    </ana-card>
  `;

  return step(
    order,
    2,
    'Where should it go?',
    html`
      <form @submit=${go(deliveryPage, order)} @input=${remember}>
        ${hasSaved
          ? html`
              <ana-radio-group variant="card" label="Your addresses" name="address" .value=${order.address} @change=${choose}>
                ${Object.entries(order.saved).map(
                  ([id, address]) => html`<ana-radio value=${id} label=${address.label} help=${`${address.name}. ${oneLine(address)}`}></ana-radio>`,
                )}
                <ana-radio value="other" label="Another address" help="A friend, or somewhere new."></ana-radio>
              </ana-radio-group>
            `
          : nothing}
        ${other ? fields : nothing}
        ${known ? buttons('Choose delivery', 'Back to cart', cartPage, order) : buttons('Choose delivery', 'Back to contact', contactPage, order)}
      </form>
    `,
  );
};

/* 4. How you get it */

export const deliveryPage = (order) => {
  const choose = (key) => ({ currentTarget }) => {
    order[key] = currentTarget.value;
    redraw(currentTarget, deliveryPage, order);
  };
  const options = (all, price) =>
    Object.entries(all).map(
      ([id, option]) => html`<ana-radio value=${id} label=${option.name} help=${option.street ? `${option.street}. ${option.text}` : option.text} end=${price ? money(option.price) : ''}></ana-radio>`,
    );

  return step(
    order,
    3,
    'How do you want to get it?',
    html`
      <form @submit=${go(paymentPage, order)}>
        <ana-radio-group variant="card" label="Delivery" name="method" .value=${order.method} @change=${choose('method')}>${options(methods, true)}</ana-radio-group>
        ${order.method === 'shop'
          ? html`<ana-radio-group variant="card" label="Which shop?" name="shop" .value=${order.shop} required @change=${choose('shop')}>${options(shops)}</ana-radio-group>`
          : nothing}
        ${buttons('Go to payment', 'Back to address', addressPage, order)}
      </form>
    `,
  );
};

/* 5. Check and pay */

// What someone chose, one card for each choice. While you can still change it, every card has a link back to that step.
const chosen = (order, canChange) => {
  const address = addressOf(order);
  const shop = order.method === 'shop' && shops[order.shop];
  const card = (title, first, second, page) => html`
    <ana-card>
      <h2 slot="heading">${title}</h2>
      ${canChange && page
        ? html`<a slot="end" class="ana-link ana-text-sm-semibold" href="#change" aria-label=${`Change: ${title}`} @click=${go(page, order)}>Change</a>`
        : nothing}
      <div>
        <p class="ana-text-md-semibold">${first}</p>
        <p class="ana-text-sm-regular muted">${second}</p>
      </div>
    </ana-card>
  `;
  return html`
    <div class="chosen">
      ${shop ? card('Pick it up at', shop.name, `${shop.street}. ${shop.text}`, deliveryPage) : card('Send it to', address.name, oneLine(address), addressPage)}
      ${card('Delivery', methods[order.method].name, methods[order.method].text.replace('At a shop near you, from', 'From'), deliveryPage)}
      ${card('Receipt to', order.email, order.who === 'guest' ? 'You order as a guest.' : 'You also find it in your account.', order.who === 'guest' && contactPage)}
    </div>
  `;
};

export const paymentPage = (order) => {
  const choose = ({ currentTarget }) => {
    order.payment = currentTarget.value;
    redraw(currentTarget, paymentPage, order);
  };
  const pay = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const submit = form.querySelector('[type="submit"]');
    if (submit.loading) return;
    submit.loading = true;
    await wait(1500);
    // Someone can go back in the meantime.
    if (!submit.isConnected) return;
    if (order === kept) kept = null;
    goTo(form, () => thanksPage(order));
  };

  const amount = money(total(order));

  return step(
    order,
    4,
    'Check and pay',
    html`
      ${chosen(order, true)}
      <form @submit=${pay}>
        <ana-radio-group variant="card" label="How do you want to pay?" name="payment" .value=${order.payment} @change=${choose}>
          ${Object.entries(payments).map(([id, { name, text }]) => html`<ana-radio value=${id} label=${name} help=${text}></ana-radio>`)}
        </ana-radio-group>
        ${buttons(order.payment === 'later' ? `Order now, pay ${amount} later` : `Pay ${amount}`, 'Back to delivery', deliveryPage, order)}
      </form>
    `,
  );
};

// Every step with its number, so the card with the order can draw the right one again.
const stepPages = { 1: contactPage, 2: addressPage, 3: deliveryPage, 4: paymentPage };

/* 6. Thank you */

export const thanksPage = (order) => {
  const makeAccount = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const password = form.querySelector('[name="password"]');
    password.error = passwordError(password.value);
    if (password.error) return password.focus();
    const submit = form.querySelector('[type="submit"]');
    if (submit.loading) return;
    submit.loading = true;
    await wait(800);
    if (!submit.isConnected) return;
    Object.assign(order, { who: 'new', name: addressOf(order).name, justMade: true });
    redraw(form, thanksPage, order).querySelector('h1').focus();
  };
  const name = addressOf(order).name.split(/[ ,]/)[0];

  return shell(
    order,
    html`
      <div class="checkout with-order">
        <div class="title wide">
          <h1 class="ana-text-3xl-semibold" tabindex="-1">Thank you, ${name}</h1>
          <p class="ana-text-md-regular muted">
            We are packing your order. The number is 20481.${order.payment === 'later' ? ' You pay within 14 days after you get it.' : ''}
          </p>
        </div>
        <div class="steps">
          <div role="status">${order.justMade ? html`<ana-banner tone="positive"><p>Your account is ready. This order is in it too.</p></ana-banner>` : nothing}</div>
          ${chosen(order, false)}
          ${order.who === 'guest'
            ? html`
                <form @submit=${makeAccount}>
                  <ana-card>
                  <h2 slot="heading">Faster next time?</h2>
                  <p>Add a password, and we keep your address and this order for you.</p>
                  <ana-text-field class="short" label="Password" name="password" type="password" autocomplete="new-password" help="At least 8 characters." required></ana-text-field>
                  <ana-button-group label="Account"><ana-button type="submit" variant="secondary">Make my account</ana-button></ana-button-group>
                  </ana-card>
                </form>
              `
            : nothing}
          <p class="ana-text-md-semibold"><a class="ana-link" href="#shop">Back to the shop</a></p>
        </div>
        ${orderCard(order, null, { delivery: true })}
      </div>
    `,
  );
};
