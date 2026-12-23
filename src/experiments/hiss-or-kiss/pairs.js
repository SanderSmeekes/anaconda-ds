import { html, nothing } from 'lit';

// Every card is one question about a real page, with two answers. The two pages are the same, except for that one thing.
// `ask` is the question, and `place` says where someone is and what they want. `name` says what is different, and never which one is better.
// Both answers have to be good enough that a real team could choose them. If one is clearly wrong, it is not a question.
// Read docs/hiss-or-kiss.md before you add, change or settle a card.

// A page on a phone, with the same frame as the example pages.
const page = (brand, title, content, intro) => html`
  <div class="commonroom">
    <ana-app-header brand=${brand}></ana-app-header>
    <main>
      <div class="title">
        <h1 class="ana-text-3xl-semibold">${title}</h1>
        ${intro ? html`<p class="ana-text-md-regular muted">${intro}</p>` : nothing}
      </div>
      ${content}
    </main>
  </div>
`;
const steps = (names, current, title, content) => html`
  <div class="commonroom">
    <ana-app-header brand="The Good Cut"></ana-app-header>
    <main>
      <ana-stepper label="Your appointment" current=${current}>${names.map((name) => html`<ana-step label=${name}></ana-step>`)}</ana-stepper>
      <h1 class="ana-text-3xl-semibold">${title}</h1>
      ${content}
    </main>
  </div>
`;
const card = (heading, content, actions = nothing) => html`<ana-card><h2 slot="heading">${heading}</h2>${content} ${actions}</ana-card>`;
const field = (label, value = '', rest = {}) =>
  html`<ana-text-field label=${label} .value=${value} help=${rest.help ?? ''} error=${rest.error ?? ''} ?optional=${rest.optional}></ana-text-field>`;
const go = (name, more = nothing) => html`<ana-button-group label="Go on"><ana-button>${name}</ana-button>${more}</ana-button-group>`;
const tiles = (label, options, value = '') => html`
  <ana-radio-group variant="tile" label=${label} value=${value}>
    ${options.map(([name, help = '', full = false]) => html`<ana-radio value=${name + help} label=${name} help=${help} ?disabled=${full}></ana-radio>`)}
  </ana-radio-group>
`;
const row = (title, text, end = nothing, start = nothing) => html`
  <ana-list-item>${start}<p class="ana-text-md-semibold">${title}</p><p class="ana-text-sm-regular muted">${text}</p>${end}</ana-list-item>
`;
const badge = (tone, text) => html`<ana-badge slot="end" tone=${tone}>${text}</ana-badge>`;
const link = (text, slot = nothing) => html`<a class="ana-link ana-text-sm-semibold" href="#there" slot=${slot}>${text}</a>`;

// We do not have a calendar yet (issue 64), so this one is only a drawing.
// The first of January 2027 is a Friday. Sunday and Monday are closed.
const isFull = (day) => day < 15 || [0, 6].includes((day + 3) % 7);
const month = () => html`
    <ana-card>
      <h2 slot="heading">January 2027</h2>
      <div class="hk-month" role="img" aria-label="A month. The days from 15 January are free, except for Sundays and Mondays.">
        ${['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => html`<span class="ana-text-sm-regular muted">${day}</span>`)}
        ${Array.from({ length: 4 }, () => html`<span></span>`)}
        ${Array.from({ length: 31 }, (_, index) => index + 1).map((day) => html`<span class="ana-text-md-semibold" data-day=${day === 20 ? 'chosen' : isFull(day) ? 'full' : 'free'}>${day}</span>`)}
      </div>
    </ana-card>
`;
const times = () => tiles('Time', [['14:00'], ['14:30'], ['15:00'], ['15:30'], ['16:00']]);

const deliver = (chosen) =>
  page(
    'Commonroom',
    'Where should it go?',
    html`
      <ana-radio-group variant="card" label="Your addresses" value=${chosen}>
        <ana-radio value="home" label="Home" help="Lime Street 12, Amsterdam"></ana-radio>
        <ana-radio value="work" label="Work" help="Harbour Road 80, Amsterdam"></ana-radio>
        <ana-radio value="new" label="Another address"></ana-radio>
      </ana-radio-group>
      ${go('Choose delivery')}
    `,
  );
