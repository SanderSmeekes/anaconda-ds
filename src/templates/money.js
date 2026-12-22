import { html, nothing, render } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { goTo } from './commonroom.js';
import { cardsPage } from './money-cards.js';
import { billPage, newSplit } from './money-split.js';
import { categories, cents, change, contact, contacts, dayName, me, money, newMoney, periods, statuses, today, wait } from './money-data.js';
import './money.css';

// Kitty, an app for your own money and for the bills you share. This file has the frame of every page, and the first page.
// Every page is a function that draws the same object, `state`, so what you do on one page is there on the next.

/* What all pages share */

const rootOf = (element) => element.closest('.money').parentElement;

/** Draws the page again with what changed. */
export const update = (element, state, page, changes = {}) => {
  Object.assign(state, changes);
  const root = rootOf(element);
  render(page(state), root);
  return root;
};

/** Goes to another page. `text` is what the toast says there. */
export const open = (element, state, page, text = '') => {
  const root = rootOf(element);
  Object.assign(state, { toast: { text, undo: null }, errors: {} });
  root.querySelector('.toast').open = false;
  goTo(element, page(state));
  if (text) root.querySelector('.toast').open = true;
  return root;
};

/** Draws the page again, and says that it worked. With `undo`, there is a way back. */
export const say = (element, state, page, text, changes, undo = null) => {
  const root = update(element, state, page, { ...changes, toast: { text, undo } });
  root.querySelector('.toast').open = true;
  return root;
};

export const link = (state, page) => (event) => {
  event.preventDefault();
  open(event.currentTarget, state, page);
};

const shell = (state, page, content) => {
  const fresh = state.notifications.filter(({ isNew }) => isNew).length;
  const openInbox = ({ currentTarget }) => (rootOf(currentTarget).querySelector('[data-part="inbox"]').open = true);
  // The name of the app is a link in the header.
  const home = (event) => {
    if (event.composedPath().some((part) => part.classList?.contains('brand'))) link(state, homePage)(event);
  };
  const { text, undo } = state.toast;
  const undoNow = ({ currentTarget }) => {
    currentTarget.closest('ana-toast').open = false;
    update(currentTarget, state, page, undo);
  };

  return html`
    <div class="commonroom money">
      <ana-app-header brand="Kitty" href="#home" @click=${home}>
        <ana-button slot="actions" variant="ghost" size="sm" icon="notifications" @click=${openInbox}>Notifications${fresh ? ` (${fresh})` : nothing}</ana-button>
        <ana-menu slot="account" label=${`Your account, ${me.name}`} heading=${me.name} help=${me.email}>
          <ana-avatar slot="button" label=${me.name} size="sm"></ana-avatar>
          <ana-menu-item label="Your money" href="#home" @click=${link(state, homePage)}></ana-menu-item>
          <ana-menu-item label="Your cards" href="#cards" @click=${link(state, cardsPage)}></ana-menu-item>
        </ana-menu>
      </ana-app-header>
      <main>${content}</main>
      ${inbox(state, page)}
      <ana-toast class="toast">
        ${text}${undo ? html`<ana-button slot="actions" variant="text" size="sm" @click=${undoNow}>Undo</ana-button>` : nothing}
      </ana-toast>
    </div>
  `;
};
export { shell };

/** Adds something to the top of the activity. The list has to be there to show it. */
export const add = (state, transaction) => ({
  feed: 'ready',
  transactions: [{ id: `new-${state.transactions.length + 1}`, day: today, time: 'just now', ...transaction }, ...state.transactions],
});
const balance = (state, id, by) => ({ ...state.accounts, [id]: { ...state.accounts[id], balance: state.accounts[id].balance + by } });

/* The drawer with notifications */

