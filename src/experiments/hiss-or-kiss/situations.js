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
const fiveFields = ['Name', 'Company', 'Street and number', 'Postcode', 'City'].map((label) => field(label));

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
};

// The open cards. A round has five cards from whole topics, so every round can become rules.
export const rounds = [
  ['required-star', 'saved-banner', 'required-optional', 'saved-button', 'required-nothing'],
  ['loading-shapes', 'chosen-chips', 'loading-words', 'chosen-in-list', 'loading-nothing'],
  ['limit-slider', 'parts-biggest', 'limit-type', 'parts-fixed', 'limit-options'],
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
    text: 'Press Add, and the person moves from the list to the top.',
    render: () =>
      card(
        'Who was there?',
        html`
          <div style="display: flex; flex-wrap: wrap; gap: var(--ana-space-2)"><ana-chip label="Noor Visser"></ana-chip><ana-chip label="Sam Bakker"></ana-chip></div>
          <ana-list>
            ${['Lena Hofman', 'Robin de Vries'].map((name) => html`<ana-list-item><p>${name}</p><ana-button slot="end" size="sm" variant="secondary">Add</ana-button></ana-list-item>`)}
          </ana-list>
        `,
      ),
  },
  'chosen-in-list': {
    topic: 'chosen',
    text: 'Everyone stays in the list, and you see who you chose there.',
    render: () =>
      card(
        'Who was there?',
        html`${['Lena Hofman', 'Noor Visser', 'Robin de Vries', 'Sam Bakker'].map((name, index) => html`<ana-checkbox label=${name} ?checked=${index % 2 === 1}></ana-checkbox>`)}`,
      ),
  },
  'limit-slider': {
    topic: 'limit',
    text: 'You move the slider, and the limit changes right away.',
    render: () => card('Limits', html`<ana-slider label="Payments each month" end="€1,500" min="100" max="5000" step="50" value="1500"></ana-slider>`),
  },
  'limit-type': {
    topic: 'limit',
    text: 'You type the limit, and press Save.',
    render: () => card('Limits', html`<ana-text-field type="amount" label="Payments each month" value="1500"></ana-text-field>`, html`<ana-button slot="actions">Save</ana-button>`),
  },
  'limit-options': {
    topic: 'limit',
    text: 'You choose one of four limits.',
    render: () =>
      card(
        'Limits',
        html`<ana-radio-group label="Payments each month" value="1500">${['500', '1500', '3000', '5000'].map((amount) => html`<ana-radio value=${amount} label=${`€${amount}`}></ana-radio>`)}</ana-radio-group>`,
      ),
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
