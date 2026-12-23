import { html, nothing, render } from 'lit';
import '../index.js';
import { photoOf } from '../blocks/images/people.js';
import { goTo } from './commonroom.js';
import { friends, me, newParcels, today } from './parcels-data.js';
import './parcels.css';

// Doormat, an app for all your parcels. It does not matter which company brings them: a page only looks at what you have to do.
// Every page is a function that draws the same object, `state`, so what you do on one page is there on the next.

const rootOf = (element) => element.closest('.parcels').parentElement;
const part = (root, name) => root.querySelector(`[data-part="${name}"]`);
const find = (state, id) => state.parcels.find((parcel) => parcel.id === id);

/** Draws the page again with what changed. */
const update = (element, state, page, changes = {}) => {
  const root = rootOf(element);
  Object.assign(state, changes);
  render(page(state), root);
  return root;
};

/** Changes one parcel, closes what was open, and says that it worked. With `undo`, there is a way back. */
const save = (element, state, page, id, changes, toast, undo = false) => {
  const before = state.parcels;
  const { event, ...rest } = changes;
  const parcels = before.map((parcel) =>
    parcel.id === id ? { ...parcel, ...rest, history: event ? [{ time: 'Just now', text: event }, ...parcel.history] : parcel.history } : parcel,
  );
  const drawer = element.closest('ana-drawer');
  if (drawer) drawer.open = false;
  const root = update(element, state, page, { parcels, toast, undo: undo ? before : null });
  part(root, 'toast').open = true;
  // What you pressed can be gone, so the focus goes to the title. A drawer first gives the focus back to its button.
  Promise.resolve(drawer?.updateComplete).then(() => setTimeout(() => root.querySelector('h1').focus({ preventScroll: true })));
  return root;
};

const openPart = (state, page, name, id) => ({ currentTarget }) => {
  part(update(currentTarget, state, page, { current: id }), name).open = true;
};
const toPage = (state, page) => (event) => {
  event.preventDefault();
  part(rootOf(event.currentTarget), 'toast').open = false;
  goTo(event.currentTarget, () => page(state));
};

/* The three drawers. They are about the parcel in `state.current`. */

const codeDrawer = (state, page) => {
  const { id, name, code, place, until, helper } = find(state, state.current);
  const have = ({ currentTarget }) => {
    const before = find(state, id);
    save(currentTarget, state, page, id, { status: 'delivered', where: 'You picked it up', when: 'Today', before, event: 'You picked it up' }, `Picked up: ${name}`, true);
  };
  return html`
    <ana-drawer data-part="code" heading=${`Your code for ${name}`}>
      ${code
        ? html`
            <div class="code">
              <p class="ana-text-3xl-semibold" aria-label=${[...code.replace(' ', '')].join(' ')}>${code}</p>
              <p class="muted">Show or say this at ${place.name}.</p>
            </div>
            <ana-list>
              <ana-list-item><p>Address</p><span slot="end" class="fact">${place.address}</span></ana-list-item>
              <ana-list-item><p>Open</p><span slot="end" class="fact">${place.open}</span></ana-list-item>
              <ana-list-item><p>Waits until</p><span slot="end" class="fact">${until}</span></ana-list-item>
            </ana-list>
            ${helper ? html`<p class="muted">${helper} has this code too.</p>` : nothing}
          `
        : nothing}
      <ana-button slot="actions" @click=${have}>I have it</ana-button>
    </ana-drawer>
  `;
};

const helperDrawer = (state, page) => {
  const { id, name, until } = find(state, state.current);
  const send = (event) => {
    event.preventDefault();
    const helper = new FormData(event.currentTarget).get('helper');
    save(event.currentTarget, state, page, id, { helper, event: `${helper} got the code from you` }, `${helper} has the code`);
  };
  return html`
    <ana-drawer data-part="helper" heading="Who picks it up?">
      <form @submit=${send}>
        <ana-radio-group variant="card" name="helper" label="People you trust" help=${`They get the code for ${name}, and not for your other parcels.`} required>
          ${friends.map((friend) => html`<ana-radio label=${friend.name} help=${friend.help} value=${friend.name}></ana-radio>`)}
        </ana-radio-group>
        <p class="muted">Waits until: ${until}</p>
        <ana-button-group label="Someone else"><ana-button type="submit">Send the code</ana-button></ana-button-group>
      </form>
    </ana-drawer>
  `;
};