const inbox = (state, page) => {
  const { notifications } = state;
  const fresh = notifications.some(({ isNew }) => isNew);
  const change = (id, changes) => notifications.map((one) => (one.id === id ? { ...one, isNew: false, ...changes } : one));

  const readAll = ({ currentTarget }) => {
    const root = update(currentTarget, state, page, { notifications: notifications.map((one) => ({ ...one, isNew: false })) });
    // The button is gone, so the focus goes back to the tabs.
    root.querySelector('[data-part="inbox"] ana-tabs').focus();
  };
  const pay = (one) => ({ currentTarget: button }) => {
    const row = button.closest('ana-list-item');
    const enough = one.amount <= state.accounts.everyday.balance;
    if (!enough) return update(button, state, page, { notifications: change(one.id, { problem: 'There is not enough in Everyday.' }) });
    update(button, state, page, {
      ...add(state, { name: contact(one.who).name, who: one.who, amount: -one.amount, status: 'settled', note: one.note }),
      accounts: balance(state, 'everyday', -one.amount),
      notifications: change(one.id, { paid: true, problem: '' }),
    });
    // The button is gone, so the focus goes to what it says now.
    row.querySelector('[tabindex]').focus();
  };
  const close = (element) => (element.closest('ana-drawer').open = false);
  const details = (one) => async ({ currentTarget }) => {
    close(currentTarget);
    state.notifications = change(one.id);
    const root = open(currentTarget, Object.assign(state, { feed: 'ready', opened: one.transaction }), homePage);
    await wait(50);
    const item = root.querySelector(`[data-transaction="${one.transaction}"]`);
    item.open = true;
    item.scrollIntoView({ block: 'center' });
    item.focus({ preventScroll: true });
  };
  const toCards = (one) => (event) => {
    event.preventDefault();
    close(event.currentTarget);
    state.notifications = change(one.id);
    open(event.currentTarget, state, cardsPage);
  };

  const row = (one) => html`
    <ana-list-item>
      ${one.who
        ? html`<ana-avatar slot="start" label=${contact(one.who).name} aria-hidden="true"></ana-avatar>`
        : html`<span slot="start" class="mark"><ana-icon icon=${one.kind === 'security' ? 'security' : 'card'}></ana-icon></span>`}
      <p class="ana-text-md-semibold" tabindex="-1">${one.title}</p>
      <p class="ana-text-sm-regular muted">${one.text}</p>
      <p class="ana-text-sm-regular muted">${one.when}</p>
      ${one.problem ? html`<p class="ana-text-sm-regular" role="status">${one.problem}</p>` : nothing}
      ${one.isNew ? html`<p class="below"><ana-badge tone="info">New</ana-badge></p>` : nothing}
      ${one.cards ? html`<p class="below ana-text-sm-semibold"><a class="ana-link" href="#cards" @click=${toCards(one)}>Go to your cards</a></p>` : nothing}
      ${one.amount
        ? one.paid
          ? html`<ana-badge slot="end" tone="positive">Paid</ana-badge>`
          : html`<ana-button slot="end" size="sm" variant="secondary" description=${one.title} @click=${pay(one)}>Pay</ana-button>`
        : nothing}
      ${one.transaction ? html`<ana-button slot="end" size="sm" variant="secondary" description=${one.title} @click=${details(one)}>Details</ana-button>` : nothing}
    </ana-list-item>
  `;
  const list = (kind) => html`
    <ana-list>${repeat(notifications.filter((one) => !kind || one.kind === kind), ({ id }) => id, row)}</ana-list>
  `;

  return html`
    <ana-drawer data-part="inbox" heading="Notifications">
      <ana-tabs label="Kind of notification">
        <ana-tab label="All">${list()}</ana-tab>
        <ana-tab label="Requests">${list('requests')}</ana-tab>
        <ana-tab label="Security">${list('security')}</ana-tab>
      </ana-tabs>
      ${fresh ? html`<ana-button slot="actions" variant="secondary" @click=${readAll}>Mark all as read</ana-button>` : nothing}
    </ana-drawer>
  `;
};

/* The first page */

// What a drawer to move money asks. There are three, and they only differ in words and in what happens after it.
const moves = {
  send: { title: 'Send money', button: 'Send', who: 'Who gets it?', note: 'What is it for? (optional)' },
  request: { title: 'Request money', button: 'Send request', who: 'Who do you ask?', note: 'What is it for? (optional)' },
  add: { title: 'Add funds', button: 'Add funds', who: 'Where does it come from?', note: '' },
};

