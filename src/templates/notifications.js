import { html, nothing, render } from 'lit';
import { me, page, photoFor, readAll } from './commonroom.js';

const row = ({ to, who, time, text, isNew }) => html`
  <ana-list-item>
    <ana-avatar slot="start" label=${who} src=${photoFor(who)} aria-hidden="true"></ana-avatar>
    <p class=${isNew ? 'ana-text-md-semibold' : 'ana-text-md-regular'}><a class="ana-link" href=${`#${to}`}>${text}</a></p>
    <p class="ana-text-sm-regular muted">${time}</p>
    ${isNew ? html`<ana-badge slot="end" tone="info">New</ana-badge>` : nothing}
  </ana-list-item>
`;

/** Everything that happened. What you did not see yet is in its own card at the top, so you can stop there. */
export const notificationsPage = (chosen = [], all = me.notifications) => {
  const shown = all.filter(({ kind }) => !chosen.length || chosen.includes(kind));
  const parts = [
    ['New', shown.filter(({ isNew }) => isNew)],
    ['Earlier', shown.filter(({ isNew }) => !isNew)],
  ].filter(([, list]) => list.length);
  const kinds = [...new Set(all.map(({ kind }) => kind))];
  const isNew = all.some((one) => one.isNew);

  const update = (element, now) => {
    const root = element.closest('.commonroom').parentElement;
    render(notificationsPage(now), root);
    return root;
  };
  const read = ({ currentTarget }) => {
    readAll(currentTarget);
    // The button goes away, so the focus goes to the title.
    update(currentTarget, chosen).querySelector('h1').focus();
  };

  return page(html`
    <div class="results" data-part="notifications">
      <div class="title-row">
        <div class="title">
          <h1 class="ana-text-3xl-semibold" tabindex="-1">Notifications</h1>
          <p class="ana-text-md-regular muted" role="status">${isNew ? `${all.filter((one) => one.isNew).length} new` : 'You have seen everything'}</p>
        </div>
        ${isNew ? html`<ana-button variant="secondary" @click=${read}>Mark all as read</ana-button>` : nothing}
      </div>
      ${kinds.length > 1
        ? html`
            <ana-filter label="About" .value=${chosen} @change=${({ currentTarget }) => update(currentTarget, currentTarget.value)}>
              ${kinds.map((kind) => html`<ana-filter-option label=${kind} value=${kind} count=${all.filter((one) => one.kind === kind).length}></ana-filter-option>`)}
            </ana-filter>
          `
        : nothing}
      ${parts.map(
        ([title, list]) => html`
          <section aria-labelledby=${`part-${title}`}>
            <h2 class="ana-text-xl-semibold" id=${`part-${title}`}>${title}</h2>
            <ana-card><ana-list>${list.map(row)}</ana-list></ana-card>
          </section>
        `,
      )}
    </div>
  `);
};
