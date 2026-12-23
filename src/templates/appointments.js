import { html, nothing, render } from 'lit';
import '../index.js';
import { goTo } from './commonroom.js';
import { date, dayName, firstDay, howLong, inWords, isBookable, isClosed, lastDay, money, nextDays, salon, timesOn, treatments } from './appointments-data.js';
import './appointments.css';

// The Good Cut, the site of a hairdresser. You choose what you want, when, and who you are, and you can change or cancel it later.
// Every page is a function that draws the same object, `visit`. There is no server, so `visit.booked` is what the hairdresser knows:
// while someone changes something, that stays the same until they save.

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const rootOf = (element) => element.closest('.appointments').parentElement;

const choices = ({ treatment, day, time, other, name, email, phone, note }) => ({ treatment, day, time, other, name, email, phone, note });

/** An appointment that is not made yet. `other` is true if someone looks for a day that is not in the list. */
export const newVisit = (start) => ({ treatment: '', day: '', time: '', other: false, name: '', email: '', phone: '', note: '', booked: null, message: '', ...start });

/** An appointment that is already made. */
export const bookedVisit = () => {
  const visit = newVisit({ treatment: 'cut', day: '2027-01-20', time: '16:00', name: 'Robin de Vries', email: 'robin@example.com' });
  return { ...visit, booked: choices(visit) };
};

const redraw = (element, page, visit) => {
  const root = rootOf(element);
  render(page(visit), root);
  return root;
};
const go = (page, visit) => ({ currentTarget }) => goTo(currentTarget, () => page(visit));

/** Shows that a button is busy, and says if someone is still there after that. */
const busy = async (button) => {
  if (button.loading) return false;
  button.loading = true;
  await wait(900);
  button.loading = false;
  return button.isConnected;
};

const when = ({ day, time }) => `${inWords(day)}, ${time}`;

/* The frame of every page */

const shell = (content) => html`
  <div class="commonroom appointments">
    <ana-app-header brand=${salon.name}></ana-app-header>
    <main>${content}</main>
  </div>
`;

/** What someone chose until now, in one line below the title. There is nothing to press, because every step has a button to go back. */
const chosen = (visit) => {
  const { name, minutes, price } = treatments[visit.treatment];
  return `${name}, ${howLong(minutes)}${visit.time ? `, on ${when(visit)}` : ''}. You pay ${money(price)} after.`;
};

/** One step when you book, or the same questions on their own when you change something. */
const step = (visit, number, title, content) => shell(html`
  ${visit.booked
    ? nothing
    : html`
        <ana-stepper label="Your appointment" current=${number} can-go-back @back=${({ currentTarget, detail }) => goTo(currentTarget, () => [treatmentPage, whenPage][detail - 1](visit))}>
          <ana-step label="Treatment"></ana-step>
          <ana-step label="Day and time"></ana-step>
          <ana-step label="Your details"></ana-step>
        </ana-stepper>
      `}
  <div class="title">
    <h1 class="ana-text-3xl-semibold" tabindex="-1">${title}</h1>
    ${visit.booked
      ? html`<p class="ana-text-md-regular muted">You have an appointment on ${when(visit.booked)}. It stays like that until you save.</p>`
      : number > 1
        ? html`<p class="ana-text-md-regular muted">${chosen(visit)}</p>`
        : nothing}
  </div>
  <div class="task">${content}</div>
`);

const buttons = (visit, next, back, page) => {
  const keep = ({ currentTarget }) => {
    Object.assign(visit, visit.booked);
    goTo(currentTarget, () => appointmentPage(visit));
  };
  return html`
    <ana-button-group label="Go on or back">
      <ana-button type="submit">${visit.booked ? 'Save change' : next}</ana-button>
      ${visit.booked
        ? html`<ana-button variant="ghost" @click=${keep}>Do not change it</ana-button>`
        : back
          ? html`<ana-button variant="ghost" @click=${go(page, visit)}>${back}</ana-button>`
          : nothing}
    </ana-button-group>
  `;
};

/** Saves the change, goes back to the appointment, and says what changed. */
const save = async (form, visit) => {
  if (!(await busy(form.querySelector('[type="submit"]')))) return;
  const { booked } = visit;
  const now = choices(visit);
  const changed = Object.keys(now).some((key) => key !== 'other' && now[key] !== booked[key]);
  visit.message = '';
  if (changed) {
    if (now.day !== booked.day || now.time !== booked.time) visit.message = `Changed to ${when(now)}`;
    else if (now.treatment !== booked.treatment) visit.message = `Changed to ${treatments[now.treatment].name}`;
    else visit.message = 'Your details are changed';
  }
  visit.booked = now;
  const root = rootOf(form);
  goTo(form, () => appointmentPage(visit));
  if (changed) root.querySelector('ana-toast').open = true;
};

/* 1. What you want */