const moveDrawer = (state) => {
  const move = moves[state.moving];
  const { everyday, savings } = state.accounts;

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { who, amount: typed, note = '' } = Object.fromEntries(new FormData(form));
    const amount = cents(typed);
    const kind = state.moving;
    const from = kind === 'send' ? everyday : kind === 'add' && who === 'savings' ? savings : null;
    const error = !amount ? 'Fill in more than €0.00.' : from && amount > from.balance ? `There is ${money(from.balance)} in ${from.name}. Choose a lower amount.` : '';
    update(form, state, homePage, { errors: { amount: error } });
    if (error) return form.querySelector('ana-amount-field').focus();

    const button = form.querySelector('[type="submit"]');
    if (button.loading) return;
    button.loading = true;
    await wait(900);
    button.loading = false;
    const drawer = form.closest('ana-drawer');
    // Someone can close it in the meantime. Then nothing happens.
    if (!drawer?.open || !form.isConnected) return;
    drawer.open = false;

    if (kind === 'add') {
      const accounts = balance(state, 'everyday', amount);
      if (from) accounts.savings = { ...savings, balance: savings.balance - amount };
      const name = from ? 'From Savings' : 'From your bank account';
      say(form, state, homePage, `${money(amount)} is in Everyday now.`, { ...add(state, { name, category: 'bank', amount, status: 'settled' }), accounts });
      return;
    }
    const { name } = contact(who);
    if (kind === 'send') {
      say(form, state, homePage, `${money(amount)} is on its way to ${name}.`, {
        ...add(state, { name, who, note, amount: -amount, status: 'pending' }),
        accounts: balance(state, 'everyday', -amount),
      });
    } else {
      say(form, state, homePage, `You asked ${name} for ${money(amount)}.`, add(state, { name, who, note, amount, status: 'pending' }));
    }
  };
  const close = ({ currentTarget }) => (currentTarget.closest('ana-drawer').open = false);

  return html`
    <ana-drawer data-part="move" heading=${move.title}>
      <form @submit=${submit}>
        <ana-amount-field label="Amount" name="amount" error=${state.errors.amount ?? ''} help=${state.moving === 'send' ? `You have ${money(everyday.balance)} in Everyday.` : ''} required></ana-amount-field>
        <ana-radio-group label=${move.who} name="who" required>
          ${state.moving === 'add'
            ? html`
                <ana-radio value="savings" label="Savings" help=${`${money(savings.balance)} in it`}></ana-radio>
                <ana-radio value="bank" label="Your bank account" help="At another bank, ending in 2210"></ana-radio>
              `
            : contacts.map(({ id, name }) => html`<ana-radio value=${id} label=${name}></ana-radio>`)}
        </ana-radio-group>
        ${move.note ? html`<ana-text-field label=${move.note} name="note"></ana-text-field>` : nothing}
        <ana-button-group label=${move.title}>
          <ana-button type="submit">${move.button}</ana-button>
          <ana-button variant="ghost" @click=${close}>Cancel</ana-button>
        </ana-button-group>
      </form>
    </ana-drawer>
  `;
};

const balanceCard = (state) => {
  const { everyday, savings } = state.accounts;
  const amount = (value) => (state.hidden ? html`<span role="img" aria-label="Hidden">€ ••••</span>` : money(value));
  const toggle = ({ currentTarget }) => update(currentTarget, state, homePage, { hidden: !state.hidden });
  const move = (moving) => ({ currentTarget }) => {
    const root = update(currentTarget, state, homePage, { moving, errors: {} });
    const drawer = root.querySelector('[data-part="move"]');
    drawer.querySelector('form').reset();
    drawer.open = true;
  };
  const split = ({ currentTarget }) => {
    state.split ??= newSplit();
    open(currentTarget, state, billPage);
  };

  return html`
    <ana-card>
      <h2 slot="heading">Balance</h2>
      <ana-button slot="end" size="sm" variant="ghost" icon=${state.hidden ? 'show' : 'hide'} @click=${toggle}>${state.hidden ? 'Show balance' : 'Hide balance'}</ana-button>
      <p class="ana-text-3xl-semibold digits">${amount(everyday.balance + savings.balance)}</p>
      <ana-list>
        ${[everyday, savings].map(
          (account) => html`
            <ana-list-item>
              <p class="ana-text-md-semibold">${account.name}</p>
              <p class="ana-text-sm-regular muted">${account.number}</p>
              <span slot="end" class="digits">${amount(account.balance)}</span>
            </ana-list-item>
          `,
        )}
      </ana-list>
      <ana-button slot="actions" @click=${move('send')}>Send</ana-button>
      <ana-button slot="actions" variant="secondary" @click=${move('request')}>Request</ana-button>
      <ana-button slot="actions" variant="secondary" data-part="split" @click=${split}>Split a bill</ana-button>
      <ana-button slot="actions" variant="secondary" @click=${move('add')}>Add funds</ana-button>
    </ana-card>
  `;
};

