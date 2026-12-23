import { html } from 'lit';
import { goTo, page, pageFor, photoFor, projects } from './commonroom.js';
import { createProject, currentProject } from './project.js';

export const openForm = ({ currentTarget }) => (currentTarget.closest('main').querySelector('ana-modal').open = true);
const create = async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const id = createProject(Object.fromEntries(new FormData(form)));
  form.closest('ana-modal').open = false;
  form.reset();
  goTo(form, await pageFor(id), `#${id}`);
};

/** The form to make a project, in a modal. It is on every page that has the button for it. */
export const newProjectForm = html`
  <ana-modal heading="New project">
    <form id="new-project" @submit=${create}>
      <ana-text-field label="Name" name="title" required></ana-text-field>
      <ana-text-field label="Goes online" name="date" type="date" min="2026-12-22" help="You can change this later." required></ana-text-field>
      <ana-text-area label="What is it for?" name="about" optional></ana-text-area>
      <ana-button-group label="New project"><ana-button type="submit">Create project</ana-button></ana-button-group>
    </form>
  </ana-modal>
`;

/** All projects. The one that changed last comes first. */
export const projectsPage = () => {
  const all = projects.map(({ id }) => currentProject(id));

  return page(
    html`
      <div class="title-row">
        <div class="title">
          <h1 class="ana-text-3xl-semibold" tabindex="-1">Projects</h1>
          <p class="ana-text-md-regular muted">What we are working on, with photos and what people say about them.</p>
        </div>
        <ana-button icon="add" @click=${openForm}>Create project</ana-button>
      </div>
      <div class="panels projects">
        ${all.map((project) => {
          const { id, image, title, who, date, online, tone, status, items, comments } = project;
          const count = (list, one) => `${list.length || 'No'} ${one}${list.length === 1 ? '' : 's'}`;
          return html`
            <ana-card>
              <img slot="media" src=${image} alt="" />
              <h2 slot="heading"><a class="ana-link ana-link-card" href=${`#${id}`}>${title}</a></h2>
              <ana-badge slot="end" tone=${tone}>${status}</ana-badge>
              <p>${online ? 'Online since' : 'Goes online on'} ${date}</p>
              <p class="ana-text-sm-regular muted">${count(items, 'photo')}, ${count(comments, 'comment').toLowerCase()}</p>
              <div class="people">
                ${who.map((person) => html`<ana-avatar label=${person} src=${photoFor(person)} size="sm"></ana-avatar>`)}
                <span class="ana-text-sm-regular muted">${who.length === 1 ? 'Only you' : `${who.length} people`}</span>
              </div>
            </ana-card>
          `;
        })}
      </div>
      ${newProjectForm}
    `,
    '',
    'projects',
  );
};
