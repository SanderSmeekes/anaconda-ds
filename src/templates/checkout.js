import { html, nothing, render } from 'lit';
import '../index.js';
import { logo } from '../blocks/images/commonroom.js';
import boat from '../blocks/images/boat.svg';
import museum from '../blocks/images/museum.svg';
import palette from '../blocks/images/palette.svg';
import { goTo } from './commonroom.js';
import './checkout.css';

// The whole way from the cart to the thank you page. There is no server, so everything lives in one object, `order`,
// and every page is a function that draws it. That is why you can go back and still see what you filled in.

const products = {
  print: { name: 'Print: The museum', text: 'A3, on thick paper', price: 2400, image: museum },
  cards: { name: 'Postcards: A week on a boat', text: 'Set of 8, with envelopes', price: 1250, image: boat },
  notebook: { name: 'Notebook: Fewer colours', text: 'A5, 120 pages with dots', price: 950, image: palette },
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
  typed: { name: '', street: '', postcode: '', city: '' },
  method: 'standard',
  shop: '',
  payment: 'bank',
  ...(start === 'account' && structuredClone(mia)),
  ...(start === 'guest' && { who: 'guest', email: 'robin@example.com', typed: { name: 'Robin de Vries', street: 'Lime Street 12', postcode: '1234 AB', city: 'Amsterdam' } }),
});

const money = (cents) => (cents ? `€${(cents / 100).toFixed(2)}` : 'Free');
const lines = (order) => Object.entries(order.lines).map(([id, count]) => ({ id, count, ...products[id] }));
const subtotal = (order) => lines(order).reduce((sum, { price, count }) => sum + price * count, 0);
const total = (order) => subtotal(order) + methods[order.method].price;
const addressOf = (order) => order.saved[order.address] ?? order.typed;
// A postcode never breaks over two lines.
const oneLine = ({ street, postcode, city }) => `${street}, ${postcode.replaceAll(' ', '\u00a0')} ${city}`;
const passwordError = (text) => (text.length < 8 ? 'Use at least 8 characters.' : '');
const isEmail = (text) => /^\S+@\S+\.\S+$/.test(text);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* The frame of every page */

const shell = (order, content) => html`
  <div class="commonroom">
    <ana-app-header brand="Commonroom" href="#start" account=${['member', 'new'].includes(order.who) ? order.name : ''}>${logo}</ana-app-header>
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
  goTo(event.currentTarget, page(order));
};

const back = (text, page, order) => html`
  <p class="ana-text-sm-semibold">
    <a class="ana-link back" href="#back" @click=${go(page, order)}><ana-icon icon="back" size="sm"></ana-icon>${text}</a>
  </p>
`;

const stepper = (current) => html`
  <ana-stepper label="Your order" current=${current}>
    <ana-step label="Address"></ana-step>
    <ana-step label="Delivery"></ana-step>
    <ana-step label="Payment"></ana-step>
  </ana-stepper>
`;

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

/** What you buy and what it costs, next to every step. */
const orderCard = (order, { delivery = false } = {}) => html`
  <div class="aside">
    <ana-card>
      <h2 slot="heading">Your order</h2>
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
      <p class="ana-text-sm-regular"><a class="ana-link" href="#cart" @click=${go(cartPage, order)}>Change your cart</a></p>
    </ana-card>
  </div>
