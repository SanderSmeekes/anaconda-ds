import { html, nothing } from 'lit';
import { follow, goTo, join, me, myName, page, people, photoFor, projects, setPhoto, simpleHeader, stories } from './commonroom.js';
import { newProjectForm, openForm } from './projects.js';
import { card, topics } from './stories.js';

/* Every step is one short question in the middle of the page, the same as log in. */
const frame = (content, below) => html`
  <div class="commonroom log-in ana-backdrop" @click=${follow}>
    ${simpleHeader}
    <main>${content} ${below ? html`<p class="ana-text-sm-regular other">${below}</p>` : nothing}</main>
  </div>
`;

const steps = (current) => html`
  <ana-stepper label="About you" current=${current}>
    <ana-step label="Your name"></ana-step>
    <ana-step label="Your work"></ana-step>
    <ana-step label="Your topics"></ana-step>
  </ana-stepper>
`;

// Reads the form, and goes to the next page.
const next = (read, draw) => (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  read?.(new FormData(form), form);
  goTo(form, draw);
};

/** Only what we need for an account. Everything about the person comes later, so this page is short. */
export const signUpPage = () =>
  frame(
    html`
      <ana-card>
        <h1 slot="heading" tabindex="-1">Make an account</h1>
        <form class="step" @submit=${next((data) => join(data.get('email')), () => namePage())}>
          <ana-text-field label="Email" name="email" type="email" autocomplete="username" required></ana-text-field>
          <ana-text-field label="Password" name="password" type="password" autocomplete="new-password" min-length="8" help="At least 8 characters." required></ana-text-field>
          <ana-button-group label="Make an account"><ana-button type="submit">Make an account</ana-button></ana-button-group>
        </form>
      </ana-card>
    `,
    html`Do you have an account? <a class="ana-link" href="#log-in">Log in</a>`,
  );

// The avatar shows what others will see, while you type and as soon as there is a photo.
const show = ({ currentTarget: form }) => {
  const { first, last } = Object.fromEntries(new FormData(form));
  form.querySelector('ana-avatar').label = `${first} ${last}`.trim();
};
const showPhoto = ({ currentTarget }) => (currentTarget.closest('form').querySelector('ana-avatar').src = URL.createObjectURL(currentTarget.files[0]));

export const namePage = () =>
  frame(html`
    ${steps(1)}
    <ana-card>
      <h1 slot="heading" tabindex="-1">What is your name?</h1>
      <form
        class="step"
        @input=${show}
        @submit=${next(
          (data, form) => {
            Object.assign(me, { first: data.get('first').trim(), last: data.get('last').trim() });
            if (form.querySelector('ana-file-upload').files.length) setPhoto(form, form.querySelector('ana-avatar').src);
          },
          () => workPage(),
        )}
      >
        <ana-text-field label="First name" name="first" autocomplete="given-name" .value=${me.isNew ? me.first : ''} required></ana-text-field>
        <ana-text-field label="Last name" name="last" autocomplete="family-name" .value=${me.isNew ? me.last : ''} required></ana-text-field>
        <ana-list-item>
          <ana-avatar slot="start" size="lg" label=${me.isNew ? myName() : ''} src=${me.isNew ? me.photo : ''} aria-hidden="true"></ana-avatar>
          <ana-file-upload variant="button" label="Add a photo" help="You can also do this later." accept="image/jpeg, image/png" max-size="5" name="photo" @change=${showPhoto}></ana-file-upload>
        </ana-list-item>
        <ana-button-group label="Go on"><ana-button type="submit">Next</ana-button></ana-button-group>
      </form>
    </ana-card>
  `);

const skip = (draw) => html`<ana-button variant="ghost" @click=${({ currentTarget }) => goTo(currentTarget, draw)}>Skip</ana-button>`;

