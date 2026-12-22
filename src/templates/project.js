import { html, nothing, render } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { goTo, page, projects } from './commonroom.js';

// What has to be looked at in each project, and what happened before.
const work = {
  website: {
    items: [
      { id: 'tickets', name: 'Tickets', who: 'Noor Visser', when: 'Today, 10:42' },
      { id: 'hours', name: 'Opening hours', who: 'Noor Visser', when: 'Yesterday' },
      { id: 'shop', name: 'Museum shop', who: 'Mia Chen', when: '18 December' },
    ],
    history: [
      { time: 'Today, 10:42', text: 'Noor changed Tickets' },
      { time: '14 December', text: 'Buying a ticket takes two steps now' },
      { time: '12 October', text: 'Noor started the project' },
    ],
  },
  photos: {
    items: [
      { id: 'garden', name: 'The garden in spring', who: 'Sam Bakker', when: 'Yesterday' },
      { id: 'opening', name: 'Opening night', who: 'Sam Bakker', when: '16 December' },
    ],
    history: [
      { time: 'Yesterday', text: 'Sam added 24 photos' },
      { time: '2 November', text: 'Sam started the project' },
    ],
  },
  newsletter: {
    items: [{ id: 'text', name: 'The first text', who: 'Mia Chen', when: 'Thursday' }],
    history: [{ time: 'Thursday', text: 'Mia wrote the first text' }],
  },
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
  return items.every(({ approved }) => approved) ? ['positive', 'Ready'] : [tone, status];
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
  const post = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = new FormData(form).get('comment').trim();
    form.reset();
    update(form, { comments: [...project.comments, { who: 'Mia Chen', when: 'Just now', text }] });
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
        ${left.length || project.published ? nothing : html`<ana-button data-part="publish" @click=${publish}>Publish</ana-button>`}
      </div>
    </div>

    <div class="project">
      <div class="part">
        <ana-card>
          <h2 slot="heading">${left.length ? `${left.length} to review` : 'All reviewed'}</h2>
          <ana-table label="What to review">
            <table>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Changed by</th>
                  <th scope="col">Changed</th>
                  <th scope="col" class="ana-table-actions"><span class="ana-table-hidden">Review</span></th>
                </tr>
              </thead>
              <tbody>
                ${repeat(
                  project.items,
                  ({ id }) => id,
                  (item) => html`
                    <tr>
                      <th scope="row"><a class="ana-link" href=${`#${item.id}`}>${item.name}</a></th>
                      <td>${item.who}</td>
                      <td>${item.when}</td>
                      <td class="ana-table-actions">
                        ${item.approved
                          ? html`<ana-badge tone="positive">Approved</ana-badge>`
                          : html`<ana-button data-part="approve" variant="secondary" size="sm" @click=${approve(item)}>Approve<span class="ana-table-hidden"> ${item.name}</span></ana-button>`}
                      </td>
                    </tr>
                  `,
                )}
              </tbody>
            </table>
          </ana-table>
        </ana-card>

        <ana-card>
          <h2 slot="heading">${project.comments.length} comments</h2>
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
          <h2 slot="heading">What happened</h2>
          <ana-timeline>
            ${project.history.map(({ time, text }) => html`<ana-timeline-item time=${time} heading=${text}></ana-timeline-item>`)}
          </ana-timeline>
        </ana-card>
        <ana-card>
          <h2 slot="heading">People</h2>
          <ana-list>
            ${project.who.map(
              (name) => html`
                <ana-list-item>
                  <ana-avatar slot="start" label=${name} aria-hidden="true"></ana-avatar>
                  <p class="ana-text-md-semibold">${name}</p>
                </ana-list-item>
              `,
            )}
          </ana-list>
        </ana-card>
      </div>
    </div>

    <ana-toast>
      ${project.toast.text}
      ${project.toast.undo ? html`<ana-button slot="actions" variant="text" size="sm" @click=${project.toast.undo}>Undo</ana-button>` : nothing}
    </ana-toast>
  `, '', 'projects');
};

/** The button on a card in the overview opens it. */
export const openProject = (id) => ({ currentTarget }) => goTo(currentTarget, () => projectPage(currentProject(id)), `#${id}`);
