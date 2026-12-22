import { html } from 'lit';
import { page, projects } from './commonroom.js';

export const projectsPage = () =>
  page(
    'Projects',
    html`
      <div class="title-row">
        <h1 class="ana-text-3xl-semibold">Projects</h1>
        <ana-button>Create project</ana-button>
      </div>
      <div class="panels projects">
        ${projects.map(
          ({ title, tone, status, text, who, when }) => html`
            <ana-card>
              <h2 slot="heading">${title}</h2>
              <ana-badge slot="end" tone=${tone}>${status}</ana-badge>
              <p>${text}</p>
              <div class="people">
                ${who.map((person) => html`<ana-avatar label=${person} size="sm"></ana-avatar>`)}
                <span class="ana-text-sm-regular muted">${when}</span>
              </div>
              <ana-button slot="actions" variant="secondary">Open project</ana-button>
            </ana-card>
          `,
        )}
      </div>
    `,
  );
