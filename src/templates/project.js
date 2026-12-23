import { html, nothing, render } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { myName, page, photoFor, projects } from './commonroom.js';
import blocks from '../blocks/images/blocks.svg';
import boat from '../blocks/images/boat.svg';
import letters from '../blocks/images/letters.svg';
import mail from '../blocks/images/mail.svg';
import museum from '../blocks/images/museum.svg';
import placeholder from '../blocks/images/placeholder.svg';
import plant from '../blocks/images/plant.svg';

// The photos in each project, and what happened before.
const work = {
  website: {
    about: 'A new site for the museum, with fewer steps to a ticket.',
    date: '12 January',
    started: '12 October',
    items: [
      { id: 'evening', image: museum, name: 'The museum in the evening', who: 'Noor Visser', when: 'Today, 10:42' },
      { id: 'letters', image: letters, name: 'Letters above the door', who: 'Noor Visser', when: 'Yesterday' },
      { id: 'shop', image: blocks, name: 'Blocks from the shop', who: 'Mia Chen', when: '18 December' },
    ],
    history: [
      { time: 'Today, 10:42', text: 'Noor added The museum in the evening' },
      { time: '14 December', text: 'Robin joined the project' },
      { time: '12 October', text: 'Noor started the project' },
    ],
    comments: [
      { who: 'Noor Visser', when: 'Today, 10:42', text: 'I love this one, with the pink sun. Shall we put it on the first page?' },
      { who: 'Mia Chen', when: 'Today, 11:15', text: 'Yes! And the letters on the page with the opening hours.' },
    ],
  },
  photos: {
    about: 'All photos of the last ten years in one place, with a description for everyone.',
    online: true,
    date: '1 December',
    started: '2 November',
    items: [
      { id: 'garden', image: plant, name: 'The garden in spring', who: 'Sam Bakker', when: 'Yesterday' },
      { id: 'opening', image: boat, name: 'Opening night', who: 'Sam Bakker', when: '16 December' },
    ],
    history: [
      { time: 'Yesterday', text: 'Sam added 24 photos' },
      { time: '2 November', text: 'Sam started the project' },
    ],
    comments: [{ who: 'Sam Bakker', when: 'Yesterday', text: 'These are from the box in the cellar. Does anyone know who is on the boat?' }],
  },
  newsletter: {
    about: 'What we made this winter, for everyone who follows us.',
    date: '3 March',
    started: '17 December',
    items: [{ id: 'letter', image: mail, name: 'The letter for the cover', who: 'Mia Chen', when: 'Thursday' }],
    history: [{ time: 'Thursday', text: 'You added The letter for the cover' }],
    comments: [],
  },
};

/** Makes a project and puts it in the list, so you can also find it. It is empty, and it is only yours. */
export const createProject = ({ title, date, about }) => {
  const day = new Date(`${date}T12:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
  const id = `project-${projects.length + 1}`;
  projects.unshift({ id, image: placeholder, title, tone: 'neutral', status: 'Draft', text: `Goes online on ${day}`, who: [myName()], when: 'Changed just now' });
  work[id] = { about, date: day, started: 'Today', items: [], comments: [], history: [{ time: 'Just now', text: 'You started the project' }] };
  return id;
};

const newProject = (id = 'website') => {
  const project = projects.find((one) => one.id === id);
  return {
    ...project,
    ...structuredClone(work[id]),
  };
};

// What you did in a project stays while you walk through the prototype.
const kept = new Map();
export const currentProject = (id) => {
  if (!kept.has(id)) kept.set(id, newProject(id));
  return kept.get(id);
};

/** One project: the photos, and what people say about them. */
export const projectPage = (project = newProject()) => {
  const update = (element, changes) => {
    Object.assign(project, changes);
    const root = element.closest('.commonroom').parentElement;
    render(projectPage(project), root);
    return root;
  };
  const happened = (text) => [{ time: 'Just now', text }, ...project.history];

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
    root.querySelector('#photos').focus();
  };
  const post = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = new FormData(form).get('comment').trim();
    form.reset();
    update(form, { comments: [...project.comments, { who: myName(), when: 'Just now', text }] });
    form.querySelector('ana-text-area').focus();
  };

  // An empty project starts with this. Later it is below what people say.
  const adding = html`
    <ana-card>
      <h2 slot="heading">${project.items.length ? 'Add photos' : 'Start with a few photos'}</h2>
      <p>Everyone in the project can see them, and say what they think.</p>
      <ana-file-upload label="Photos" help="JPG or PNG, up to 5 MB each." accept="image/jpeg, image/png" max-size="5" multiple @change=${add}></ana-file-upload>
    </ana-card>
  `;

  return page(html`
    <div class="title">
      <ana-breadcrumb>
        <ana-breadcrumb-item label="Projects" href="#projects"></ana-breadcrumb-item>
        <ana-breadcrumb-item label=${project.title}></ana-breadcrumb-item>
      </ana-breadcrumb>
      <div class="people">
        <h1 class="ana-text-3xl-semibold" tabindex="-1">${project.title}</h1>
        <ana-badge tone=${project.tone}>${project.status}</ana-badge>
      </div>
      ${project.about ? html`<p class="ana-text-md-regular muted">${project.about}</p>` : nothing}
    </div>

    <div class="project">
      <div class="part">
        <section class="photos" aria-labelledby="photos" ?hidden=${!project.items.length}>
          <h2 class="ana-text-2xl-semibold" id="photos" tabindex="-1">${project.items.length} ${project.items.length === 1 ? 'photo' : 'photos'}</h2>
          <div class="items">
            ${repeat(
              project.items,
              ({ id }) => id,
              ({ image, name, who, when }) => html`
                <ana-card>
                  <img slot="media" src=${image} alt="" />
                  <h3 slot="heading">${name}</h3>
                  <p class="ana-text-sm-regular muted">${who}<br />${when}</p>
                </ana-card>
              `,
            )}
          </div>
        </section>

        ${project.items.length ? nothing : adding}

        <ana-card>
          <h2 slot="heading">${project.comments.length || 'No'} ${project.comments.length === 1 ? 'comment' : 'comments'}${project.comments.length ? '' : ' yet'}</h2>
          <ana-list>
            ${project.comments.map(
              ({ who, when, text }) => html`
                <ana-list-item style="align-items: start">
                  <ana-avatar slot="start" label=${who} src=${photoFor(who)} aria-hidden="true"></ana-avatar>
                  <p class="ana-text-sm-semibold">${who}</p>
                  <p class="ana-text-sm-regular muted">${when}</p>
                  <p style="margin-block-start: var(--ana-space-1)">${text}</p>
                </ana-list-item>
              `,
            )}
          </ana-list>
          <form @submit=${post}>
            <ana-text-area label="Your comment" name="comment" required></ana-text-area>
            <ana-button-group label="Your comment"><ana-button type="submit" variant="secondary">Post comment</ana-button></ana-button-group>
          </form>
        </ana-card>
        ${project.items.length ? adding : nothing}
      </div>

      <div class="part">
        <ana-card>
          <h2 slot="heading">About</h2>
          <ana-list>
            <ana-list-item><p>${project.online ? 'Online since' : 'Goes online'}</p><span slot="end">${project.date}</span></ana-list-item>
            <ana-list-item><p>Started</p><span slot="end">${project.started}</span></ana-list-item>
            <ana-list-item>
              <p>People</p>
              ${project.who.map((name) => html`<ana-avatar slot="end" size="sm" label=${name} src=${photoFor(name)}></ana-avatar>`)}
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
  `, '', 'projects');
};