const spendingCard = ({ transactions }) => {
  // A payment that was declined did not cost anything.
  const spent = ({ since, before }, id) =>
    transactions.filter(({ category, status, day }) => category === id && status !== 'declined' && day >= since).reduce((sum, { amount }) => sum - amount, before[id]);
  return html`
    <ana-card>
      <h2 slot="heading">Spending</h2>
      <ana-tabs label="Spending in a period">
        ${Object.values(periods).map((period) => {
          const parts = Object.entries(categories).map(([id, name]) => ({ id, name, amount: spent(period, id) })).sort((a, b) => b.amount - a.amount);
          const total = parts.reduce((sum, { amount }) => sum + amount, 0);
          return html`
            <ana-tab label=${period.label}>
              <div class="parts">
                <p><span class="ana-text-xl-semibold digits">${money(total)}</span> <span class="ana-text-sm-regular muted">${period.text}</span></p>
                ${parts.map(({ id, name, amount }) => html`<ana-meter icon=${id} label=${name} end=${money(amount)} percent=${total ? (100 * amount) / total : 0}></ana-meter>`)}
              </div>
            </ana-tab>
          `;
        })}
      </ana-tabs>
    </ana-card>
  `;
};

const cardsCard = (state) => html`
  <ana-card>
    <h2 slot="heading">Cards</h2>
    <ana-list>
      ${Object.values(state.cards).map(
        ({ name, number, frozen }) => html`
          <ana-list-item>
            <p class="ana-text-md-semibold">${name}</p>
            <p class="ana-text-sm-regular muted">Ends in ${number.slice(-4)}</p>
            ${frozen ? html`<ana-badge slot="end" tone="info">Frozen</ana-badge>` : nothing}
          </ana-list-item>
        `,
      )}
    </ana-list>
    <p class="ana-text-md-semibold"><a class="ana-link" href="#cards" @click=${link(state, cardsPage)}>Your cards</a></p>
  </ana-card>
`;

/* The activity */

const fact = (name, value) => html`<ana-list-item><p class="muted">${name}</p><span slot="end" class="fact">${value}</span></ana-list-item>`;

const activity = (state) => {
  const report = ({ id }) => ({ currentTarget }) => {
    const root = update(currentTarget, state, homePage, { reporting: id, errors: {}, reason: '' });
    const drawer = root.querySelector('[data-part="report"]');
    drawer.querySelector('form').reset();
    drawer.open = true;
  };

  return (one) => {
    const { tone, name: status } = statuses[one.status];
    const how = one.shares ? 'You split a bill' : one.who ? (one.amount < 0 ? 'You sent this' : one.status === 'pending' ? 'You asked for this' : 'You got this') : (categories[one.category] ?? (one.amount > 0 ? 'Money in' : 'Money out'));
    return html`
      <ana-accordion-item data-transaction=${one.id} help=${`${how}, ${one.time}`}>
        ${one.who
          ? html`<ana-avatar slot="start" label=${one.name} aria-hidden="true"></ana-avatar>`
          : html`<span slot="start" class="mark"><ana-icon icon=${one.shares ? 'bills' : one.category}></ana-icon></span>`}
        <h4 slot="heading">${one.name}</h4>
        <div slot="end" class="result">
          <span class="ana-text-md-semibold digits">${change(one.amount)}</span>
          <ana-badge tone=${tone}>${status}</ana-badge>
        </div>
        ${one.shares
          ? html`
              <p>You paid the whole bill. These people still pay you back.</p>
              <ana-list>${Object.entries(one.shares).map(([id, amount]) => fact(contact(id).name, money(amount)))}</ana-list>
            `
          : html`
              <ana-list>
                ${one.note ? fact(one.status === 'declined' ? 'Why' : 'For', one.note) : nothing}
                ${fact(one.amount < 0 ? 'Paid from' : 'Goes to', 'Everyday')} ${one.with ? fact('Paid with', state.cards[one.with].name) : nothing}
                ${fact('Date', `${dayName(one.day)}, ${one.time}`)}
              </ana-list>
              ${one.status === 'pending' ? html`<p class="ana-text-sm-regular muted">This can take up to two days.</p>` : nothing}
            `}
        ${one.reported
          ? html`<p tabindex="-1" data-part="reported">You reported an issue. We write to you within two days.</p>`
          : one.status === 'settled'
            ? html`<div><ana-button size="sm" variant="secondary" description=${one.name} @click=${report(one)}>Report an issue</ana-button></div>`
            : nothing}
      </ana-accordion-item>
    `;
  };
};

