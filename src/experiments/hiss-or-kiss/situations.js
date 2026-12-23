import { html } from 'lit';

// The first cards of the game: one picture each. They all have a rule now, so they are only here to play again and for the exam.
// New cards are pairs, in pairs.js.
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
const bars = () => html`<div style="display: grid; gap: var(--ana-space-4)"><ana-meter label="Food" end="€62.30" percent="35"></ana-meter><ana-meter label="Travel" end="€26.70" percent="15"></ana-meter><ana-meter label="Bills" end="€89.00" percent="50"></ana-meter></div>`;
const slides = (style) => html`
  <ana-carousel label="The week in four drawings">${[museum, boat, plant, letters].map((address) => html`<ana-media style=${style}><img src=${address} alt="" /></ana-media>`)}</ana-carousel>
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
  slides: 'A row of pictures',
  filters: 'More filters than fit on a phone',
};

// Where someone is, so a card is clear before you read it. Every open question has one.
export const places = {
  slides: 'You read a story with four drawings in a row.',
  chosen: 'You are in a money app, and you split the bill of a dinner.',
  filters: 'You look for a story on your phone, and there are six topics.',
  limit: 'You are in a money app, and you say how much your card can pay each month.',
};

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
  'limit-slider': {
    topic: 'limit',
    text: 'You move the slider, and the limit changes right away.',
    render: () => card('Limits', html`<ana-slider label="Payments each month" end="€1,500" min="100" max="5000" step="50" value="1500"></ana-slider>`),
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
