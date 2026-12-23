import { html, nothing } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { photoOf } from '../blocks/images/people.js';
import { add, homePage, open, say, shell, update } from './money.js';
import { amountOf, cents, contact, contacts, divide, me, money, readPercent, wait } from './money-data.js';
import './checkout.css';

// Splitting a bill, in three steps. It has the same layout as Checkout: the task on the left, and the bill next to it.

export const newSplit = () => ({ amount: '', title: '', receipt: false, people: [], asked: '', mode: 'equal', typed: { percent: {}, exact: {} }, errors: {}, last: '' });

const receipt = { name: 'Lunch at The Lighthouse', file: 'receipt-lighthouse.jpg', amount: '84.65', lines: [['3 × soup with bread', 2985], ['2 × fish of the day', 4100], ['4 × lemonade', 1380]] };
const everyone = ({ people }) => [me.id, ...people];
const names = (ids) => ids.map((id) => contact(id).name);
const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const stepper = (current) => html`
  <ana-stepper label="Split a bill" current=${current}>
    <ana-step label="Bill"></ana-step>
    <ana-step label="People"></ana-step>
    <ana-step label="Parts"></ana-step>
  </ana-stepper>
`;

/** One step, with what you filled in so far next to it. */
const step = (state, page, number, title, content) => {
  const { split } = state;
  return shell(
    state,
    page,
    html`
      <div class=${number > 1 ? 'checkout with-order' : 'checkout task'}>
        <div class="wide">${stepper(number)}</div>
        <h1 class="wide ana-text-3xl-semibold" tabindex="-1">${title}</h1>
        <div class="steps">${content}</div>
        ${number > 1
          ? html`
              <div class="aside">
                <ana-card>
                  <h2 slot="heading">${split.title}</h2>
                  <ana-list>
                    <ana-list-item><p>You paid</p><span slot="end" class="ana-text-md-semibold digits">${money(cents(split.amount))}</span></ana-list-item>
                    <ana-list-item><p>People, with you</p><span slot="end" class="digits">${split.people.length + 1}</span></ana-list-item>
                    ${split.receipt ? html`<ana-list-item><p>Receipt</p><span slot="end">Added</span></ana-list-item>` : nothing}
                  </ana-list>
                </ana-card>
              </div>
            `
          : nothing}
      </div>
    `,
  );
};

const go = (state, page) => ({ currentTarget }) => open(currentTarget, state, page);

/* 1. The bill */

export const billPage = (state) => {
  const { split } = state;
  const type = (key) => ({ currentTarget }) => {
    split[key] = currentTarget.value;
    if (state.errors[key]) update(currentTarget, state, billPage, { errors: {} });
  };
  const next = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!cents(split.amount)) {
      update(form, state, billPage, { errors: { amount: 'Fill in more than €0.00.' } });
      return form.querySelector('ana-text-field[type="amount"]').focus();
    }
    open(form, state, peoplePage);
  };
  const addReceipt = async ({ currentTarget: button }) => {
    if (button.loading) return;
    button.loading = true;
    await wait(1000);
    button.loading = false;
    if (!button.isConnected) return;
    // It only fills in what is still empty.
    Object.assign(split, { receipt: true, amount: split.amount || receipt.amount, title: split.title || receipt.name });
    update(button, state, billPage).querySelector('[data-part="receipt"]').focus();
  };
  const takeOut = ({ currentTarget }) => {
    split.receipt = false;
    const root = update(currentTarget, state, billPage);
    setTimeout(() => root.querySelector('[data-part="add-receipt"]').focus());
  };

  return step(
    state,
    billPage,
    1,
    'Which bill do you split?',
    html`
      <form @submit=${next}>
        <ana-card>
          <ana-text-field type="amount" class="short" label="Total of the bill" name="amount" .value=${split.amount} error=${state.errors.amount ?? ''} required @input=${type('amount')}></ana-text-field>
          <ana-text-field class="short" label="What was it for?" name="title" help="Everyone sees this." .value=${split.title} required @input=${type('title')}></ana-text-field>
        </ana-card>
        <ana-card>
          <h2 slot="heading" tabindex="-1" data-part="receipt">${split.receipt ? 'Receipt' : 'Receipt (optional)'}</h2>
          ${split.receipt
            ? html`
                <p class="ana-text-sm-regular muted">${receipt.file}</p>
                <ana-list>${receipt.lines.map(([what, amount]) => html`<ana-list-item><p>${what}</p><span slot="end" class="digits">${money(amount)}</span></ana-list-item>`)}</ana-list>
                <ana-button slot="actions" variant="secondary" @click=${takeOut}>Take out receipt</ana-button>
              `
            : html`
                <p>We read the total from it, so you do not have to type it.</p>
                <ana-button slot="actions" variant="secondary" data-part="add-receipt" @click=${addReceipt}>Add receipt</ana-button>
              `}
        </ana-card>
        <ana-button-group label="Go on or back">
          <ana-button type="submit">Choose people</ana-button>
          <ana-button variant="ghost" @click=${go(state, homePage)}>Back to your money</ana-button>
        </ana-button-group>
      </form>
    `,
  );
};