const details = html`${field('Name', 'Robin de Vries')} ${field('Email', 'robin@example.com')} ${field('Phone', '', { optional: true })}`;
const treatments = html`
  <ana-radio-group label="Treatment" value="cut">
    <ana-radio value="cut" label="Cut" end="€42.00"></ana-radio>
    <ana-radio value="clippers" label="Clipper cut" end="€26.00"></ana-radio>
    <ana-radio value="colour" label="Colour and cut" end="€115.00"></ana-radio>
  </ana-radio-group>
`;
const signUp = (error) =>
  page(
    'Commonroom',
    'Make an account',
    html`<ana-card>${field('Name', 'Robin de Vries')} ${field('Email', 'robin@example', { error })}<ana-text-field type="password" label="Password" help="At least 12 characters."></ana-text-field></ana-card>${go('Make account')}`,
  );
const orders = (end) =>
  page(
    'Commonroom',
    'Your orders',
    html`
      <ana-card>
        <ana-list>
          ${row('Print: The museum', '14 January, €24.00', badge('info', 'On its way'))} ${row('Notebook: Fewer colours', '2 January, €19.00', badge('positive', 'Delivered'))}
        </ana-list>
      </ana-card>
      ${end}
    `,
    'You have 84 orders.',
  );
const parcels = (when) =>
  page(
    'Doormat',
    'Your parcels',
    html`
      <ana-card>
        <ana-list>
          ${row('Running shoes', when[0])} ${row('Desk lamp', when[1])} ${row('Cookbook', when[2])} ${row('Coffee beans', when[3])}
        </ana-list>
      </ana-card>
    `,
  );
const projects = (open) =>
  page(
    'Commonroom',
    'Projects',
    html`<ana-card><ana-list>${[['New website', 'Changed today by Noor'], ['Posters for the summer', 'Changed yesterday by Sam'], ['Museum tickets', 'Changed on 8 January by you']].map(open)}</ana-list></ana-card>`,
  );
const bell = (from, what, when, isNew) => row(from, `${what} ${when}`, isNew ? badge('info', 'New') : nothing);