const feedCard = (state) => {
  const { feed, transactions } = state;
  const show = (next) => ({ currentTarget }) => update(currentTarget, state, homePage, { feed: next });
  const tryAgain = async ({ currentTarget }) => {
    const root = update(currentTarget, state, homePage, { feed: 'loading' });
    // The button is gone, so the focus goes to the title of the card.
    const title = root.querySelector('[data-part="activity"]');
    title.focus();
    await wait(1200);
    if (title.isConnected && state.feed === 'loading') update(title, state, homePage, { feed: 'ready' });
  };
  const split = ({ currentTarget }) => {
    state.split ??= newSplit();
    open(currentTarget, state, billPage);
  };
  const byDay = Object.entries(Object.groupBy(transactions, ({ day }) => day));
  const row = activity(state);

  const content = {
    loading: () => html`<ana-skeleton label="Your activity is loading" rows="5"></ana-skeleton>`,
    empty: () => html`
      <div role="status">
        <p class="ana-text-md-semibold">Nothing here yet</p>
        <p class="muted">What you pay, send and split shows up here.</p>
      </div>
      <div><ana-button variant="secondary" @click=${split}>Split your first bill</ana-button></div>
    `,
    error: () => html`
      <div role="status">
        <ana-banner tone="critical">
          <p>We cannot get your activity. Look if you are online. Your money is safe.</p>
          <ana-button slot="actions" variant="text" size="sm" @click=${tryAgain}>Try again</ana-button>
        </ana-banner>
      </div>
    `,
    ready: () =>
      repeat(
        byDay,
        ([day]) => day,
        ([day, list]) => html`
          <section class="day" aria-label=${dayName(day)}>
            <h3 class="ana-text-sm-semibold muted">${dayName(day)}</h3>
            <ana-accordion>${repeat(list, ({ id }) => id, row)}</ana-accordion>
          </section>
        `,
      ),
  };

  return html`
    <ana-card>
      <h2 slot="heading" tabindex="-1" data-part="activity">Latest activity</h2>
      <ana-menu slot="end" label="Demo: see this list in another state" heading="Demo" help="See this list in another state">
        <ana-menu-item label="Normal" @click=${show('ready')}></ana-menu-item>
        <ana-menu-item label="Loading" @click=${show('loading')}></ana-menu-item>
        <ana-menu-item label="Empty" @click=${show('empty')}></ana-menu-item>
        <ana-menu-item label="Network error" @click=${show('error')}></ana-menu-item>
      </ana-menu>
      ${content[feed]()}
    </ana-card>
  `;
};

const reasons = {
  unknown: 'I did not make this payment',
  amount: 'The amount is wrong',
  twice: 'I paid twice',
  missing: 'I did not get what I paid for',
  other: 'Something else',
};

const reportDrawer = (state) => {
  const one = state.transactions.find(({ id }) => id === state.reporting);
  const other = state.reason === 'other';
  const choose = ({ currentTarget }) => update(currentTarget, state, homePage, { reason: currentTarget.value });
  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('[type="submit"]');
    if (button.loading) return;
    button.loading = true;
    await wait(900);
    button.loading = false;
    const drawer = form.closest('ana-drawer');
    if (!drawer?.open || !form.isConnected) return;
    drawer.open = false;
    const root = say(form, state, homePage, `We got your message about ${one.name}.`, {
      transactions: state.transactions.map((each) => (each.id === one.id ? { ...each, reported: true } : each)),
    });
    // The button that opened the drawer is gone, so the focus goes to what it says now.
    setTimeout(() => root.querySelector(`[data-transaction="${one.id}"] [data-part="reported"]`)?.focus());
  };
  const close = ({ currentTarget }) => (currentTarget.closest('ana-drawer').open = false);

  return html`
    <ana-drawer data-part="report" heading="Report an issue">
      ${one ? html`<p>${one.name}, ${money(Math.abs(one.amount))}. ${dayName(one.day)}, ${one.time}.</p>` : nothing}
      <form @submit=${submit}>
        <ana-radio-group label="What is wrong?" name="reason" required @change=${choose}>
          ${Object.entries(reasons).map(([id, text]) => html`<ana-radio value=${id} label=${text}></ana-radio>`)}
        </ana-radio-group>
        <ana-text-area label=${other ? 'What happened?' : 'What happened? (optional)'} name="text" help="Do not write down your code or password." ?required=${other}></ana-text-area>
        <ana-button-group label="Report an issue">
          <ana-button type="submit">Send report</ana-button>
          <ana-button variant="ghost" @click=${close}>Cancel</ana-button>
        </ana-button-group>
      </form>
    </ana-drawer>
  `;
};

/** What you have, what you spent, and what happened. */
export const homePage = (state = newMoney()) =>
  shell(
    state,
    homePage,
    html`
      <h1 class="ana-text-3xl-semibold" tabindex="-1">Your money</h1>
      <div class="home">
        <div class="part">${balanceCard(state)}</div>
        <div class="part side">${spendingCard(state)} ${cardsCard(state)}</div>
        <div class="part">${feedCard(state)}</div>
      </div>
      ${moveDrawer(state)} ${reportDrawer(state)}
    `,
  );
