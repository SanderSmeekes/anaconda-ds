import { html } from 'lit';

// Every card is a gap: something the system has no rule for yet, or a rule we are not sure about.
// `text` says what a picture cannot show. It never says what is right.
// If a card is about a rule we already have, `rule` is its topic, and `against` has the answers that do not fit with it.
// Read docs/hiss-or-kiss.md before you add, change or settle a card.

const card = (heading, content, actions) => html`
  <ana-card>
    <h2 slot="heading">${heading}</h2>
    ${content} ${actions}
  </ana-card>
`;
const field = (label, rest = {}) =>
  html`<ana-text-field label=${label} .value=${rest.value ?? ''} error=${rest.error ?? ''}></ana-text-field>`;
// The same place at two moments, for something that changes when you press it.
const moments = (...parts) => html`<div class="hk-moments">${parts.map(([title, content]) => html`<div><p class="ana-text-sm-semibold">${title}</p>${content}</div>`)}</div>`;
const fiveFields = ['Name', 'Company', 'Street and number', 'Postcode', 'City'].map((label) => field(label));

// Not an import, because the scripts in Node read this file too.
const museum = new URL('../../blocks/images/museum.svg', import.meta.url).href;
const boat = new URL('../../blocks/images/boat.svg', import.meta.url).href;
const plant = new URL('../../blocks/images/plant.svg', import.meta.url).href;
const letters = new URL('../../blocks/images/letters.svg', import.meta.url).href;

// Parts that more than one card uses.
const phone = (content) => html`
  <div style="display: grid; gap: var(--ana-space-4); width: 320px; max-width: 100%; justify-self: center">
    <h2 class="ana-text-2xl-semibold" style="margin: 0">Stories</h2>
    ${content}
    ${card('A museum ticket in two steps', html`<p>We took three steps out of the form.</p>`)}
  </div>
`;
const filters = () => html`
  <ana-filter label="Topics" .value=${['design']}>
    ${['Design', 'People', 'Technology', 'Travel', 'Food', 'Music'].map((name) => html`<ana-filter-option label=${name} value=${name.toLowerCase()}></ana-filter-option>`)}
  </ana-filter>
`;
const searching = (below) => html`<ana-search label="Search stories and people"></ana-search>${below}`;
const views = (names) => html`
  <ana-tabs label="Pages">
    ${names.map((name) => html`<ana-tab label=${name}><ana-list>${['Home', 'Contact', 'Prices'].map((title) => html`<ana-list-item><p>${title}</p></ana-list-item>`)}</ana-list></ana-tab>`)}
  </ana-tabs>
`;
const paying = (back) => html`
  <ana-stepper label="Your order" current="3">${['You', 'Delivery', 'Payment', 'Check'].map((name) => html`<ana-step label=${name}></ana-step>`)}</ana-stepper>
  ${card('How do you want to pay?', html`<ana-radio-group label="Pay with" value="bank"><ana-radio value="bank" label="Bank account"></ana-radio><ana-radio value="card" label="Card"></ana-radio></ana-radio-group>`, html`<ana-button slot="actions">Go to the last step</ana-button>${back}`)}
`;
const bars = () => html`<div style="display: grid; gap: var(--ana-space-4)"><ana-meter label="Food" end="€62.30" percent="35"></ana-meter><ana-meter label="Travel" end="€26.70" percent="15"></ana-meter><ana-meter label="Bills" end="€89.00" percent="50"></ana-meter></div>`;
const addresses = (chosen) =>
  card(
    'Where should it go?',
    html`<ana-radio-group label="Your addresses" value=${chosen}><ana-radio value="home" label="Home" help="Lime Street 12, Amsterdam"></ana-radio><ana-radio value="work" label="Work" help="Harbour Road 80, Amsterdam"></ana-radio></ana-radio-group>`,
    html`<ana-button slot="actions">Choose delivery</ana-button>`,
  );