export const pairs = {
  // Round 1: booking and buying
  'day-first-free': {
    ask: 'How do you choose a day?',
    place: 'You book a hairdresser. Some days are full or closed.',
    left: { name: 'The first free days', render: () => steps(['Treatment', 'Day and time', 'Your details'], 2, 'When do you want to come?', html`${tiles('Day', [['Friday', '15 January'], ['Saturday', '16 January'], ['Tuesday', '19 January'], ['Wednesday', '20 January'], ['Friday', '22 January'], ['Another', 'day']], 'Wednesday20 January')} ${times()} ${go('Fill in your details')}`) },
    right: { name: 'A whole month', render: () => steps(['Treatment', 'Day and time', 'Your details'], 2, 'When do you want to come?', html`${month()} ${times()} ${go('Fill in your details')}`) },
  },
  'address-chosen': {
    ask: 'Is something chosen already?',
    place: 'You buy something. Last time, it went to your home.',
    left: { name: 'Home is chosen already', render: () => deliver('home') },
    right: { name: 'You choose it yourself', render: () => deliver('') },
  },
  'steps-or-page': {
    ask: 'A few steps, or one page?',
    place: 'You book a hairdresser. You choose a treatment and a time, and you give your name.',
    left: { name: 'One question on each page', render: () => steps(['Treatment', 'Time', 'Your details'], 1, 'What would you like?', html`${treatments} ${go('Choose a time')}`) },
    right: { name: 'Everything on one page', render: () => page('The Good Cut', 'Book an appointment', html`${card('Treatment', treatments)} ${card('Time', times())} ${card('Your details', details)} ${go('Book appointment')}`) },
  },
  'button-stays': {
    ask: 'Where is the button that goes on?',
    place: 'You are on your phone, and the page is longer than your screen.',
    left: { name: 'At the end of the page', render: () => page('Commonroom', 'Your cart', html`${cartCards()} ${go('Go to checkout, €55.50')}`) },
    right: { name: 'Always at the bottom of your screen', render: () => html`${page('Commonroom', 'Your cart', cartCards())}<div class="hk-stays">${go('Go to checkout, €55.50')}</div>` },
  },
  'error-when': {
    ask: 'When do you hear that something is wrong?',
    place: 'You make an account. You typed your email without the end, and you are in the next field now.',
    left: { name: 'Right after you leave the field', render: () => signUp('Enter your full email address, like robin@example.com.') },
    right: { name: 'Only when you press the button', render: () => signUp('') },
  },

  // Round 2: lists, and finding something
  'nothing-found': {
    ask: 'What do you see if there is nothing?',
    place: 'You looked for “lighthouse” in the shop, and there is nothing with that name.',
    left: { name: 'What to do now', render: () => page('Commonroom', 'Nothing for “lighthouse”', html`<ana-card><p class="ana-text-md-regular">Try another word, or look at everything in the shop.</p><ana-button slot="actions" variant="secondary">See everything</ana-button></ana-card>`) },
    right: { name: 'Something else you may like', render: () => page('Commonroom', 'Nothing for “lighthouse”', card('Other people like', html`<ana-list>${row('Postcards: A week on a boat', '€12.50')} ${row('Print: The museum', '€24.00')} ${row('Print: The park', '€24.00')}</ana-list>`)) },
  },
  'search-before': {
    ask: 'What do you see before you type?',
    place: 'You pressed the search. You did not type anything yet.',
    left: { name: 'What you looked for before', render: () => page('Commonroom', 'Search', html`<ana-search label="Search stories and people"></ana-search>${card('You looked for', html`<ana-list>${['museum', 'boat', 'Sam Bakker'].map((word) => html`<ana-list-item><p>${word}</p></ana-list-item>`)}</ana-list>`)}`) },
    right: { name: 'What many people look for', render: () => page('Commonroom', 'Search', html`<ana-search label="Search stories and people"></ana-search>${card('Many people look for', html`<ana-list>${['opening hours', 'new posters', 'the museum in the evening'].map((word) => html`<ana-list-item><p>${word}</p></ana-list-item>`)}</ana-list>`)}`) },
  },
  'long-list': {
    ask: 'How do you see the rest of a long list?',
    place: 'You look for something that you bought last year.',
    left: { name: 'A button that adds more', render: () => orders(html`<ana-button variant="secondary" style="justify-self: center">Show 10 more</ana-button>`) },
    right: { name: 'Pages with numbers', render: () => orders(html`<div class="hk-pages" role="group" aria-label="Pages"><ana-button size="sm" variant="secondary">1</ana-button><ana-button size="sm" variant="ghost">2</ana-button><ana-button size="sm" variant="ghost">3</ana-button><ana-button size="sm" variant="ghost">Next</ana-button></div>`) },
  },
  'date-words': {
    ask: 'How do you write a day?',
    place: 'It is Thursday 14 January. You want to know when you have to go out for your parcels.',
    left: { name: 'In words, from today', render: () => parcels(['Pick it up today', 'Comes tomorrow', 'Pick it up in the next 4 days', 'Came 2 days ago']) },
    right: { name: 'The date', render: () => parcels(['Pick it up on Thursday 14 January', 'Comes on Friday 15 January', 'Pick it up until Monday 18 January', 'Came on Tuesday 12 January']) },
  },
  'row-opens': {
    ask: 'How do you see that you can open a row?',
    place: 'You want to open one of your projects.',
    left: { name: 'The name is a link', render: () => projects(([name, text]) => html`<ana-list-item><p><a class="ana-link ana-text-md-semibold" href="#there">${name}</a></p><p class="ana-text-sm-regular muted">${text}</p></ana-list-item>`) },
    right: { name: 'The whole row, with an arrow', render: () => projects(([name, text]) => row(name, text, html`<ana-icon slot="end" icon="next"></ana-icon>`)) },
  },

  // Round 3: after you did something, and your own things
  'after-booking': {
    ask: 'Where do you go when it worked?',
    place: 'You booked a hairdresser. You just pressed the last button.',
    left: { name: 'A page that says it worked', render: () => page('The Good Cut', 'You are booked', html`${card('Your appointment', html`<ana-facts><ana-fact label="When">Wednesday 20 January, 16:00</ana-fact><ana-fact label="Treatment">Cut, €42.00</ana-fact><ana-fact label="Where">Elm Street 12</ana-fact></ana-facts>`)}`, 'The confirmation is on its way to robin@example.com.') },
    right: { name: 'Your list, with a message', render: () => page('The Good Cut', 'Your appointments', html`<ana-banner tone="positive"><p>You are booked for Wednesday 20 January, 16:00.</p></ana-banner>${card('Coming up', html`<ana-list>${row('Wednesday 20 January, 16:00', 'Cut, €42.00', link('Change', 'end'))}</ana-list>`)} ${card('Before', html`<ana-list>${row('2 December 2026', 'Cut, €42.00')} ${row('21 October 2026', 'Cut, €42.00')}</ana-list>`)}`) },
  },
  'why-leave': {
    ask: 'When do you ask why someone leaves?',
    place: 'You want to stop your subscription, and the team wants to know why.',
    left: { name: 'Before you can stop', render: () => page('Commonroom', 'Cancel your subscription', html`<ana-card>${why()}</ana-card><ana-button-group label="Stop or stay"><ana-button variant="critical">Cancel subscription</ana-button><ana-button variant="ghost">Keep it</ana-button></ana-button-group>`) },
    right: { name: 'After you stopped', render: () => page('Commonroom', 'Your subscription stops', html`<ana-card>${why()}<ana-button slot="actions" variant="secondary">Send answer</ana-button></ana-card>`, 'You keep Pro until 20 January 2027.') },
  },
  'details-fields': {
    ask: 'Can you change your details right away?',
    place: 'You look at your profile. You do not change it often.',
    left: { name: 'Everything is a field', render: () => page('Commonroom', 'Your profile', html`<ana-card>${details}<ana-button slot="actions">Save changes</ana-button></ana-card>`) },
    right: { name: 'Text first, with a link to change it', render: () => page('Commonroom', 'Your profile', html`<ana-card><ana-list>${row('Name', 'Robin de Vries', link('Change', 'end'))} ${row('Email', 'robin@example.com', link('Change', 'end'))} ${row('Phone', 'Not filled in', link('Add', 'end'))}</ana-list></ana-card>`) },
  },
  'new-messages': {
    ask: 'How do you see what is new?',
    place: 'You open your notifications. Two of them are new.',
    left: { name: 'Two groups: new, and earlier', render: () => page('Commonroom', 'Notifications', html`${card('New', html`<ana-list>${bell('Noor Visser', 'wrote a comment', 'today')} ${bell('Sam Bakker', 'added you to a project', 'today')}</ana-list>`)} ${card('Earlier', html`<ana-list>${bell('Your order', 'was delivered', 'yesterday')} ${bell('Mia Chen', 'added a photo', 'on Monday')}</ana-list>`)}`) },
    right: { name: 'One list, and each new one says so', render: () => page('Commonroom', 'Notifications', html`<ana-card><ana-list>${bell('Noor Visser', 'wrote a comment', 'today', true)} ${bell('Sam Bakker', 'added you to a project', 'today', true)} ${bell('Your order', 'was delivered', 'yesterday')} ${bell('Mia Chen', 'added a photo', 'on Monday')}</ana-list></ana-card>`) },
  },
  'first-time': {
    ask: 'What does an empty page look like?',
    place: 'You are new, and you open Projects for the first time.',
    left: { name: 'A few words and a button', render: () => page('Commonroom', 'Projects', html`<ana-card><h2 slot="heading">You have no projects yet</h2><p class="ana-text-md-regular">A project is a place for photos, files and comments about one thing.</p><ana-button slot="actions">Create project</ana-button></ana-card>`) },
    right: { name: 'An example that is filled in', render: () => page('Commonroom', 'Projects', html`<ana-card><h2 slot="heading">Example: a new website</h2><p class="ana-text-md-regular">Look around, and delete it when you are done.</p><ana-list>${row('3 photos', 'Added by Noor')} ${row('2 comments', 'The last one is from today')}</ana-list><ana-button slot="actions">Open example</ana-button><ana-button slot="actions" variant="ghost">Create project</ana-button></ana-card>`) },
  },
};