/* 2. The people. The ones you chose are above the search, and the others are in the list below it. */

export const peoplePage = (state) => {
  const { split } = state;
  const typed = plain(split.asked.trim());
  const others = contacts.filter(({ id }) => !split.people.includes(id));
  const found = others.filter(({ name, email }) => plain(`${name} ${email}`).includes(typed));

  const change = (element, people, more = {}) => {
    // Other people, so the parts that someone filled in do not count anymore.
    Object.assign(split, { people, typed: { percent: {}, exact: {} }, errors: {}, ...more });
    return update(element, state, peoplePage, { errors: {} });
  };
  const search = ({ currentTarget }) => {
    split.asked = currentTarget.value;
    update(currentTarget, state, peoplePage, { errors: {} });
  };
  const field = (root) => root.querySelector('[data-part="search"]').focus();
  const choose = (id) => ({ currentTarget }) => field(change(currentTarget, [...split.people, id], { asked: '' }));
  const takeOut = (id) => ({ currentTarget }) => {
    const place = split.people.indexOf(id);
    const root = change(currentTarget, split.people.filter((other) => other !== id));
    // The chip is gone, so the focus goes to the next one, or to the search.
    const chips = root.querySelectorAll('ana-chip');
    if (chips.length) (chips[place] ?? chips[chips.length - 1]).focus();
    else field(root);
  };
  // Enter adds the person if there is only one left.
  const enter = (event) => {
    event.preventDefault();
    if (typed && found.length === 1) field(change(event.currentTarget, [...split.people, found[0].id], { asked: '' }));
  };
  const next = ({ currentTarget }) => {
    if (split.people.length) return open(currentTarget, state, partsPage);
    field(update(currentTarget, state, peoplePage, { errors: { people: 'Add at least one person.' } }));
  };

  return step(
    state,
    peoplePage,
    2,
    'Who was there?',
    html`
      <ana-card>
        <div class="chips" role="group" aria-label="People you chose">
          ${split.people.length
            ? repeat(
                split.people,
                (id) => id,
                (id) => html`<ana-chip label=${contact(id).name} @close=${takeOut(id)}><ana-avatar slot="start" size="sm" label=${contact(id).name} src=${photoOf(contact(id).name)} aria-hidden="true"></ana-avatar></ana-chip>`,
              )
            : html`<p class="muted">Only you, for now.</p>`}
        </div>
        <form role="search" @submit=${enter}>
          <ana-text-field data-part="search" label="Find a contact" help="By name or email." .value=${split.asked} error=${state.errors.people ?? ''} @input=${search}></ana-text-field>
        </form>
        <p class="ana-text-sm-regular muted" role="status">
          ${found.length ? `${found.length} ${found.length === 1 ? 'person' : 'people'} to add` : others.length ? `Nobody found for “${split.asked.trim()}”. Try fewer letters.` : 'You added everyone.'}
        </p>
        <ana-list>
          ${repeat(
            found,
            ({ id }) => id,
            ({ id, name, email }) => html`
              <ana-list-item>
                <ana-avatar slot="start" label=${name} src=${photoOf(name)} aria-hidden="true"></ana-avatar>
                <p class="ana-text-md-semibold">${name}</p>
                <p class="ana-text-sm-regular muted">${email}</p>
                <ana-button slot="end" size="sm" variant="secondary" description=${name} @click=${choose(id)}>Add</ana-button>
              </ana-list-item>
            `,
          )}
        </ana-list>
      </ana-card>
      <ana-button-group label="Go on or back">
        <ana-button @click=${next}>Divide the bill</ana-button>
        <ana-button variant="ghost" @click=${go(state, billPage)}>Back to the bill</ana-button>
      </ana-button-group>
    `,
  );
};

/* 3. The parts */

/** What everyone pays, and what is still left to divide. For a percentage, `left` is in hundredths of a percent. */
const parts = (split) => {
  const total = cents(split.amount);
  const ids = everyone(split);
  if (split.mode === 'equal') return { amounts: divide(total, ids.map(() => 1)), left: 0 };
  const typed = ids.map((id) => split.typed[split.mode][id] ?? '');
  if (split.mode === 'exact') {
    const amounts = typed.map(cents);
    return { amounts, left: total - amounts.reduce((sum, amount) => sum + amount, 0) };
  }
  const percents = typed.map((text) => readPercent(text) ?? 0);
  const left = 10000 - percents.reduce((sum, percent) => sum + percent, 0);
  // Together they are the whole bill, to the cent.
  return { amounts: left ? percents.map((percent) => Math.round((total * percent) / 10000)) : divide(total, percents), left };
};

