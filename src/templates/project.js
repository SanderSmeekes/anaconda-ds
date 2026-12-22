import { html, nothing, render } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { goTo, myName, page, projects } from './commonroom.js';
import blocks from '../blocks/images/blocks.svg';
import boat from '../blocks/images/boat.svg';
import letters from '../blocks/images/letters.svg';
import mail from '../blocks/images/mail.svg';
import museum from '../blocks/images/museum.svg';
import placeholder from '../blocks/images/placeholder.svg';
import plant from '../blocks/images/plant.svg';

// What has to be looked at in each project, and what happened before.
// `before` and `now` are what someone compares, and `words` is the text with what went out and what came in.
const work = {
  website: {
    about: 'A new site for the museum, with fewer steps to a ticket.',
    date: '12 January',
    started: '12 October',
    items: [
      {
        id: 'tickets',
        image: museum,
        name: 'Tickets',
        who: 'Noor Visser',
        when: 'Today, 10:42',
        why: 'On a phone, people did not see the button. The photo is smaller now, so it fits.',
        before: { image: museum, tall: true, title: 'Visit the museum', text: 'We are open every day.', button: 'Buy a ticket' },
        now: { image: museum, title: 'Visit the museum', text: 'We are open every day except Monday.', button: 'Buy a ticket' },
        words: [['same', 'We are open every day'], ['new', 'except Monday'], ['same', '.']],
      },
      {
        id: 'hours',
        image: letters,
        name: 'Opening hours',
        who: 'Noor Visser',
        when: 'Yesterday',
        why: 'People from other countries were not sure what “10 to 5” means.',
        words: [['same', 'You can visit us from'], ['old', '10 to 5'], ['new', '10:00 to 17:00'], ['same', '. The last ticket is'], ['old', 'an hour before that'], ['new', 'at 16:00'], ['same', '.']],
      },
      { id: 'shop', image: blocks, name: 'Museum shop', who: 'Mia Chen', when: '18 December', why: 'This page is new. It shows what you can buy when you leave.' },
    ],
    history: [
      { time: 'Today, 10:42', text: 'Noor changed Tickets' },
      { time: '14 December', text: 'Buying a ticket takes two steps now' },
      { time: '12 October', text: 'Noor started the project' },
    ],
  },
  photos: {
    about: 'All photos of the last ten years in one place, with a description for everyone.',
    date: '1 February',
    started: '2 November',
    items: [
      { id: 'garden', image: plant, name: 'The garden in spring', who: 'Sam Bakker', when: 'Yesterday' },
      { id: 'opening', image: boat, name: 'Opening night', who: 'Sam Bakker', when: '16 December' },
    ],
    history: [
      { time: 'Yesterday', text: 'Sam added 24 photos' },
      { time: '2 November', text: 'Sam started the project' },
    ],
  },
  newsletter: {
    about: 'What we made this winter, for everyone who follows us.',
    date: '3 March',
    started: '17 December',
    items: [{ id: 'text', image: mail, name: 'The first text', who: 'Mia Chen', when: 'Thursday' }],
    history: [{ time: 'Thursday', text: 'Mia wrote the first text' }],
  },
};