export const workPage = () =>
  frame(html`
    ${steps(2)}
    <ana-card>
      <h1 slot="heading" tabindex="-1">What do you do?</h1>
      <form class="step" @submit=${next((data) => (me.work = data.get('work')), () => topicsPage())}>
        <ana-radio-group variant="card" label="Your work" help="Your team sees this next to your name." name="work" .value=${me.work ?? ''} required>
          <ana-radio label="I design" value="Designer"></ana-radio>
          <ana-radio label="I write" value="Writer"></ana-radio>
          <ana-radio label="I build" value="Developer"></ana-radio>
          <ana-radio label="Something else" value="Colleague"></ana-radio>
        </ana-radio-group>
        <ana-button-group label="Go on or skip">
          <ana-button type="submit">Next</ana-button>
          ${skip(() => topicsPage())}
        </ana-button-group>
      </form>
    </ana-card>
  `);

export const topicsPage = () =>
  frame(html`
    ${steps(3)}
    <ana-card>
      <h1 slot="heading" tabindex="-1">What do you like to read about?</h1>
      <form class="step" @submit=${next((data) => (me.topics = data.getAll('topic')), () => startPage())}>
        <p class="ana-text-md-regular">These stories are on your first page. You can still find all the others.</p>
        <ana-checkbox-group label="Topics" required>
          ${topics.map((topic) => html`<ana-checkbox label=${topic} name="topic" value=${topic} ?checked=${me.topics.includes(topic)}></ana-checkbox>`)}
        </ana-checkbox-group>
        <ana-button-group label="Finish or skip">
          <ana-button type="submit">Finish</ana-button>
          ${skip(() => startPage())}
        </ana-button-group>
      </form>
    </ana-card>
  `);

/** The first page after making an account. It is almost empty, so it says what you can do, and it already uses what you told us. */
export const startPage = (name = me.first, liked = me.topics, mine = projects.filter(({ who }) => who.includes(myName()))) => {
  const shown = stories.filter(({ topic }) => !liked.length || liked.includes(topic)).slice(0, 3);
  return page(html`
    <div class="title">
      <h1 class="ana-text-3xl-semibold" tabindex="-1">Welcome, ${name}</h1>
      <p class="ana-text-md-regular muted">Your account is ready. This is a good place to start.</p>
    </div>
    <div class="panels">
      <ana-card>
        <h2 slot="heading">Your projects</h2>
        ${mine.length
          ? html`
              <ana-list>
                ${mine.map(
                  ({ id, image, title, status }) => html`
                    <ana-list-item>
                      <img slot="start" class="small-image" src=${image} alt="" />
                      <p class="ana-text-md-semibold"><a class="ana-link" href=${`#${id}`}>${title}</a></p>
                      <p class="ana-text-sm-regular muted">${status}</p>
                    </ana-list-item>
                  `,
                )}
              </ana-list>
            `
          : html`<p>You have no projects yet. In a project you collect photos, and everyone says what they think.</p>`}
        <ana-button slot="actions" icon="add" variant=${mine.length ? 'secondary' : 'primary'} @click=${openForm}>Create project</ana-button>
      </ana-card>
      <ana-card>
        <h2 slot="heading">Who you work with</h2>
        <ana-list>
          ${people
            .filter(({ title }) => title !== `${name} ${me.last}`)
            .slice(0, 3)
            .map(
              ({ title, text }) => html`
                <ana-list-item>
                  <ana-avatar slot="start" label=${title} src=${photoFor(title)} aria-hidden="true"></ana-avatar>
                  <p class="ana-text-md-semibold">${title}</p>
                  <p class="ana-text-sm-regular muted">${text}</p>
                </ana-list-item>
              `,
            )}
        </ana-list>
      </ana-card>
    </div>
    <div class="title-row">
      <h2 class="ana-text-2xl-semibold">Stories for you</h2>
      <a class="ana-link ana-text-md-semibold" href="#stories">All stories</a>
    </div>
    <div class="panels projects">${shown.map((story) => card(story))}</div>
    ${newProjectForm}
  `);
};