const ordering = (below, inCard) => {
  const button = html`<ana-button slot="actions">Go to payment</ana-button>`;
  return html`
    <div class="hk-moments">
      ${card('Your email', field('Email'), below ? button : '')}
      ${card('What you pay', html`<ana-list><ana-list-item><p>Products</p><span slot="end">€24.00</span></ana-list-item><ana-list-item><p>Total</p><span slot="end">€27.95</span></ana-list-item></ana-list>`, inCard ? button : '')}
    </div>
  `;
};
const lake = html`
  <svg viewBox="0 0 320 180" role="img" aria-label="A map of a lake" style="display: block; border-radius: var(--ana-radius-lg); background: var(--ana-color-feedback-info-background); font: 600 9px var(--ana-font-family-body)">
    <g fill="var(--ana-color-feedback-positive-background)" stroke="var(--ana-color-border-default)">
      <path d="M-5-5H150L128 38 146 70 104 104 92 140 60 185H-5Z" />
      <path d="M325-5H232L252 40 226 92 250 130 206 185H325Z" />
    </g>
    <path d="M96 138 134 98 160 34" fill="none" stroke="var(--ana-color-feedback-info-text)" stroke-width="2" stroke-dasharray="4 4" />
    <g fill="var(--ana-color-text-default)">
      <circle cx="90" cy="142" r="4" /><text text-anchor="end" x="80" y="145">Amsterdam</text>
      <circle cx="106" cy="100" r="4" /><text text-anchor="end" x="96" y="103">Volendam</text>
      <circle cx="140" cy="28" r="4" /><text text-anchor="end" x="130" y="31">Enkhuizen</text>
    </g>
  </svg>
`;
const boatStory = (map) => html`<p class="ana-text-md-regular">We started in Amsterdam, went past Volendam, and turned around at Enkhuizen.</p>${map}<p class="ana-text-md-regular">Next year we stop at a town every day.</p>`;
const slides = (style) => html`
  <ana-carousel label="The week in four drawings">${[museum, boat, plant, letters].map((address) => html`<ana-media style=${style}><img src=${address} alt="" /></ana-media>`)}</ana-carousel>
`;
const picture = (caption, credit) => html`
  <p class="ana-text-md-regular">We took three steps out of the form, and more people finished it.</p>
  <ana-media caption=${caption} credit=${credit}><img src=${museum} alt="A museum with a blue sky" /></ana-media>
  <p class="ana-text-md-regular">The hardest part was not the design.</p>
`;
const answers = (open) => html`
  <ana-accordion variant="card">
    <ana-accordion-item ?open=${open}><h3 slot="heading">Can I stop at any time?</h3><p>Yes. You keep Pro until the end of the month.</p></ana-accordion-item>
    <ana-accordion-item><h3 slot="heading">What happens to my projects?</h3><p>They stay.</p></ana-accordion-item>
    <ana-accordion-item><h3 slot="heading">Can I pay for the whole year?</h3><p>Not yet.</p></ana-accordion-item>
  </ana-accordion>
`;

export const topics = {
  delete: 'Deleting something',
  error: 'Where an error goes',
  form: 'A form on top of the page',
  disabled: 'A button you cannot press yet',
  primary: 'More than one primary button',
  banner: 'More than one message',
  back: 'Do you have to ask first?',
  required: 'Which fields you must fill in',
  saved: 'How you know it worked',
  loading: 'A list that is on its way',
  chosen: 'What you chose from a list',
  limit: 'How to set a limit',
  parts: 'The order of bars',
  order: 'Changing the order yourself',
  address: 'An address you used before',
  next: 'Where the button to go on is',
  embed: 'Something from another site',
  slides: 'A row of pictures',
  filters: 'More filters than fit on a phone',
  optional: 'Where it says that you can skip a field',
  search: 'A search that is still empty',
  tabs: 'What a tab says before you open it',
  steps: 'Going back in a few steps',
  caption: 'Text below a picture',
  answers: 'Questions that open',
};

// Where someone is, so a card is clear before you read it. Every open question has one.
export const places = {
  address: 'You buy something, and you were here before.',
  next: 'You buy something. What you pay is in a card next to the form.',
  embed: 'You read a story about a week on a boat, and there is a map in it.',
  slides: 'You read a story with four drawings in a row.',
  chosen: 'You are in a money app, and you split the bill of a dinner.',
  filters: 'You look for a story on your phone, and there are six topics.',
  optional: 'You make an account.',
  search: 'You press the search at the top of the site. You did not type anything yet.',
  tabs: 'You check the pages of a new website, before it goes online.',
  steps: 'You buy something, and you want to change how it gets to you.',
  caption: 'You read an article with pictures.',
  answers: 'You read the questions on the page with prices.',
  limit: 'You are in a money app, and you say how much your card can pay each month.',
  order: 'You see what you spent this month. The bars are always in the same order.',
};