const placeDrawer = (state, page) => {
  const { id, name, choice, choices = [] } = find(state, state.current);
  const change = (event) => {
    event.preventDefault();
    const { value, label, when } = choices.find(({ value }) => value === new FormData(event.currentTarget).get('place'));
    const first = newParcels().parcels.find((parcel) => parcel.id === id);
    if (value === choice) return void (event.currentTarget.closest('ana-drawer').open = false);
    save(event.currentTarget, state, page, id, { choice: value, when: when ?? first.when, event: `You changed it to: ${label.toLowerCase()}` }, `Changed: ${name}`);
  };
  return html`
    <ana-drawer data-part="place" heading=${`Change ${name.toLowerCase()}`}>
      <form @submit=${change}>
        <ana-radio-group variant="card" name="place" label="Place and time" .value=${choice ?? ''}>
          ${choices.map(({ value, label, help }) => html`<ana-radio label=${label} help=${help} value=${value}></ana-radio>`)}
        </ana-radio-group>
        <ana-button-group label="Place and time"><ana-button type="submit">Save</ana-button></ana-button-group>
      </form>
    </ana-drawer>
  `;
};

/** The frame of every page. */
const shell = (state, page, content) => {
  const home = (event) => {
    if (event.composedPath().some((element) => element.classList?.contains('brand'))) toPage(state, parcelsPage)(event);
  };
  const undo = ({ currentTarget }) => {
    currentTarget.closest('ana-toast').open = false;
    update(currentTarget, state, page, { parcels: state.undo, undo: null }).querySelector('h1').focus({ preventScroll: true });
  };
  return html`
    <div class="commonroom parcels">
      <ana-app-header brand="Doormat" href="#parcels" account=${me.name} photo=${photoOf(me.name)} @click=${home}></ana-app-header>
      <main>${content}</main>
      ${codeDrawer(state, page)} ${helperDrawer(state, page)} ${placeDrawer(state, page)}
      <ana-toast data-part="toast">
        ${state.toast}${state.undo ? html`<ana-button slot="actions" variant="text" size="sm" @click=${undo}>Undo</ana-button>` : nothing}
      </ana-toast>
    </div>
  `;
};

/** The status in a few words. The colour only says how much of a hurry it is. */
const badge = ({ status, lastDay, helper, solved }) => {
  if (status === 'missed') return html`<ana-badge tone="critical">Goes back</ana-badge>`;
  if (status === 'returning') return html`<ana-badge tone="info">${solved === 'again' ? 'Comes again' : 'Money back'}</ana-badge>`;
  if (status === 'delivered') return html`<ana-badge tone="positive">Delivered</ana-badge>`;
  if (status === 'coming') return html`<ana-badge>On its way</ana-badge>`;
  if (helper) return html`<ana-badge tone="info">${helper.split(' ')[0]} gets it</ana-badge>`;
  return lastDay ? html`<ana-badge tone="warning">Last day</ana-badge>` : html`<ana-badge tone="info">Ready</ana-badge>`;
};

const solutions = {
  again: 'It comes to Corner Books again, on Tuesday 19 January. You pay nothing extra.',
  money: 'You get your money back within 5 days after the shop has it.',
};

/** What matters now, in one sentence. */
const now = (parcel) => {
  const { status, place, until, when, where, choice, choices, solved } = parcel;
  if (status === 'ready') return `${place.name}, until ${until.replace('Today', 'today')}`;
  if (status === 'coming') return `${choices.find(({ value }) => value === choice).label.replace(', another day', '')}. ${when}`;
  if (status === 'missed') return 'Choose: send it again, or get your money back';
  if (status === 'returning') return solved === 'again' ? 'To Corner Books, Tuesday 19 January' : 'Within 5 days after the shop has it';
  return `${where}. ${when}`;
};

/* The first page: what you have to do, and then the rest. */

