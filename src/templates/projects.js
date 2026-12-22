import { html } from 'lit';
import { page, projects } from './commonroom.js';
import { currentProject, openProject, statusOf } from './project.js';

export const projectsPage = () =>
  page(
    html`
      <div class="title-row">
        <h1 class="ana-text-3xl-semibold" tabindex="-1">Projects</h1>
        <ana-button>Create project</ana-button>
      </div>
      <div class="panels projects">
        ${projects.map(
          ({ id, title, text, who, when }) => {
            const project = currentProject(id);
            const [tone, status] = statusOf(project);
            return html`
            <ana-card>
              <h2 slot="heading">${title}</h2>
              <ana-badge slot="end" tone=${tone}>${status}</ana-badge>
              <p>${project.published ? 'Online for everyone' : project.items.every(({ approved }) => approved) ? 'Everything is approved' : text}</p>
              <div class="people">
                ${who.map((person) => html`<ana-avatar label=${person} size="sm"></ana-avatar>`)}
                <span class="ana-text-sm-regular muted">${when}</span>
              </div>
              <ana-button slot="actions" variant="secondary" @click=${openProject(id)}>Open project</ana-button>
            </ana-card>
          `;
          },
        )}
      </div>
    `,
    '',
    'projects',
  );