function cartCards() {
  const thing = (name, count, price) => row(name, `${count} × ${price}`, html`<ana-quantity slot="end" size="sm" label=${`How many: ${name}`} value=${count}></ana-quantity>`);
  return html`
    ${card('Things', html`<ana-list>${thing('Print: The museum', 1, '€24.00')} ${thing('Postcards: A week on a boat', 1, '€12.50')} ${thing('Notebook: Fewer colours', 2, '€9.50')}</ana-list>`)}
    ${card('What you pay', html`<ana-facts><ana-fact label="Products">€55.50</ana-fact><ana-fact label="Delivery">Not chosen yet</ana-fact><ana-fact label="So far" total>€55.50</ana-fact></ana-facts>`)}
  `;
}
function why() {
  return html`<ana-radio-group label="Why do you leave?" help="You can skip this."><ana-radio value="a" label="I do not use it enough"></ana-radio><ana-radio value="b" label="It costs too much"></ana-radio><ana-radio value="c" label="Something is missing"></ana-radio></ana-radio-group>`;
}

// A round has five cards about the same part of the site.
export const roundNames = ['Booking and buying', 'Lists, and finding something', 'After you did something'];
export const rounds = [
  ['day-first-free', 'address-chosen', 'steps-or-page', 'button-stays', 'error-when'],
  ['nothing-found', 'search-before', 'long-list', 'date-words', 'row-opens'],
  ['after-booking', 'why-leave', 'details-fields', 'new-messages', 'first-time'],
];