export const partsPage = (state) => {
  const { split } = state;
  const { mode } = split;
  const ids = everyone(split);
  const total = cents(split.amount);
  const { amounts, left } = parts(split);
  const inWords = (value) => (mode === 'percent' ? `${Number((value / 100).toFixed(2))}%` : money(value));

  const choose = ({ currentTarget }) => {
    split.mode = currentTarget.value;
    split.errors = {};
    // Starts with equal parts, so you only change what is different.
    if (split.mode !== 'equal' && !Object.keys(split.typed[split.mode]).length) {
      const start = split.mode === 'percent' ? divide(100, ids.map(() => 1)).map(String) : divide(total, ids.map(() => 1)).map(amountOf);
      split.typed[split.mode] = Object.fromEntries(ids.map((id, index) => [id, start[index]]));
    }
    update(currentTarget, state, partsPage);
  };
  const type = (id) => ({ currentTarget }) => {
    split.typed[mode][id] = currentTarget.value;
    split.last = id;
    const now = parts(split).left;
    const wrong = mode === 'percent' && readPercent(currentTarget.value) === null;
    split.errors = wrong ? { [id]: 'Use a number, like 12.5.' } : now < 0 ? { [id]: `This is ${inWords(-now)} too much.` } : {};
    update(currentTarget, state, partsPage);
  };
  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const wrongNumber = mode === 'percent' && ids.find((id) => readPercent(split.typed.percent[id] ?? '') === null);
    if (left || wrongNumber) {
      // The error is at the field that someone changed last, or at the first one.
      const id = wrongNumber || (ids.includes(split.last) ? split.last : ids[0]);
      split.errors = { [id]: wrongNumber ? 'Use a number, like 12.5.' : left > 0 ? `${inWords(left)} is still left. Add it to someone.` : `This is ${inWords(-left)} too much.` };
      update(form, state, partsPage);
      return form.querySelector(`[data-person="${id}"]`).focus();
    }
    const button = form.querySelector('[type="submit"]');
    if (button.loading) return;
    button.loading = true;
    await wait(1300);
    // Someone can go back in the meantime.
    if (!button.isConnected) return;
    button.loading = false;
    const shares = Object.fromEntries(ids.map((id, index) => [id, amounts[index]]).filter(([id, amount]) => id !== me.id && amount));
    const back = Object.values(shares).reduce((sum, amount) => sum + amount, 0);
    Object.assign(state, add(state, { name: split.title, shares, amount: back, status: 'pending' }), { split: null });
    const count = Object.keys(shares).length;
    open(form, state, homePage, `We asked ${count === 1 ? names(Object.keys(shares))[0] : `${count} people`} for ${money(back)}.`);
  };

  const back = total - amounts[0];
  const person = (id, index) => {
    const { name } = contact(id);
    const label = id === me.id ? `${name} (you)` : name;
    const more = { error: split.errors[id] ?? '', value: split.typed[mode]?.[id] ?? '' };
    return html`
      <ana-list-item class="share">
        <ana-avatar slot="start" label=${name} src=${photoOf(name)} aria-hidden="true"></ana-avatar>
        ${mode === 'equal'
          ? html`<p class="ana-text-md-semibold">${label}</p><span slot="end" class="digits">${money(amounts[index])}</span>`
          : mode === 'exact'
            ? html`<ana-text-field type="amount" class="short" data-person=${id} label=${label} name=${id} .value=${more.value} error=${more.error} @input=${type(id)}></ana-text-field>`
            : html`<ana-text-field class="short" data-person=${id} label=${`${label}, in %`} name=${id} .value=${more.value} error=${more.error} help=${money(amounts[index])} @input=${type(id)}></ana-text-field>`}
      </ana-list-item>
    `;
  };

  return step(
    state,
    partsPage,
    3,
    'How do you divide it?',
    html`
      <form @submit=${submit}>
        <ana-card>
          <ana-radio-group label="Everyone pays" name="mode" .value=${mode} @change=${choose}>
            <ana-radio value="equal" label="The same"></ana-radio>
            <ana-radio value="percent" label="A percentage"></ana-radio>
            <ana-radio value="exact" label="An exact amount"></ana-radio>
          </ana-radio-group>
          <hr class="ana-divider" />
          <ana-list>${repeat(ids, (id) => `${mode}-${id}`, person)}</ana-list>
          <hr class="ana-divider" />
          <div role="status">
            ${mode === 'equal'
              ? nothing
              : html`<p class="ana-text-md-semibold digits">${left > 0 ? `${inWords(left)} left to divide` : left < 0 ? `${inWords(-left)} too much` : 'Everything is divided'}</p>`}
            ${left ? nothing : html`<p class="muted">${back ? `You get ${money(back)} back.` : 'You pay everything yourself.'}</p>`}
          </div>
        </ana-card>
        <ana-button-group label="Go on or back">
          <ana-button type="submit">Split ${money(total)}</ana-button>
          <ana-button variant="ghost" @click=${go(state, peoplePage)}>Back to people</ana-button>
        </ana-button-group>
      </form>
    `,
  );
};