/** Makes a project and puts it in the list, so you can also find it. It is empty, and it is only yours. */
export const createProject = ({ title, date, about }) => {
  const day = new Date(`${date}T12:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
  const id = `project-${projects.length + 1}`;
  projects.unshift({ id, image: placeholder, title, tone: 'neutral', status: 'Draft', text: `Goes online on ${day}`, who: [myName()], when: 'Changed just now' });
  work[id] = { about, date: day, started: 'Today', items: [], history: [{ time: 'Just now', text: 'You started the project' }] };
  kept.set(id, { ...newProject(id), comments: [], own: true });
  return id;
};

const newProject = (id = 'website') => {
  const project = projects.find((one) => one.id === id);
  return {
    ...project,
    ...structuredClone(work[id]),
    published: false,
    toast: '',
    comments: [
      { who: 'Noor Visser', when: 'Today, 10:42', text: 'I made the photo smaller, so the button fits on a phone. Can you look at it again?' },
      { who: 'Mia Chen', when: 'Today, 11:15', text: 'Much better. I read the texts this afternoon.' },
    ],
  };
};

// What you did in a project stays while you walk through the prototype.
const kept = new Map();
export const currentProject = (id) => {
  if (!kept.has(id)) kept.set(id, newProject(id));
  return kept.get(id);
};

/** The colour and the word for how far it is. A project that is a draft or already online keeps its own word. */
export const statusOf = ({ published, items, tone, status }) => {
  if (published) return ['positive', 'Published'];
  return items.length && items.every(({ approved }) => approved) ? ['positive', 'Ready'] : [tone, status];
};

/** What still waits for you. If you asked for a change, it waits for someone else. */
export const toReview = ({ items, published }) => (published ? [] : items.filter(({ approved, asked }) => !approved && !asked));
const firstName = (name) => name.split(' ')[0];

/** One project: what someone has to do comes first, and what happened is next to it. */
export const projectPage = (project = newProject()) => {
  const left = toReview(project);
  const isReady = project.items.length > 0 && project.items.every(({ approved }) => approved);
  const [tone, status] = statusOf(project);

  const update = (element, changes) => {
    Object.assign(project, changes);
    const root = element.closest('.commonroom').parentElement;
    render(projectPage(project), root);
    return root;
  };
  const happened = (text) => [{ time: 'Just now', text }, ...project.history];

  const publish = async ({ currentTarget: button }) => {
    if (button.loading) return;
    button.loading = true;
    // There is no server, so this only waits a moment.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (!button.isConnected) return;
    const root = update(button, { published: true, history: happened(`You published ${project.title}`), toast: `${project.title} is online.` });
    root.querySelector('ana-toast').open = true;
    root.querySelector('h1').focus();
  };
  // The name of a file is the first name of the photo.
  const add = ({ currentTarget }) => {
    const items = currentTarget.files.map((file, index) => ({
      id: `photo-${project.items.length + index}`,
      image: URL.createObjectURL(file),
      name: file.name.replace(/\.\w+$/, ''),
      who: myName(),
      when: 'Just now',
    }));
    const root = update(currentTarget, {
      items: [...project.items, ...items],
      image: items[0].image,
      history: happened(items.length === 1 ? `You added ${items[0].name}` : `You added ${items.length} photos`),
    });
    currentTarget.files = []; // They are above now, so they do not need to be in this list too.
    root.querySelector('#review').focus();
  };
  const post = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = new FormData(form).get('comment').trim();
    form.reset();
    update(form, { comments: [...project.comments, { who: myName(), when: 'Just now', text }] });
    form.querySelector('ana-text-area').focus();
  };

  return page(html`
    <div class="title">
      <ana-breadcrumb>
        <ana-breadcrumb-item label="Projects" href="#projects"></ana-breadcrumb-item>
        <ana-breadcrumb-item label=${project.title}></ana-breadcrumb-item>
      </ana-breadcrumb>
      <div class="title-row">
        <div class="people">
          <h1 class="ana-text-3xl-semibold" tabindex="-1">${project.title}</h1>
          <ana-badge tone=${tone}>${status}</ana-badge>
        </div>
        ${project.published || !isReady ? nothing : html`<ana-button data-part="publish" @click=${publish}>Publish</ana-button>`}
      </div>
      ${project.about ? html`<p class="ana-text-md-regular muted">${project.about}</p>` : nothing}
    </div>

    <div class="project">
      <div class="part">
        <section class="review" aria-labelledby="review" ?hidden=${!project.items.length}>
          <div class="title-row">
            <h2 class="ana-text-2xl-semibold" id="review" tabindex="-1">${left.length ? `${left.length} to review` : isReady || project.published ? 'All reviewed' : 'Nothing for you now'}</h2>
            <p class="ana-text-sm-regular muted">${project.items.filter(({ approved }) => approved).length} of ${project.items.length} approved</p>
          </div>
          <div class="items">
            ${repeat(
              project.items,
              ({ id }) => id,
              (item) => html`
                <ana-card>
                  <img slot="media" src=${item.image} alt="" />
                  <h3 slot="heading"><a class="ana-link ana-link-card" href=${`#${project.id}/${item.id}`}>${item.name}</a></h3>
                  <p class="ana-text-sm-regular muted">${item.who}<br />${item.when}</p>
                  ${item.approved
                    ? html`<ana-badge slot="actions" tone="positive">Approved</ana-badge>`
                    : item.asked
                      ? html`<ana-badge slot="actions" tone="warning">Waiting for ${firstName(item.who)}</ana-badge>`
                      : html`<ana-badge slot="actions" tone="info">To review</ana-badge>`}
                </ana-card>
              `,
            )}
          </div>
        </section>
        ${project.own
          ? html`
              <ana-card>
                <h2 slot="heading">${project.items.length ? 'Add more photos' : 'Start with a few photos'}</h2>
                <p>Everyone in the project can look at them, and say what they think.</p>
                <ana-file-upload label="Photos" help="JPG or PNG, up to 5 MB each." accept="image/jpeg, image/png" max-size="5" multiple @change=${add}></ana-file-upload>
              </ana-card>
            `
          : nothing}

        <ana-card>
          <h2 slot="heading">${project.comments.length || 'No'} ${project.comments.length === 1 ? 'comment' : 'comments'}${project.comments.length ? '' : ' yet'}</h2>
          <ana-list>
            ${project.comments.map(
              ({ who, when, text, about }) => html`
                <ana-list-item style="align-items: start">
                  <ana-avatar slot="start" label=${who} aria-hidden="true"></ana-avatar>
                  <p class="ana-text-sm-semibold">${who}</p>
                  <p class="ana-text-sm-regular muted">${when}${about ? `, about ${about.name}` : ''}</p>
                  <p style="margin-block-start: var(--ana-space-1)">${text}</p>
                </ana-list-item>
              `,
            )}
          </ana-list>
          <form @submit=${post}>
            <ana-text-area label="Your comment" name="comment" required></ana-text-area>
            <div><ana-button type="submit" variant="secondary">Post comment</ana-button></div>
          </form>
        </ana-card>
      </div>

      <div class="part">
        <ana-card>
          <h2 slot="heading">About</h2>
          <ana-list>
            <ana-list-item><p>Goes online</p><span slot="end">${project.date}</span></ana-list-item>
            <ana-list-item><p>Started</p><span slot="end">${project.started}</span></ana-list-item>
            <ana-list-item>
              <p>People</p>
              ${project.who.map((name) => html`<ana-avatar slot="end" size="sm" label=${name}></ana-avatar>`)}
            </ana-list-item>
          </ana-list>
        </ana-card>
        <ana-card>
          <h2 slot="heading">What happened</h2>
          <ana-timeline>
            ${project.history.map(({ time, text }) => html`<ana-timeline-item time=${time} heading=${text}></ana-timeline-item>`)}
          </ana-timeline>
        </ana-card>
      </div>
    </div>

    <ana-toast>
      ${project.toast}
    </ana-toast>
  `, '', 'projects');
};

/* Review one thing */

const kindOf = { old: 'Taken out: ', new: 'Added: ' };
// A text with what went out and what came in. The line through it and the bold words say it too, not only the colour.
const changedText = (words) => html`
  <p class="ana-text-lg-regular changed">
    ${words.map(([kind, text], index) => {
      const space = index && !/^[.,]/.test(text) ? ' ' : '';
      if (kind === 'same') return `${space}${text}`;
      return kind === 'old'
        ? html`${space}<del><span class="hidden">${kindOf.old}</span>${text}</del>`
        : html`${space}<ins><span class="hidden">${kindOf.new}</span>${text}</ins>`;
    })}
  </p>
`;

// A small phone with the page in it. Nothing in it works, because it is a picture of the page.
const phone = (name, { image, tall, title, text, button }) => html`
  <figure>
    <figcaption class="ana-text-md-semibold">${name}</figcaption>
    <div class="phone" role="img" aria-label=${`${title}. ${text} ${tall ? 'The button is below the screen, so you do not see it.' : `The button ${button} is on the screen.`}`}>
      <div inert>
        <img src=${image} alt="" ?data-tall=${tall} />
        <p class="ana-text-lg-semibold">${title}</p>
        <p class="ana-text-sm-regular muted">${text}</p>
        <ana-button>${button}</ana-button>
      </div>
    </div>
  </figure>
`;

/** One thing to review: what changed is large, and the answer is next to it. You can always change your mind. */
export const reviewPage = (project = newProject(), id = 'tickets', isAsking = false) => {
  const item = project.items.find((one) => one.id === id);
  const next = toReview(project).find((one) => one !== item);
  const draw = (element, asking = false) => {
    const root = element.closest('.commonroom').parentElement;
    render(reviewPage(project, id, asking), root);
    return root;
  };
  // Keeps the answer, and moves the focus to it, because the button is gone.
  const answer = (element, changes, text) => {
    project.items = project.items.map((one) => (one.id === id ? { ...one, approved: false, asked: '', ...changes } : one));
    project.history = [{ time: 'Just now', text }, ...project.history];
    draw(element).querySelector('#answer').focus();
  };
  const approve = ({ currentTarget }) => answer(currentTarget, { approved: true }, `You approved ${item.name}`);
  const ask = async ({ currentTarget }) => {
    const field = draw(currentTarget, true).querySelector('ana-text-area');
    // A new field can only get the focus after it is drawn.
    await field.updateComplete;
    field.focus();
  };
  const stop = ({ currentTarget }) => draw(currentTarget).querySelector('[data-part="ask"]').focus();
  const send = (event) => {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get('change').trim();
    project.comments = [...project.comments, { who: myName(), when: 'Just now', text, about: { id, name: item.name } }];
    answer(event.currentTarget, { asked: text }, `You asked for a change in ${item.name}`);
  };
  const takeBack = ({ currentTarget }) => {
    if (item.asked) project.comments = project.comments.filter(({ about, text }) => about?.id !== id || text !== item.asked);
    answer(currentTarget, {}, `You took back your answer about ${item.name}`);
  };
  const isMine = item.who === myName();
  const who = isMine ? 'your team' : firstName(item.who);

  const goOn = html`
    <ana-button-group label="Go on">
      ${next
        ? html`<ana-button @click=${({ currentTarget }) => goTo(currentTarget, () => reviewPage(project, next.id), `#${project.id}/${next.id}`)}>Next: ${next.name}</ana-button>`
        : html`<ana-button @click=${({ currentTarget }) => goTo(currentTarget, () => projectPage(project), `#${project.id}`)}>Back to ${project.title}</ana-button>`}
      ${project.published ? nothing : html`<ana-button variant="ghost" @click=${takeBack}>Take it back</ana-button>`}
    </ana-button-group>
  `;

  return page(html`
    <div class="title">
      <ana-breadcrumb>
        <ana-breadcrumb-item label="Projects" href="#projects"></ana-breadcrumb-item>
        <ana-breadcrumb-item label=${project.title} href=${`#${project.id}`}></ana-breadcrumb-item>
        <ana-breadcrumb-item label=${item.name}></ana-breadcrumb-item>
      </ana-breadcrumb>
      <h1 class="ana-text-3xl-semibold" tabindex="-1">${item.name}</h1>
    </div>

    <div class="project">
      <div class="part">
        <ana-card>
          <h2 slot="heading">${item.now || item.words ? 'What changed' : 'This is new'}</h2>
          <ana-list-item style="align-items: start">
            <ana-avatar slot="start" label=${item.who} aria-hidden="true"></ana-avatar>
            <p class="ana-text-sm-semibold">${item.who}</p>
            <p class="ana-text-sm-regular muted">${item.when}</p>
            ${item.why ? html`<p style="margin-block-start: var(--ana-space-1)">${item.why}</p>` : nothing}
          </ana-list-item>
          ${item.now ? html`<div class="compare">${phone('Before', item.before)} ${phone('Now', item.now)}</div>` : nothing}
          ${item.words ? changedText(item.words) : nothing}
          ${item.now || item.words ? nothing : html`<img class="whole" src=${item.image} alt=${item.name} />`}
        </ana-card>
      </div>

      <div class="part">
        <ana-card>
          <h2 slot="heading" id="answer" tabindex="-1">${item.approved ? 'You approved this' : item.asked ? 'You asked for a change' : 'What do you think?'}</h2>
          ${item.approved
            ? goOn
            : item.asked
              ? html`
                  <p>“${item.asked}”</p>
                  <p class="ana-text-sm-regular muted">${isMine ? 'Your team sees this in the project.' : `${who} gets a message, and you see it here again after the change.`}</p>
                  ${goOn}
                `
              : isAsking
                ? html`
                    <form class="step" @submit=${send}>
                      <ana-text-area label="What should be different?" name="change" help=${`Say what ${who} can do, like “Make the button larger”.`} required></ana-text-area>
                      <ana-button-group label="Send or stop">
                        <ana-button type="submit">Send to ${who}</ana-button>
                        <ana-button variant="ghost" @click=${stop}>Cancel</ana-button>
                      </ana-button-group>
                    </form>
                  `
                : html`
                    <ana-button-group label="Your answer">
                      <ana-button @click=${approve}>Approve</ana-button>
                      <ana-button data-part="ask" variant="secondary" @click=${ask}>Ask for a change</ana-button>
                    </ana-button-group>
                  `}
        </ana-card>
      </div>
    </div>
  `, '', 'projects');
};