export const treatmentPage = (visit) => {
  const choose = ({ currentTarget }) => {
    visit.treatment = currentTarget.value;
  };
  const next = (event) => {
    event.preventDefault();
    const fits = timesOn(visit.day, visit.treatment);
    // The time that someone chose can be too short now, so it does not count anymore.
    if (!fits.includes(visit.time)) visit.time = '';
    if (!fits.length) Object.assign(visit, { day: '', other: false });
    else if (!nextDays(visit.treatment).includes(visit.day)) visit.other = true;
    if (visit.booked && visit.time) save(event.currentTarget, visit);
    else goTo(event.currentTarget, () => whenPage(visit));
  };
  return step(
    visit,
    1,
    visit.booked ? 'Change the treatment' : 'What would you like?',
    html`
      <form @submit=${next}>
        <ana-radio-group variant="card" label="Treatments" name="treatment" .value=${visit.treatment} required @change=${choose}>
          ${Object.entries(treatments).map(
            ([id, { name, text, minutes, price }]) => html`<ana-radio value=${id} label=${name} help=${`${text}. Takes ${howLong(minutes)}.`} end=${money(price)}></ana-radio>`,
          )}
        </ana-radio-group>
        ${buttons(visit, 'Choose a day')}
      </form>
    `,
  );
};

/* 2. When you come */

/** Why there is no time on a day. The field itself already says it if a day is too early or too late. */
const problemWith = ({ other, day, treatment }) => {
  if (!other || !day || !isBookable(day) || timesOn(day, treatment).length) return '';
  if (isClosed(day)) return 'We are closed on Sunday and Monday. Choose another day.';
  return `There is no time left for this on ${inWords(day)}. Choose another day.`;
};

export const whenPage = (visit) => {
  const { treatment, day, other, time } = visit;
  const { name, minutes } = treatments[treatment];
  const days = nextDays(treatment);
  const times = timesOn(day, treatment);

  const chooseDay = ({ currentTarget }) => {
    const { value } = currentTarget;
    Object.assign(visit, { other: value === 'other', day: value === 'other' ? '' : value, time: '' });
    redraw(currentTarget, whenPage, visit);
  };
  const chooseDate = ({ currentTarget }) => {
    if (currentTarget.value === visit.day) return;
    Object.assign(visit, { day: currentTarget.value, time: '' });
    redraw(currentTarget, whenPage, visit);
  };
  const chooseTime = ({ currentTarget }) => {
    visit.time = currentTarget.value;
    redraw(currentTarget, whenPage, visit);
  };
  const next = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    // The error is already below the field, so only the focus has to go there.
    if (problemWith(visit)) form.querySelector('ana-text-field').focus();
    else if (visit.booked) save(form, visit);
    else goTo(form, () => detailsPage(visit));
  };

  return step(
    visit,
    2,
    visit.booked ? 'Change the day or time' : 'When do you want to come?',
    html`
      ${visit.booked && treatment !== visit.booked.treatment
        ? html`<ana-banner tone="info"><p>With ${name}, your appointment takes ${howLong(minutes)}. That does not fit on ${when(visit.booked)}, so choose a new time.</p></ana-banner>`
        : nothing}
      <form @submit=${next}>
        <ana-radio-group variant="tile" label="Day" name="day" .value=${other ? 'other' : day} required @change=${chooseDay}>
          ${days.map((option) => html`<ana-radio value=${option} label=${dayName(option)} help=${date(option)}></ana-radio>`)}
          <ana-radio value="other" label="Another" help="day"></ana-radio>
        </ana-radio-group>
        ${other
          ? html`
              <ana-text-field
                class="short"
                type="date"
                label="Which day?"
                name="date"
                help="From Tuesday to Saturday, until 14 April."
                min=${firstDay}
                max=${lastDay}
                .value=${day}
                .error=${problemWith(visit)}
                required
                @change=${chooseDate}
              ></ana-text-field>
            `
          : nothing}
        ${times.length
          ? html`
              <ana-radio-group variant="tile" label="Time" name="time" .value=${time} required @change=${chooseTime}>
                ${times.map((option) => html`<ana-radio value=${option} label=${option}></ana-radio>`)}
              </ana-radio-group>
            `
          : nothing}
        <p class="ana-text-sm-regular muted" role="status">
          ${times.length ? `${times.length} ${times.length === 1 ? 'time' : 'times'} free on ${inWords(day)}.` : 'Choose a day, and you see the times that are free.'}
        </p>
        ${buttons(visit, 'Fill in your details', 'Back to treatments', treatmentPage)}
      </form>
    `,
  );
};

/* 3. Who you are */

