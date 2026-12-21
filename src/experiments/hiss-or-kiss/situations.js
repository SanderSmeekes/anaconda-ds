import { html } from 'lit';

// Every topic is a gap: something the system has no rule for yet.
// It has two or three versions of the same question. Where the answers differ, that is the rule.
// A round has five cards from two whole topics, so every round can become rules.
// `text` says what a picture cannot show. It never says what is right.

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
};

export const rounds = [
  ['delete-small-now', 'disabled-until-filled', 'delete-small-modal', 'disabled-never', 'delete-large-now'],
  ['error-banner-only', 'primary-each-card', 'error-field-only', 'primary-one', 'error-both'],
  ['form-modal-two', 'banner-two', 'form-modal-five', 'banner-in-card', 'form-drawer-five'],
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
};