`;

/* 1. The cart */

export const cartPage = (order) => {
  const change = (id, step) => ({ currentTarget }) => {
    order.lines[id] += step;
    order.removed = null;
    redraw(currentTarget, cartPage, order);
  };
  const remove = (id) => ({ currentTarget }) => {
    order.removed = { id, before: order.lines };
    order.lines = Object.fromEntries(Object.entries(order.lines).filter(([other]) => other !== id));
    // The button is gone, so the focus goes to the way back.
    const root = redraw(currentTarget, cartPage, order);
    setTimeout(() => root.querySelector('[data-part="undo"]').focus());
  };
  const undo = ({ currentTarget }) => {
    order.lines = order.removed.before;
    order.removed = null;
    redraw(currentTarget, cartPage, order).querySelector('h1').focus();
  };
  const list = lines(order);

  const removed = html`
    <div role="status">${order.removed
        ? html`
            <ana-banner>
              <p>${products[order.removed.id].name} is out of your cart.</p>
              <ana-button slot="actions" variant="text" size="sm" data-part="undo" @click=${undo}>Put it back</ana-button>
            </ana-banner>
          `
        : nothing}</div>
  `;

  if (!list.length)
    return shell(
      order,
      html`
        <div class="checkout">
          <div class="steps">
            <h1 class="ana-text-3xl-semibold" tabindex="-1">Your cart is empty</h1>
            ${removed}
            <p class="ana-text-md-regular muted">What you put in it stays here for 30 days.</p>
            <p class="ana-text-md-semibold"><a class="ana-link" href="#shop" @click=${(event) => event.preventDefault()}>Go to the shop</a></p>
          </div>
        </div>
      `,
    );

  return shell(
    order,
    html`
      <div class="checkout with-order">
        <div class="steps">
          <h1 class="ana-text-3xl-semibold" tabindex="-1">Your cart</h1>
          ${removed}
          <ana-card>
            <h2 slot="heading">${list.reduce((sum, { count }) => sum + count, 0)} products</h2>
            <ana-list>
              ${list.map(
                ({ id, name, text, count, price, image }) => html`
                  <ana-list-item>
                    <img slot="start" class="small-image" src=${image} alt="" />
                    <div class="cart-line">
                      <p class="ana-text-md-semibold">${name}</p>
                      <p class="ana-text-sm-regular muted">${text}</p>
                      <div class="amount" role="group" aria-label=${`How many: ${name}`}>
                        ${count > 1
                          ? html`<ana-button size="sm" variant="secondary" icon="less" icon-only @click=${change(id, -1)}>One less</ana-button>`
                          : html`<ana-button size="sm" variant="secondary" icon="delete" icon-only @click=${remove(id)}>Take it out</ana-button>`}
                        <span class="number ana-text-md-semibold" role="status">${count}</span>
                        <ana-button size="sm" variant="secondary" icon="add" icon-only ?disabled=${count > 8} @click=${change(id, 1)}>One more</ana-button>
                      </div>
                    </div>
                    <span slot="end" class="price ana-text-md-semibold">${money(price * count)}</span>
                  </ana-list-item>
                `,
              )}
            </ana-list>
          </ana-card>
        </div>
        <div class="aside">
          <ana-card>
            <h2 slot="heading">What you pay</h2>
            <ana-list>${rows(order, false)}</ana-list>
            <p class="ana-text-sm-regular muted">Prices include VAT. You choose the delivery later.</p>
            <ana-button slot="actions" @click=${go(order.who ? addressPage : whoPage, order)}>Go to checkout</ana-button>
          </ana-card>
        </div>
      </div>
    `,
  );
};

/* 2. With an account, or as a guest */

export const whoPage = (order) => {
  const enter = (as) => async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.querySelector('[name="email"]');
    email.error = isEmail(email.value) ? '' : 'Enter your full email address, like robin@example.com.';
    const password = form.querySelector('[name="password"]');
    password.error = as === 'new' ? passwordError(password.value) : '';
    const wrong = [email, password].find(({ error }) => error);
    if (wrong) return wrong.focus();
    const submit = form.querySelector('[type="submit"]');
    if (submit.loading) return;
    submit.loading = true;
    await wait(800);
    if (!submit.isConnected) return;
    // Any email address with any password works, and then you are Mia. She has two addresses.
    if (as === 'member') Object.assign(order, structuredClone(mia));
    else {
      const name = form.querySelector('[name="name"]').value.trim();
      Object.assign(order, { who: 'new', name, email: email.value, typed: { ...order.typed, name } });
    }
    goTo(form, addressPage(order));
  };
  const guest = ({ currentTarget }) => {
    order.who = 'guest';
    goTo(currentTarget, addressPage(order));
  };

  return shell(
    order,
    html`
      <div class="checkout">
        <div class="steps">
          <div class="title">
            ${back('Your cart', cartPage, order)}
            <h1 class="ana-text-3xl-semibold" tabindex="-1">How do you want to order?</h1>
          </div>
          <div class="two">
            <ana-card>
              <h2 slot="heading">With an account</h2>
              <ana-tabs label="With an account">
                <ana-tab label="Log in" open>
                  <form @submit=${enter('member')}>
                    <ana-text-field label="Email" name="email" type="email" autocomplete="username" required></ana-text-field>
                    <ana-text-field label="Password" name="password" type="password" autocomplete="current-password" required></ana-text-field>
                    <ana-button type="submit">Log in</ana-button>
                  </form>
                </ana-tab>
                <ana-tab label="Sign up">
                  <form @submit=${enter('new')}>
                    <ana-text-field label="Name" name="name" autocomplete="name" required></ana-text-field>
                    <ana-text-field label="Email" name="email" type="email" autocomplete="username" required></ana-text-field>
                    <ana-text-field label="Password" name="password" type="password" autocomplete="new-password" help="At least 8 characters." required></ana-text-field>
                    <ana-button type="submit">Make an account</ana-button>
                  </form>
                </ana-tab>
              </ana-tabs>
            </ana-card>
            <ana-card>
              <h2 slot="heading">As a guest</h2>
              <p>You only need an email address and a place to send it to. You can still make an account after you order.</p>
              <ana-button slot="actions" variant="secondary" @click=${guest}>Continue as a guest</ana-button>
            </ana-card>
          </div>
        </div>
      </div>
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
    if (target.name === 'email') order.email = target.value;
  };
  const next = (event) => {
    event.preventDefault();
    const email = event.currentTarget.querySelector('[name="email"]');
    if (email) {
      email.error = isEmail(email.value) ? '' : 'Enter your full email address, like robin@example.com.';
      if (email.error) return email.focus();
    }
    goTo(event.currentTarget, deliveryPage(order));
  };
  const { name, street, postcode, city } = order.typed;

  const fields = html`
    <ana-card>
      <h2 slot="heading">${hasSaved ? 'Another address' : 'Your address'}</h2>
      <div class="choice">
        ${order.who === 'guest'
          ? html`<ana-text-field label="Email" name="email" type="email" autocomplete="email" help="For your receipt, and to follow your order." .value=${order.email} required></ana-text-field>`
          : nothing}
        <ana-text-field label="Name" name="name" autocomplete="name" .value=${name} required></ana-text-field>
        <ana-text-field label="Street and number" name="street" autocomplete="street-address" .value=${street} required></ana-text-field>
        <div class="short-long">
          <ana-text-field label="Postcode" name="postcode" autocomplete="postal-code" .value=${postcode} required></ana-text-field>
          <ana-text-field label="City" name="city" autocomplete="address-level2" .value=${city} required></ana-text-field>
        </div>
        ${order.who === 'guest' ? nothing : html`<ana-checkbox name="keep" label="Save this address" help="Then you can choose it next time." checked></ana-checkbox>`}
      </div>
    </ana-card>
  `;

  return shell(
    order,
    html`
      <div class="checkout with-order">
        <div class="steps">
          ${stepper(1)}
          <div class="title">
            ${back('Your cart', cartPage, order)}
            <h1 class="ana-text-3xl-semibold" tabindex="-1">Where should it go?</h1>
          </div>
          <form @submit=${next} @input=${remember}>
            ${hasSaved
              ? html`
                  <ana-radio-group variant="card" label="Your addresses" name="address" .value=${order.address} @change=${choose}>
                    ${Object.entries(order.saved).map(
                      ([id, address]) => html`<ana-radio value=${id} label=${address.label} help=${`${address.name}. ${oneLine(address)}`}></ana-radio>`,
                    )}
                    <ana-radio value="other" label="Another address" help="Fill in a new one."></ana-radio>
                  </ana-radio-group>
                `
              : nothing}
            ${other ? fields : nothing}
            <ana-button-group label="Address"><ana-button type="submit">Choose a delivery</ana-button></ana-button-group>
          </form>
        </div>
        ${orderCard(order)}
      </div>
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

  return shell(
    order,
    html`
      <div class="checkout with-order">
        <div class="steps">
          ${stepper(2)}
          <div class="title">
            ${back('Address', addressPage, order)}
            <h1 class="ana-text-3xl-semibold" tabindex="-1">How do you want to get it?</h1>
          </div>
          <form @submit=${go(paymentPage, order)}>
            <ana-radio-group variant="card" label="Delivery" name="method" .value=${order.method} @change=${choose('method')}>${options(methods, true)}</ana-radio-group>
            ${order.method === 'shop'
              ? html`<ana-radio-group variant="card" label="Which shop?" name="shop" .value=${order.shop} required @change=${choose('shop')}>${options(shops)}</ana-radio-group>`
              : nothing}
            <ana-button-group label="Delivery"><ana-button type="submit">Go to payment</ana-button></ana-button-group>
          </form>
        </div>
        ${orderCard(order, { delivery: true })}
      </div>
    `,
  );
};

/* 5. Check and pay */

// What someone chose. While you can still change it, every row has a link back.
const chosen = (order, canChange) => {
  const address = addressOf(order);
  const shop = order.method === 'shop' && shops[order.shop];
  const row = (title, text, page) => html`
    <ana-list-item>
      <p class="ana-text-sm-semibold">${title}</p>
      <p>${text}</p>
      ${canChange && page
        ? html`<a slot="end" class="ana-link ana-text-sm-semibold" href="#change" aria-label=${`Change: ${title}`} @click=${go(page, order)}>Change</a>`
        : nothing}
    </ana-list-item>
  `;
  return html`
    <ana-list>
      ${row(shop ? 'You pick it up at' : 'We send it to', shop ? `${shop.name}, ${shop.street}` : `${address.name}, ${oneLine(address)}`, shop ? deliveryPage : addressPage)}
      ${row('When', methods[order.method].text.replace('At a shop near you, from', 'From'), deliveryPage)}
      ${row('Receipt to', order.email, order.who === 'guest' && addressPage)}
    </ana-list>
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
    if (submit.isConnected) goTo(form, thanksPage(order));
  };

  return shell(
    order,
    html`
      <div class="checkout with-order">
        <div class="steps">
          ${stepper(3)}
          <div class="title">
            ${back('Delivery', deliveryPage, order)}
            <h1 class="ana-text-3xl-semibold" tabindex="-1">Check and pay</h1>
          </div>
          <ana-card>
            <h2 slot="heading">Is this right?</h2>
            ${chosen(order, true)}
          </ana-card>
          <form @submit=${pay}>
            <ana-radio-group variant="card" label="How do you want to pay?" name="payment" .value=${order.payment} @change=${choose}>
              ${Object.entries(payments).map(([id, { name, text }]) => html`<ana-radio value=${id} label=${name} help=${text}></ana-radio>`)}
            </ana-radio-group>
            <ana-button-group label="Payment">
              <ana-button type="submit">${order.payment === 'later' ? `Order, and pay ${money(total(order))} later` : `Pay ${money(total(order))}`}</ana-button>
            </ana-button-group>
          </form>
        </div>
        ${orderCard(order, { delivery: true })}
      </div>
    `,
  );
};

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
    Object.assign(order, { who: 'new', name: order.typed.name, justMade: true });
    redraw(form, thanksPage, order).querySelector('h1').focus();
  };
  const name = addressOf(order).name.split(/[ ,]/)[0];

  return shell(
    order,
    html`
      <div class="checkout with-order">
        <div class="steps">
          <div class="title">
            <h1 class="ana-text-3xl-semibold" tabindex="-1">Thank you, ${name}</h1>
            <p class="ana-text-md-regular muted">
              Your order is in. The number is 20481.${order.payment === 'later' ? ' You pay within 14 days after you get it.' : ''}
            </p>
          </div>
          <div role="status">${order.justMade ? html`<ana-banner tone="positive"><p>Your account is ready. You find this order there too.</p></ana-banner>` : nothing}</div>
          <ana-card>
            <h2 slot="heading">What happens now</h2>
            <ana-badge slot="end" tone=${order.payment === 'later' ? 'info' : 'positive'}>${order.payment === 'later' ? 'Not paid yet' : 'Paid'}</ana-badge>
            ${chosen(order, false)}
          </ana-card>
          ${order.who === 'guest'
            ? html`
                <ana-card>
                  <h2 slot="heading">Faster next time?</h2>
                  <p>Choose a password, and we save your address and this order in an account.</p>
                  <form @submit=${makeAccount}>
                    <ana-text-field label="Password" name="password" type="password" autocomplete="new-password" help="At least 8 characters." required></ana-text-field>
                    <ana-button-group label="Account"><ana-button type="submit" variant="secondary">Make an account</ana-button></ana-button-group>
                  </form>
                </ana-card>
              `
            : nothing}
          <p class="ana-text-md-semibold"><a class="ana-link" href="#shop" @click=${(event) => event.preventDefault()}>Back to the shop</a></p>
        </div>
        <div class="aside">
          <ana-card>
            <h2 slot="heading">Your order</h2>
            <ana-list>
              ${lines(order).map(
                ({ name: product, count, price, image }) => html`
                  <ana-list-item>
                    <img slot="start" class="small-image small" src=${image} alt="" />
                    <p class="ana-text-sm-semibold">${product}</p>
                    <p class="ana-text-sm-regular muted">${count} × ${money(price)}</p>
                  </ana-list-item>
                `,
              )}
              ${rows(order, true)}
            </ana-list>
          </ana-card>
        </div>
      </div>
    `,
  );
};