export const detailsPage = (visit) => {
  const remember = ({ target }) => {
    if (['name', 'email', 'phone', 'note'].includes(target.name)) visit[target.name] = target.value;
  };
  const book = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (visit.booked) return void save(form, visit);
    if (!(await busy(form.querySelector('[type="submit"]')))) return;
    Object.assign(visit, { booked: choices(visit), message: '' });
    goTo(form, () => appointmentPage(visit));
  };
  return step(
    visit,
    3,
    visit.booked ? 'Change your details' : 'Who can we expect?',
    html`
      <form @submit=${book} @input=${remember}>
        <ana-card>
          <ana-text-field label="Name" name="name" autocomplete="name" .value=${visit.name} required></ana-text-field>
          <div class="names">
            <ana-text-field label="Email" name="email" type="email" autocomplete="email" help="For the confirmation." .value=${visit.email} required></ana-text-field>
            <ana-text-field label="Phone" name="phone" type="tel" autocomplete="tel" help="Only if something changes on the day itself." .value=${visit.phone} optional></ana-text-field>
          </div>
          <ana-text-area label="What should we know?" name="note" help="Like very long hair, or a photo that you bring." .value=${visit.note} optional></ana-text-area>
        </ana-card>
        ${buttons(visit, 'Book appointment', 'Back to day and time', whenPage)}
      </form>
    `,
  );
};

/* 4. It is booked. Later, this is also the page to change or cancel it. */

export const appointmentPage = (visit) => {
  const { booked } = visit;
  const { name, text, minutes, price } = treatments[booked.treatment];

  const change = (page) => (event) => {
    event.preventDefault();
    goTo(event.currentTarget, () => page(visit));
  };
  // The link says what it changes, also to someone who only hears the links.
  const row = (what, title, more, page) => html`
    <ana-list-item>
      <p class="ana-text-sm-regular muted">${what}</p>
      <p class="ana-text-md-semibold">${title}</p>
      <p class="ana-text-sm-regular muted">${more}</p>
      <a slot="end" class="ana-link ana-text-sm-semibold" href="#change" aria-label=${`Change ${what.toLowerCase()}`} @click=${change(page)}>Change</a>
    </ana-list-item>
  `;
  const modal = (element) => rootOf(element).querySelector('ana-modal');
  const ask = ({ currentTarget }) => (modal(currentTarget).open = true);
  const keep = ({ currentTarget }) => (modal(currentTarget).open = false);
  const cancel = async ({ currentTarget }) => {
    const dialog = modal(currentTarget);
    // Someone can close it in the meantime, and then the appointment stays.
    if (!(await busy(currentTarget)) || !dialog.open) return;
    dialog.open = false;
    // The modal first gives the focus back to its button. After that, it can go to the new title.
    await dialog.updateComplete;
    goTo(dialog, () => cancelledPage(visit));
  };

  return shell(html`
    <div class="title">
      <h1 class="ana-text-3xl-semibold" tabindex="-1">You are booked for ${when(booked)}</h1>
      <p class="ana-text-md-regular muted">The confirmation is on its way to ${booked.email}. It has a link to this page, so you can change or cancel later.</p>
    </div>
    <div class="project">
      <ana-card>
        <h2 slot="heading">Your appointment</h2>
        <ana-list>
          ${row('Day and time', when(booked), `Takes ${howLong(minutes)}.`, whenPage)} ${row('Treatment', `${name}, ${money(price)}`, `${text}. You pay after.`, treatmentPage)}
          ${row('Your details', booked.name, [booked.email, booked.phone, booked.note].filter(Boolean).join(', '), detailsPage)}
        </ana-list>
        <ana-button slot="actions" variant="secondary" @click=${ask}>Cancel appointment</ana-button>
      </ana-card>
      <ana-card>
        <h2 slot="heading">Where we are</h2>
        <ana-facts>
          <ana-fact label="Address">${salon.address}</ana-fact>
          <ana-fact label="Open">${salon.open}</ana-fact>
          <ana-fact label="Phone">${salon.phone}</ana-fact>
        </ana-facts>
      </ana-card>
    </div>
    <ana-modal heading="Cancel your appointment?">
      <p>${name} on ${when(booked)}. Someone else can take this time after that.</p>
      <ana-button slot="actions" variant="critical" @click=${cancel}>Cancel appointment</ana-button>
      <ana-button slot="actions" variant="ghost" @click=${keep}>Keep it</ana-button>
    </ana-modal>
    <ana-toast>${visit.message}</ana-toast>
  `);
};

/* 5. It is cancelled */

export const cancelledPage = ({ booked }) => {
  const { name, email, phone } = booked;
  const again = newVisit({ name, email, phone });
  return shell(html`
    <div class="task">
      <div class="title">
        <h1 class="ana-text-3xl-semibold" tabindex="-1">Your appointment is cancelled</h1>
        <p class="ana-text-md-regular muted">We do not expect you on ${when(booked)}, and you pay nothing. We send this to ${email} too.</p>
      </div>
      <ana-card>
        <h2 slot="heading">Another time?</h2>
        <p>Your details are already filled in.</p>
        <ana-button slot="actions" @click=${({ currentTarget }) => goTo(currentTarget, () => treatmentPage(again))}>Book a new appointment</ana-button>
      </ana-card>
    </div>
  `);
};
