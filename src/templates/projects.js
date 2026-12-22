import { html } from 'lit';
import { goTo, page, pageFor, projects } from './commonroom.js';
import { createProject, currentProject, statusOf, toReview as waiting } from './project.js';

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
      <div><ana-button type="submit">Create project</ana-button></div>
    </form>
  </ana-modal>
`;

const toReview = (project) => waiting(project).length;

/** What waits for you is on the card, so you do not have to open a project to know it. The project with the most work comes first. */
export const projectsPage = () => {
  const all = projects.map(({ id }) => currentProject(id)).sort((a, b) => toReview(b) - toReview(a));
  const total = all.reduce((sum, project) => sum + toReview(project), 0);

  return page(
    html`
      <div class="title-row">
        <div class="title">
          <h1 class="ana-text-3xl-semibold" tabindex="-1">Projects</h1>
          <p class="ana-text-md-regular muted">${total ? `${total} ${total === 1 ? 'thing waits' : 'things wait'} for you` : 'Nothing waits for you'}</p>
        </div>
        <ana-button icon="add" @click=${openForm}>Create project</ana-button>
      </div>
      <div class="panels projects">
        ${all.map((project) => {
          const { id, image, title, who, date, published } = project;
          const [tone, status] = statusOf(project);
          const left = toReview(project);
          return html`
            <ana-card>
              <img slot="media" src=${image} alt="" />
              <h2 slot="heading"><a class="ana-link ana-link-card" href=${`#${id}`}>${title}</a></h2>
              <ana-badge slot="end" tone=${tone}>${status}</ana-badge>
              <p>${published ? 'Online for everyone' : !project.items.length ? `Empty. Goes online on ${date}` : left ? html`<strong class="ana-text-md-semibold">${left} to review</strong> before ${date}` : project.items.some(({ asked }) => asked) ? 'Waiting for a change' : `Ready for ${date}`}</p>
              <div class="people">
                ${who.map((person) => html`<ana-avatar label=${person} size="sm"></ana-avatar>`)}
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
