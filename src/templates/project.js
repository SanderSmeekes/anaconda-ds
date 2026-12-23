import { html, nothing, render } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { myName, page, projects } from './commonroom.js';
import blocks from '../blocks/images/blocks.svg';
import boat from '../blocks/images/boat.svg';
import letters from '../blocks/images/letters.svg';
import mail from '../blocks/images/mail.svg';
import museum from '../blocks/images/museum.svg';
import placeholder from '../blocks/images/placeholder.svg';
import plant from '../blocks/images/plant.svg';

// What has to be looked at in each project, and what happened before.
const work = {
  website: {
    about: 'A new site for the museum, with fewer steps to a ticket.',
    date: '12 January',
    started: '12 October',
    items: [
      { id: 'tickets', image: museum, name: 'Tickets', who: 'Noor Visser', when: 'Today, 10:42' },
      { id: 'hours', image: letters, name: 'Opening hours', who: 'Noor Visser', when: 'Yesterday' },
      { id: 'shop', image: blocks, name: 'Museum shop', who: 'Mia Chen', when: '18 December' },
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
    toast: { text: '', undo: null },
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

/** One project: what someone has to do comes first, and what happened is next to it. */
export const projectPage = (project = newProject()) => {
  const left = project.items.filter(({ approved }) => !approved);
  const [tone, status] = statusOf(project);

  const update = (element, changes) => {
    Object.assign(project, changes);
    const root = element.closest('.commonroom').parentElement;
    render(projectPage(project), root);
    return root;
  };
  const happened = (text) => [{ time: 'Just now', text }, ...project.history];

  const approve = (item) => ({ currentTarget }) => {
    const old = { items: project.items, history: project.history };
    const undo = ({ currentTarget: button }) => {
      button.closest('ana-toast').open = false;
      update(button, old);
    };
    const root = update(currentTarget, {
      items: project.items.map((one) => (one === item ? { ...one, approved: true } : one)),
      history: happened(`You approved ${item.name}`),
      toast: { text: `${item.name} is approved.`, undo },
    });
    root.querySelector('ana-toast').open = true;
    // The button is gone, so the focus goes to the next thing to do.
    root.querySelector('[data-part="approve"], [data-part="publish"]').focus();
  };
  const publish = async ({ currentTarget: button }) => {
    if (button.loading) return;
    button.loading = true;
    // There is no server, so this only waits a moment.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (!button.isConnected) return;
    const root = update(button, { published: true, history: happened(`You published ${project.title}`), toast: { text: `${project.title} is online.`, undo: null } });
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
        ${left.length || project.published || !project.items.length ? nothing : html`<ana-button data-part="publish" @click=${publish}>Publish</ana-button>`}
      </div>
      ${project.about ? html`<p class="ana-text-md-regular muted">${project.about}</p>` : nothing}
    </div>

    <div class="project">
      <div class="part">
        <section class="review" aria-labelledby="review" ?hidden=${!project.items.length}>
          <div class="title-row">
            <h2 class="ana-text-2xl-semibold" id="review" tabindex="-1">${left.length ? `${left.length} to review` : 'All reviewed'}</h2>
            <p class="ana-text-sm-regular muted">${project.items.length - left.length} of ${project.items.length} approved</p>
          </div>
          <div class="items">
            ${repeat(
              project.items,
              ({ id }) => id,
              (item) => html`
                <ana-card>
                  <img slot="media" src=${item.image} alt="" />
                  <h3 slot="heading">${item.name}</h3>
                  <p class="ana-text-sm-regular muted">${item.who}<br />${item.when}</p>
                  ${item.approved
                    ? html`<ana-badge slot="actions" tone="positive">Approved</ana-badge>`
                    : html`<ana-button slot="actions" data-part="approve" variant="secondary" @click=${approve(item)}>Approve<span class="hidden"> ${item.name}</span></ana-button>`}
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
              ({ who, when, text }) => html`
                <ana-list-item style="align-items: start">
                  <ana-avatar slot="start" label=${who} aria-hidden="true"></ana-avatar>
                  <p class="ana-text-sm-semibold">${who}</p>
                  <p class="ana-text-sm-regular muted">${when}</p>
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
      ${project.toast.text}
      ${project.toast.undo ? html`<ana-button slot="actions" variant="text" size="sm" @click=${project.toast.undo}>Undo</ana-button>` : nothing}
    </ana-toast>
  `, '', 'projects');
};