// The open cards. A round has five cards from whole topics, so every round can become rules.
export const rounds = [
  ['address-first', 'next-below', 'address-choose', 'next-card', 'next-both'],
  ['embed-ask', 'slides-part', 'embed-now', 'slides-whole', 'embed-link'],
  ['chosen-chips', 'filters-lines', 'chosen-in-list', 'filters-scroll', 'filters-button'],
  ['optional-end', 'search-recent', 'optional-help', 'search-empty', 'optional-group'],
  ['tabs-number', 'steps-press', 'tabs-plain', 'steps-button', 'tabs-empty'],
  ['caption-always', 'answers-first-open', 'caption-maker', 'answers-closed', 'caption-none'],
  ['order-none', 'limit-type', 'order-choice', 'limit-options', 'order-menu'],
];

export const situations = {
  'delete-small-now': {
    topic: 'delete',
    text: 'Press Delete, and the photo is gone right away.',
    render: () =>
      card('Beach.jpg', html`<p>Added yesterday by Sam.</p>`, html`<ana-button slot="actions" variant="secondary" icon="delete">Delete</ana-button>`),
  },
  'error-banner-only': {
    topic: 'error',
    text: 'After Save, the message is only at the top.',
    render: () => html`
      <ana-banner tone="critical"><p>Your email address is not complete.</p></ana-banner>
      ${card('Your profile', html`${field('Name', { value: 'Robin de Vries' })} ${field('Email', { value: 'robin@example' })}`, html`<ana-button slot="actions">Save</ana-button>`)}
    `,
  },
  'form-modal-two': {
    topic: 'form',
    text: 'A modal with two fields.',
    render: () => html`
      ${card('Team', html`<p>4 people work on this project.</p>`)}
      <ana-modal heading="Invite someone" open>
        ${field('Name')} ${field('Email')}
        <ana-button slot="actions">Send invite</ana-button>
        <ana-button slot="actions" variant="ghost">Cancel</ana-button>
      </ana-modal>
    `,
  },
  'disabled-until-filled': {
    topic: 'disabled',
    text: 'You can only press Create after you fill in a name.',
    render: () => card('New project', field('Project name'), html`<ana-button slot="actions" disabled>Create project</ana-button>`),
  },
  'primary-each-card': {
    topic: 'primary',
    text: 'Every card has its own primary button.',
    render: () => html`
      ${card('Profile', field('Name', { value: 'Robin de Vries' }), html`<ana-button slot="actions">Save name</ana-button>`)}
      ${card('Email', field('Email', { value: 'robin@example.com' }), html`<ana-button slot="actions">Save email</ana-button>`)}
    `,
  },
  'banner-two': {
    topic: 'banner',
    text: 'Two messages at the top of the page.',
    render: () => html`
      <ana-banner tone="warning"><p>Your card expires this month.</p><ana-button slot="actions" variant="text" size="sm">Add a new card</ana-button></ana-banner>
      <ana-banner tone="info"><p>Pay for a year and get two months free.</p><ana-button slot="actions" variant="text" size="sm">Switch to a year</ana-button></ana-banner>
      ${card('Your plan', html`<p>Pro, €8 a month.</p>`)}
    `,
  },
  'delete-small-modal': {
    topic: 'delete',
    text: 'Someone wants to delete one photo. First, this opens.',
    render: () => html`
      ${card('Beach.jpg', html`<p>Added yesterday by Sam.</p>`)}
      <ana-modal heading="Delete Beach.jpg?" open>
        <p>You cannot undo this.</p>
        <ana-button slot="actions" variant="critical">Delete photo</ana-button>
        <ana-button slot="actions" variant="ghost">Keep photo</ana-button>
      </ana-modal>
    `,
  },
  'error-field-only': {
    topic: 'error',
    text: 'After Save, the message is only below the field.',
    render: () =>
      card(
        'Your profile',
        html`${field('Name', { value: 'Robin de Vries' })} ${field('Email', { value: 'robin@example', error: 'Enter your full email address, like robin@example.com.' })}`,
        html`<ana-button slot="actions">Save</ana-button>`,
      ),
  },
  'form-modal-five': {
    topic: 'form',
    text: 'A modal with five fields.',
    render: () => html`
      ${card('Bills', html`<p>We send your bills to this address.</p>`)}
      <ana-modal heading="Change your address" open>
        ${fiveFields}
        <ana-button slot="actions">Save address</ana-button>
        <ana-button slot="actions" variant="ghost">Cancel</ana-button>
      </ana-modal>
    `,
  },
  'primary-one': {
    topic: 'primary',
    text: 'Only the first card has a primary button.',
    render: () => html`
      ${card('Profile', field('Name', { value: 'Robin de Vries' }), html`<ana-button slot="actions">Save name</ana-button>`)}
      ${card('Email', field('Email', { value: 'robin@example.com' }), html`<ana-button slot="actions" variant="secondary">Save email</ana-button>`)}
    `,
  },
  'disabled-never': {
    topic: 'disabled',
    text: 'Someone pressed Create without a name. This is what they see.',
    render: () =>
      card('New project', field('Project name', { error: 'Give your project a name.' }), html`<ana-button slot="actions">Create project</ana-button>`),
  },
  'delete-large-now': {
    topic: 'delete',
    text: 'Press Delete project, and everything in it is gone right away.',
    render: () =>
      card(
        'Delete this project',
        html`<p>This deletes 3 pages and 41 photos for everyone in your team. You cannot undo this.</p>`,
        html`<ana-button slot="actions" variant="critical">Delete project</ana-button>`,
      ),
  },
  'form-drawer-five': {
    topic: 'form',
    text: 'A drawer with five fields.',
    render: () => html`
      ${card('Bills', html`<p>We send your bills to this address.</p>`)}
      <ana-drawer heading="Change your address" open>
        ${fiveFields}
        <ana-button slot="actions">Save address</ana-button>
        <ana-button slot="actions" variant="ghost">Cancel</ana-button>
      </ana-drawer>
    `,
  },
  'banner-in-card': {
    topic: 'banner',
    text: 'One message at the top, and one inside the card it is about.',
    render: () => html`
      <ana-banner tone="info"><p>Pay for a year and get two months free.</p></ana-banner>
      ${card('Your card', html`<ana-banner tone="warning"><p>It expires this month.</p></ana-banner><p>Visa, ends in 4417.</p>`, html`<ana-button slot="actions" variant="secondary">Add a new card</ana-button>`)}
    `,
  },
  'error-both': {
    topic: 'error',
    text: 'After Save, there is a message at the top and one below each field.',
    render: () => html`
      <ana-banner tone="critical"><p>Two fields need your attention.</p></ana-banner>
      ${card(
        'Your profile',
        html`${field('Name', { error: 'Enter your name.' })} ${field('Email', { value: 'robin@example', error: 'Enter your full email address, like robin@example.com.' })}`,
        html`<ana-button slot="actions">Save</ana-button>`,
      )}
    `,
  },
  'form-modal-three': {
    topic: 'form',
    text: 'A modal with three fields.',
    render: () => html`
      ${card('Team', html`<p>4 people work on this project.</p>`)}
      <ana-modal heading="Invite someone" open>
        ${['Name', 'Email', 'Job'].map((label) => field(label))}
        <ana-button slot="actions">Send invite</ana-button>
        <ana-button slot="actions" variant="ghost">Cancel</ana-button>
      </ana-modal>
    `,
  },
  'form-modal-four': {
    topic: 'form',
    text: 'A modal with four fields.',
    render: () => html`
      ${card('Bills', html`<p>We send your bills to this address.</p>`)}
      <ana-modal heading="Change your address" open>
        ${['Name', 'Street and number', 'Postcode', 'City'].map((label) => field(label))}
        <ana-button slot="actions">Save address</ana-button>
        <ana-button slot="actions" variant="ghost">Cancel</ana-button>
      </ana-modal>
    `,
  },
  'form-page-five': {
    topic: 'form',
    text: 'Someone pressed "Change your address" in their settings. This page opens.',
    render: () => html`
      <a class="ana-link ana-text-sm-semibold" href="#settings">Back to settings</a>
      ${card(
        'Change your address',
        fiveFields,
        html`<ana-button slot="actions">Save address</ana-button><ana-button slot="actions" variant="ghost">Cancel</ana-button>`,
      )}
    `,
  },
  'back-undo': {
    topic: 'back',
    rule: 'delete',
    against: ['depends'],
    text: 'Someone pressed Delete. The photo is gone right away, but they can take it back.',
    render: () => html`
      <ana-banner><p>Beach.jpg is deleted.</p><ana-button slot="actions" variant="text" size="sm">Undo</ana-button></ana-banner>
      ${card('Forest.jpg', html`<p>Added yesterday by Sam.</p>`, html`<ana-button slot="actions" variant="secondary" icon="delete">Delete</ana-button>`)}
    `,
  },
  'back-cancel-now': {
    topic: 'back',
    text: 'Press Cancel subscription, and it stops next month. Nothing asks if you are sure.',
    render: () =>
      card(
        'Your plan',
        html`<p>Pro, €8 a month. If you cancel, you keep Pro until 20 January 2027.</p>`,
        html`<ana-button slot="actions" variant="critical">Cancel subscription</ana-button>`,
      ),
  },
  'required-star': {
    topic: 'required',
    text: 'A star shows which fields you must fill in.',
    render: () =>
      card(
        'Your details',
        html`${['Name *', 'Email *', 'Phone', 'Company'].map((label) => field(label))}<p class="ana-text-sm-regular">* You must fill this in.</p>`,
        html`<ana-button slot="actions">Save</ana-button>`,
      ),
  },
  'required-optional': {
    topic: 'required',
    text: 'Only the fields you can skip say so.',
    render: () =>
      card('Your details', html`${['Name', 'Email', 'Phone (optional)', 'Company (optional)'].map((label) => field(label))}`, html`<ana-button slot="actions">Save</ana-button>`),
  },
  'required-nothing': {
    topic: 'required',
    text: 'Nothing is marked. Someone pressed Save without a name and an email.',
    render: () =>
      card(
        'Your details',
        html`${field('Name', { error: 'Fill in this field.' })} ${field('Email', { error: 'Fill in this field.' })} ${field('Phone')} ${field('Company')}`,
        html`<ana-button slot="actions">Save</ana-button>`,
      ),
  },
  'saved-banner': {
    topic: 'saved',
    text: 'After Save, a message shows at the top.',
    render: () => html`
      <ana-banner tone="positive"><p>Your details are saved.</p></ana-banner>
      ${card('Your details', html`${field('Name', { value: 'Robin de Vries' })} ${field('Email', { value: 'robin@example.com' })}`, html`<ana-button slot="actions">Save</ana-button>`)}
    `,
  },
  'saved-button': {
    topic: 'saved',
    text: 'After Save, the button says Saved for a few seconds.',
    render: () =>
      card(
        'Your details',
        html`${field('Name', { value: 'Robin de Vries' })} ${field('Email', { value: 'robin@example.com' })}`,
        html`<ana-button slot="actions" icon="check">Saved</ana-button>`,
      ),
  },
  'loading-shapes': {
    topic: 'loading',
    text: 'The list takes two seconds. Grey shapes stand still in its place.',
    render: () => card('Latest activity', html`<ana-skeleton label="Your activity is loading" rows="3"></ana-skeleton>`),
  },
  'loading-words': {
    topic: 'loading',
    text: 'The list takes two seconds. Until then, there is one line of text.',
    render: () => card('Latest activity', html`<p>Your activity is loading.</p>`),
  },
  'loading-nothing': {
    topic: 'loading',
    text: 'The list takes two seconds. Until then, you only see the title.',
    render: () => card('Latest activity'),
  },
  'chosen-chips': {
    topic: 'chosen',
    text: 'You say who was at dinner. Press Add next to Lena, and she leaves the list and goes to the top.',
    render: () => {
      const people = (chosen, others) =>
        card(
          'Who was there?',
          html`
            <div style="display: flex; flex-wrap: wrap; gap: var(--ana-space-2)">${chosen.map((name) => html`<ana-chip label=${name}></ana-chip>`)}</div>
            <ana-list>${others.map((name) => html`<ana-list-item><p>${name}</p><ana-button slot="end" size="sm" variant="secondary">Add</ana-button></ana-list-item>`)}</ana-list>
          `,
        );
      return moments(['First', people(['Sam'], ['Lena', 'Noor', 'Robin'])], ['After you press Add next to Lena', people(['Sam', 'Lena'], ['Noor', 'Robin'])]);
    },
  },
  'chosen-in-list': {
    topic: 'chosen',
    text: 'You say who was at dinner. Check Lena, and she stays in the same place in the list.',
    render: () => {
      const people = (chosen) => card('Who was there?', html`${['Lena', 'Noor', 'Robin', 'Sam'].map((name) => html`<ana-checkbox label=${name} ?checked=${chosen.includes(name)}></ana-checkbox>`)}`);
      return moments(['First', people(['Sam'])], ['After you check Lena', people(['Sam', 'Lena'])]);
    },
  },
  'filters-lines': {
    topic: 'filters',
    text: 'On a phone, the filters go over more lines. You see all of them.',
    render: () => phone(filters()),
  },
  'filters-scroll': {
    topic: 'filters',
    text: 'On a phone, the filters stay on one line. You push the line aside to see the rest.',
    render: () => phone(html`<div style="overflow: hidden"><div style="width: 700px">${filters()}</div></div>`),
  },
  'filters-button': {
    topic: 'filters',
    text: 'On a phone, there is one button. Press it, and the filters open from the bottom.',
    render: () => phone(html`<ana-button variant="secondary" style="justify-self: start">Filters (1)</ana-button>`),
  },
  'optional-end': {
    topic: 'optional',
    text: 'You can skip two fields. It says so at the end of the line above them.',
    render: () => card('Your details', html`${field('Name')} ${field('Email')}<ana-text-field label="Phone" optional></ana-text-field><ana-text-field label="Company" optional></ana-text-field>`),
  },
  'optional-help': {
    topic: 'optional',
    text: 'You can skip two fields. It says so in the small text below them.',
    render: () =>
      card('Your details', html`${field('Name')} ${field('Email')}<ana-text-field label="Phone" help="You can skip this."></ana-text-field><ana-text-field label="Company" help="You can skip this."></ana-text-field>`),
  },
  'optional-group': {
    topic: 'optional',
    text: 'You can skip two fields. They are together, below their own title.',
    render: () => card('Your details', html`${field('Name')} ${field('Email')}<hr class="ana-divider" /><h3 class="ana-text-md-semibold" style="margin: 0">If you want</h3>${field('Phone')} ${field('Company')}`),
  },
  'search-recent': {
    topic: 'search',
    text: 'Step into the search, and you see what you looked for before.',
    render: () => searching(html`<ana-card><h3 slot="heading">You looked for</h3><ana-list>${['museum', 'boat', 'Sam Bakker'].map((word) => html`<ana-list-item><p>${word}</p></ana-list-item>`)}</ana-list></ana-card>`),
  },
  'search-empty': {
    topic: 'search',
    text: 'Step into the search, and nothing happens until you type.',
    render: () => searching(''),
  },
  'tabs-number': {
    topic: 'tabs',
    text: 'Every tab says how many things are in it.',
    render: () => views(['To review (3)', 'Approved (12)', 'Old (0)']),
  },
  'tabs-plain': {
    topic: 'tabs',
    text: 'Three things wait for you. You only see that after you open the tab.',
    render: () => views(['To review', 'Approved', 'Old']),
  },
  'tabs-empty': {
    topic: 'tabs',
    text: 'There is nothing in Old yet. The tab is not there until there is something in it.',
    render: () => views(['To review', 'Approved']),
  },
  'steps-press': {
    topic: 'steps',
    against: ['kiss'],
    text: 'You are at Payment. Press Delivery at the top, and you go back to it.',
    render: () => paying(''),
  },
  'steps-button': {
    topic: 'steps',
    text: 'You are at Payment. Only the button Back goes to the step before.',
    render: () => paying(html`<ana-button slot="actions" variant="ghost">Back to delivery</ana-button>`),
  },
  'caption-always': {
    topic: 'caption',
    text: 'Every picture in an article has a text below it, also if it only shows what the story says.',
    render: () => picture('The museum in Rotterdam, where people try the new ticket.', 'Mia Chen'),
  },
  'caption-maker': {
    topic: 'caption',
    text: 'The text below a picture only says who made it.',
    render: () => picture('', 'Mia Chen'),
  },
  'caption-none': {
    topic: 'caption',
    text: 'There is no text below a picture.',
    render: () => picture('', ''),
  },
  'answers-first-open': {
    topic: 'answers',
    text: 'The first question is already open when the page loads.',
    render: () => answers(true),
  },
  'answers-closed': {
    topic: 'answers',
    text: 'All questions are closed when the page loads.',
    render: () => answers(false),
  },
  'limit-slider': {
    topic: 'limit',
    text: 'You move the slider, and the limit changes right away.',
    render: () => card('Limits', html`<ana-slider label="Payments each month" end="€1,500" min="100" max="5000" step="50" value="1500"></ana-slider>`),
  },
  'address-first': {
    topic: 'address',
    text: 'Your home address is already chosen. You can go on right away.',
    render: () => addresses('home'),
  },
  'address-choose': {
    topic: 'address',
    text: 'Nothing is chosen yet. You always have to press one.',
    render: () => addresses(''),
  },
  'next-below': {
    topic: 'next',
    text: 'The button is below the form, where you stopped typing.',
    render: () => ordering(true, false),
  },
  'next-card': {
    topic: 'next',
    text: 'The button is in the card with what you pay.',
    render: () => ordering(false, true),
  },
  'next-both': {
    topic: 'next',
    text: 'The same button is in both places.',
    render: () => ordering(true, true),
  },
  'embed-ask': {
    topic: 'embed',
    text: 'You see a button first. The map only comes if you press it.',
    render: () => boatStory(html`<ana-embed label="Map of the lake" site="OpenStreetMap" action="Show the map"></ana-embed>`),
  },
  'embed-now': {
    topic: 'embed',
    text: 'The map is there right away. The other site can see that you read this.',
    render: () => boatStory(lake),
  },
  'embed-link': {
    topic: 'embed',
    text: 'There is only a link. The map opens in a new tab.',
    render: () => boatStory(html`<p class="ana-text-md-regular"><a class="ana-link" href="#map">See the lake on a map</a></p>`),
  },
  'slides-part': {
    topic: 'slides',
    text: 'You see a part of the next drawing.',
    render: () => slides(''),
  },
  'slides-whole': {
    topic: 'slides',
    text: 'You see one drawing at a time. Only the dots and the buttons say that there are more.',
    render: () => slides('width: 100%'),
  },
  'limit-type': {
    topic: 'limit',
    text: 'You type an amount. It only counts after you press Save.',
    render: () => {
      const limit = (value, actions) => card('Limit', html`<ana-text-field type="amount" label="Payments each month" value=${value}></ana-text-field>`, actions);
      return moments(
        ['You type 2000', limit('2000', html`<ana-button slot="actions">Save</ana-button>`)],
        ['You press Save, and now it counts', limit('2000', html`<ana-button slot="actions" icon="check">Saved</ana-button>`)],
      );
    },
  },
  'limit-options': {
    topic: 'limit',
    text: 'There are four amounts, and you choose one. Another amount is not possible.',
    render: () =>
      card(
        'Limit',
        html`<ana-radio-group label="Payments each month" value="1500">${['500', '1500', '3000', '5000'].map((amount) => html`<ana-radio value=${amount} label=${`€${amount}`}></ana-radio>`)}</ana-radio-group>`,
      ),
  },
  'order-none': {
    topic: 'order',
    text: 'You cannot change the order.',
    render: () => card('Spending', bars()),
  },
  'order-choice': {
    topic: 'order',
    text: 'Two words above the bars change the order. You see both all the time.',
    render: () => card('Spending', html`<ana-tabs label="Order"><ana-tab label="Always the same">${bars()}</ana-tab><ana-tab label="Biggest first">${bars()}</ana-tab></ana-tabs>`),
  },
  'order-menu': {
    topic: 'order',
    text: 'The order is behind the three dots. You only see it after you press them.',
    render: () => card('Spending', bars(), html`<ana-button slot="end" variant="ghost" size="sm" icon="more" icon-only>Change the order</ana-button>`),
  },
  'parts-biggest': {
    topic: 'parts',
    text: 'The biggest part is always first, so the order is different every month.',
    render: () => card('Spending', html`<ana-meter label="Bills" end="€89.00" percent="50"></ana-meter><ana-meter label="Food" end="€62.30" percent="35"></ana-meter><ana-meter label="Travel" end="€26.70" percent="15"></ana-meter>`),
  },
  'parts-fixed': {
    topic: 'parts',
    text: 'Every part has its own place, so the order is the same every month.',
    render: () => card('Spending', html`<ana-meter label="Food" end="€62.30" percent="35"></ana-meter><ana-meter label="Travel" end="€26.70" percent="15"></ana-meter><ana-meter label="Bills" end="€89.00" percent="50"></ana-meter>`),
  },
};