/** All parcels, in the order of what you have to do. */
export const parcelsPage = (state = newParcels()) => {
  const page = parcelsPage;
  const is = (...statuses) => state.parcels.filter(({ status }) => statuses.includes(status));
  const urgent = state.parcels.filter(({ status, lastDay, helper }) => status === 'missed' || (status === 'ready' && lastDay && !helper));
  const ready = is('ready').filter((parcel) => !urgent.includes(parcel));

  const rows = (title, parcels) =>
    parcels.length
      ? html`
          <ana-card>
            <h2 slot="heading">${title}</h2>
            <ana-list>
              ${parcels.map(
                (parcel) => html`
                  <ana-list-item>
                    <a class="ana-link ana-text-md-semibold" href=${`#${parcel.id}`} @click=${toPage(state, parcelPage(parcel.id))}>${parcel.name}</a>
                    <p class="ana-text-sm-regular muted">${now(parcel)}</p>
                    <span slot="end">${badge(parcel)}</span>
                  </ana-list-item>
                `,
              )}
            </ana-list>
          </ana-card>
        `
      : nothing;

  const urgentCard = (parcel) => html`
    <ana-card>
      <h3 slot="heading"><a class="ana-link" href=${`#${parcel.id}`} @click=${toPage(state, parcelPage(parcel.id))}>${parcel.name}</a></h3>
      <span slot="end">${badge(parcel)}</span>
      ${parcel.status === 'missed'
        ? html`
            <p>Nobody picked it up in time, so it goes back to ${parcel.shop}. You can still get it, or get your money back.</p>
            <a slot="actions" class="ana-link" href=${`#${parcel.id}`} @click=${toPage(state, parcelPage(parcel.id))}>Choose what happens now</a>
          `
        : html`
            <p>${parcel.place.name} closes at 18:00. After that, your parcel goes back to the shop.</p>
            <ana-button slot="actions" @click=${openPart(state, page, 'code', parcel.id)}>Show code</ana-button>
            <ana-button slot="actions" variant="secondary" @click=${openPart(state, page, 'helper', parcel.id)}>Ask someone else</ana-button>
          `}
    </ana-card>
  `;

  const remind = (name) => ({ currentTarget }) => (state.reminders[name] = currentTarget.checked);

  return shell(
    state,
    page,
    html`
      <div class="title">
        <h1 class="ana-text-3xl-semibold" tabindex="-1">Your parcels</h1>
        <p class="ana-text-md-regular muted">${today}</p>
      </div>
      <section class="part" aria-labelledby="todo">
        <h2 class="ana-text-2xl-semibold" id="todo">${urgent.length ? 'Do this today' : 'Nothing to do today'}</h2>
        ${urgent.length ? html`<div class="panels">${urgent.map(urgentCard)}</div>` : html`<p class="muted">You hear from us when that changes.</p>`}
      </section>
      <div class="project">
        <div class="part">
          ${rows('Ready to pick up', ready)} ${rows('On their way', is('coming', 'returning'))} ${rows('Delivered', is('delivered'))}
        </div>
        <div class="part">
          <ana-card>
            <h2 slot="heading">Remind me</h2>
            <ana-switch placement="end" label="When a parcel is ready" .checked=${state.reminders.ready} @change=${remind('ready')}></ana-switch>
            <ana-switch placement="end" label="The day before the last day" .checked=${state.reminders.before} @change=${remind('before')}></ana-switch>
            <ana-switch placement="end" label="On the last day" help="In the morning, and two hours before closing time" .checked=${state.reminders.last} @change=${remind('last')}></ana-switch>
          </ana-card>
        </div>
      </div>
    `,
  );
};

/* One parcel */

const readyCard = (state, page, parcel) => {
  const { id, name, place, until, later, helper } = parcel;
  const longer = ({ currentTarget }) => save(currentTarget, state, page, id, { until: later, later: '', lastDay: false, event: 'You asked for more time' }, `It now waits until ${later}`);
  const takeBack = ({ currentTarget }) => save(currentTarget, state, page, id, { helper: '', event: 'You pick it up yourself' }, `The code of ${helper} does not work anymore`);
  return html`
    <ana-card>
      <h2 slot="heading">${helper ? `${helper} picks it up` : 'Pick it up'}</h2>
      <ana-list>
        <ana-list-item><p>Place</p><span slot="end" class="fact">${place.name}<br />${place.address}</span></ana-list-item>
        <ana-list-item><p>Open</p><span slot="end" class="fact">${place.open}</span></ana-list-item>
        <ana-list-item><p>Waits until</p><span slot="end" class="fact ana-text-md-semibold">${until}</span></ana-list-item>
      </ana-list>
      <ana-button slot="actions" @click=${openPart(state, page, 'code', id)}>Show code</ana-button>
      ${helper
        ? html`<ana-button slot="actions" variant="secondary" @click=${takeBack}>Pick it up myself</ana-button>`
        : html`<ana-button slot="actions" variant="secondary" @click=${openPart(state, page, 'helper', id)}>Ask someone else</ana-button>`}
      ${later ? html`<ana-button slot="actions" variant="text" @click=${longer}>Get 3 more days</ana-button>` : nothing}
    </ana-card>
  `;
};

const comingCard = (state, page, parcel) => {
  const { id, choice, choices, when } = parcel;
  return html`
    <ana-card>
      <h2 slot="heading">${when}</h2>
      <p>${choices.find(({ value }) => value === choice).label}. ${['home', 'saturday'].includes(choice) ? 'Not there? Change it now, and nobody comes for nothing.' : 'You can still change this.'}</p>
      <ana-button slot="actions" variant="secondary" @click=${openPart(state, page, 'place', id)}>Change place or time</ana-button>
    </ana-card>
  `;
};

const missedCard = (state, page, { id, price }) => {
  const solve = (event) => {
    event.preventDefault();
    const solved = new FormData(event.currentTarget).get('solved');
    save(event.currentTarget, state, page, id, { status: 'returning', solved, event: solved === 'again' ? 'You asked to send it again' : 'You asked for your money back' }, solved === 'again' ? 'It comes again on Tuesday 19 January' : `You get ${price} back`);
  };
  return html`
    <ana-card>
      <h2 slot="heading">What do you want to do?</h2>
      <p>It waited until yesterday, 18:00. Nobody picked it up, so it goes back to the shop.</p>
      <form @submit=${solve}>
        <ana-radio-group variant="card" name="solved" label="Your choice" required>
          <ana-radio value="again" label="Send it again" help="To Corner Books, on Tuesday 19 January" end="Free"></ana-radio>
          <ana-radio value="money" label="Get my money back" help="Within 5 days after the shop has it" end=${price}></ana-radio>
        </ana-radio-group>
        <ana-button-group label="Your choice"><ana-button type="submit">Confirm</ana-button></ana-button-group>
      </form>
    </ana-card>
  `;
};

const returningCard = (state, page, { id, solved }) => {
  const again = ({ currentTarget }) => save(currentTarget, state, page, id, { status: 'missed', solved: '', event: 'You want to choose again' }, 'You can choose again');
  return html`
    <ana-card>
      <h2 slot="heading">${solved === 'again' ? 'It comes again' : 'You get your money back'}</h2>
      <p>${solutions[solved]}</p>
      <ana-button slot="actions" variant="secondary" @click=${again}>Choose something else</ana-button>
    </ana-card>
  `;
};

const deliveredCard = (state, page, { id, where, when, before }) => {
  const back = ({ currentTarget }) => save(currentTarget, state, page, id, { ...before, before: null }, 'It is back in your list');
  return html`
    <ana-card>
      <h2 slot="heading">${where}</h2>
      <p>${when}</p>
      ${before ? html`<ana-button slot="actions" variant="secondary" @click=${back}>I do not have it</ana-button>` : nothing}
    </ana-card>
  `;
};

const cards = { ready: readyCard, coming: comingCard, missed: missedCard, returning: returningCard, delivered: deliveredCard };
const pages = {};

/** One parcel: what you can do now, and what happened. The page is the same function every time, so it can draw itself again. */
export const parcelPage = (id) =>
  (pages[id] ??= (state = newParcels()) => {
    const page = pages[id];
    const parcel = find(state, id);
    return shell(
      Object.assign(state, { current: id }),
      page,
      html`
        <div class="title">
          <ana-breadcrumb>
            <ana-breadcrumb-item label="Your parcels" href="#parcels" @click=${toPage(state, parcelsPage)}></ana-breadcrumb-item>
            <ana-breadcrumb-item label=${parcel.name}></ana-breadcrumb-item>
          </ana-breadcrumb>
          <div class="people">
            <h1 class="ana-text-3xl-semibold" tabindex="-1">${parcel.name}</h1>
            ${badge(parcel)}
          </div>
        </div>
        <div class="project">
          <div class="part">
            ${cards[parcel.status](state, page, parcel)}
          </div>
          <div class="part">
            <ana-card>
              <h2 slot="heading">What happened</h2>
              <ana-timeline>${parcel.history.map(({ time, text }) => html`<ana-timeline-item time=${time} heading=${text}></ana-timeline-item>`)}</ana-timeline>
            </ana-card>
            <ana-card>
              <h2 slot="heading">About</h2>
              <ana-list>
                <ana-list-item><p>Shop</p><span slot="end" class="fact">${parcel.shop}</span></ana-list-item>
                <ana-list-item><p>Brought by</p><span slot="end" class="fact">${parcel.company}</span></ana-list-item>
                <ana-list-item><p>Number</p><span slot="end" class="fact">${parcel.number}</span></ana-list-item>
              </ana-list>
            </ana-card>
          </div>
        </div>
      `,
    );
  });
