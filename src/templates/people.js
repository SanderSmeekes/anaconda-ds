import { html, nothing, render } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { me, myName, page, photoFor } from './commonroom.js';

const roles = {
  owner: { name: 'Owner', help: 'Can do everything, and pays the bill.' },
  editor: { name: 'Editor', help: 'Can change everything.' },
  viewer: { name: 'Viewer', help: 'Can only look.' },
};

const newTeam = () => ({
  sort: { by: 'name', direction: 'ascending' },
  editing: null,
  error: '',
  toast: { text: '', undo: null },
  // `seen` is the number of hours ago, so the rows can be sorted.
  people: [
    { id: 'mia', name: 'Mia Chen', email: 'mia.chen@example.com', role: 'owner', seen: 0, when: 'Now' },
    { id: 'noor', name: 'Noor Visser', email: 'noor.visser@example.com', role: 'editor', seen: 2, when: 'Today, 10:42' },
    { id: 'robin', name: 'Robin de Vries', email: 'robin@example.com', role: 'editor', seen: 26, when: 'Yesterday' },
    { id: 'sam', name: 'Sam Bakker', email: 'sam.bakker@example.com', role: 'viewer', seen: 120, when: '17 December' },
  ],
});

const first = ({ name }) => name.split(' ')[0];

// The team stays the same while you walk through the prototype.
let kept = null;
export const currentTeam = () => {
  kept ??= newTeam();
  // Someone who just made an account is in the team too, and Mia is not here now.
  if (me.isNew && !kept.people.some(({ id }) => id === 'me')) kept.people = [...kept.people, { id: 'me', role: 'editor', seen: 0 }];
  kept.people = kept.people.map((person) => {
    if (person.id === 'me') return { ...person, name: me.isNew ? myName() || me.email : person.name, email: me.isNew ? me.email : person.email, when: me.isNew ? 'Now' : 'Today' };
    return person.id === 'mia' ? { ...person, ...(!me.isNew && { name: myName(), email: me.email }), when: me.isNew ? 'Today' : 'Now' } : person;
  });
  return kept;
};

/** Who can do what. Someone changes a role or takes someone out, and a toast says it worked, with a way back. */
export const peoplePage = (team = newTeam()) => {
  const { people, sort, editing } = team;
  const sorted = people.toSorted((a, b) => (sort.by === 'name' ? a.name.localeCompare(b.name) : a.seen - b.seen) * (sort.direction === 'descending' ? -1 : 1));

  // Draws the page again with what changed.
  const update = (element, changes) => {
    Object.assign(team, changes);
    const root = element.closest('.commonroom').parentElement;
    render(peoplePage(team), root);
    return root;
  };
  const say = (element, text, changes) => {
    const old = { people: team.people };
    const undo = ({ currentTarget }) => {
      currentTarget.closest('ana-toast').open = false;
      update(currentTarget, old);
    };
    const root = update(element, { ...changes, toast: { text, undo } });
    root.querySelector('ana-toast').open = true;
    return root;
  };

  const sortBy = (by) => ({ currentTarget }) => update(currentTarget, { sort: { by, direction: currentTarget.direction } });
  const openRole = (person) => ({ currentTarget }) => (update(currentTarget, { editing: person }).querySelector('[data-part="role"]').open = true);
  const saveRole = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const role = new FormData(form).get('role');
    form.closest('ana-modal').open = false;
    if (role === editing.role) return;
    say(form, `${first(editing)} is ${role === 'editor' ? 'an editor' : 'a viewer'} now.`, {
      people: people.map((person) => (person === editing ? { ...person, role } : person)),
    });
  };
  const remove = (person) => ({ currentTarget }) => {
    const place = sorted.indexOf(person);
    const root = say(currentTarget, `${person.name} is not in the team anymore.`, { people: people.filter((other) => other !== person) });
    // The button is gone, so the focus goes to the next one, or to the title.
    const rows = [...root.querySelectorAll('tbody tr')];
    (rows[place]?.querySelector('ana-menu') ?? root.querySelector('h1')).focus();
  };
  const openInvite = ({ currentTarget }) => (update(currentTarget, { error: '' }).querySelector('[data-part="invite"]').open = true);
  const invite = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { email, role } = Object.fromEntries(new FormData(form));
    const error = people.some((person) => person.email === email) ? 'This person is already in the team.' : '';
    update(form, { error });
    if (error) {
      form.querySelector('ana-text-field').focus();
      return;
    }
    form.closest('ana-modal').open = false;
    form.reset();
    say(form, `We sent an invite to ${email}.`, { people: [...people, { id: email, name: email, email, role, invited: true, seen: 9999, when: 'Not yet' }] });
  };
  const direction = (by) => (sort.by === by ? sort.direction : 'none');

  return page(html`
    <div class="title-row">
      <div class="title">
        <h1 class="ana-text-3xl-semibold" tabindex="-1">People and roles</h1>
        <p class="ana-text-md-regular muted">${people.length} ${people.length === 1 ? 'person' : 'people'} in Commonroom</p>
      </div>
      <ana-button icon="add" @click=${openInvite}>Invite</ana-button>
    </div>

    <ana-table label="People in Commonroom">
      <table>
        <thead>
          <tr>
            <th scope="col"><ana-table-sort label="Name" direction=${direction('name')} @change=${sortBy('name')}></ana-table-sort></th>
            <th scope="col">Role</th>
            <th scope="col"><ana-table-sort label="Last here" direction=${direction('seen')} @change=${sortBy('seen')}></ana-table-sort></th>
            <th scope="col" class="ana-table-actions"><span class="ana-table-hidden">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          ${repeat(
            sorted,
            ({ id }) => id,
            (person) => html`
              <tr>
                <th scope="row">
                  <div class="person">
                    <ana-avatar label=${person.name} src=${photoFor(person.name)} aria-hidden="true"></ana-avatar>
                    <div>
                      <p class="ana-text-md-semibold">${person.name}</p>
                      ${person.invited ? nothing : html`<p class="ana-text-sm-regular muted">${person.email}</p>`}
                    </div>
                  </div>
                </th>
                <td>${roles[person.role].name}</td>
                <td>${person.invited ? html`<ana-badge tone="info">Invited</ana-badge>` : person.when}</td>
                <td class="ana-table-actions">
                  ${person.role === 'owner' || person.id === 'me'
                    ? nothing
                    : html`
                        <ana-menu label=${`More for ${person.name}`}>
                          <ana-menu-item label="Change role" @click=${openRole(person)}></ana-menu-item>
                          <ana-menu-item label="Take out of the team" separate @click=${remove(person)}></ana-menu-item>
                        </ana-menu>
                      `}
                </td>
              </tr>
            `,
          )}
        </tbody>
      </table>
    </ana-table>

    <ana-modal data-part="role" heading=${`What can ${editing ? first(editing) : 'this person'} do?`}>
      <form id="role" @submit=${saveRole}>
        <ana-radio-group label="Role" name="role" .value=${editing?.role ?? 'viewer'}>
          <ana-radio value="editor" label=${roles.editor.name} help=${roles.editor.help}></ana-radio>
          <ana-radio value="viewer" label=${roles.viewer.name} help=${roles.viewer.help}></ana-radio>
        </ana-radio-group>
        <ana-button-group label="Role">
          <ana-button type="submit">Save role</ana-button>
          <ana-button variant="ghost" @click=${({ currentTarget }) => (currentTarget.closest('ana-modal').open = false)}>Cancel</ana-button>
        </ana-button-group>
      </form>
    </ana-modal>

    <ana-modal data-part="invite" heading="Invite someone">
      <form @submit=${invite}>
        <ana-text-field label="Email" name="email" type="email" autocomplete="off" error=${team.error} required></ana-text-field>
        <ana-radio-group label="Role" name="role" value="viewer">
          <ana-radio value="editor" label=${roles.editor.name} help=${roles.editor.help}></ana-radio>
          <ana-radio value="viewer" label=${roles.viewer.name} help=${roles.viewer.help}></ana-radio>
        </ana-radio-group>
        <ana-button-group label="Invite">
          <ana-button type="submit">Send invite</ana-button>
          <ana-button variant="ghost" @click=${({ currentTarget }) => (currentTarget.closest('ana-modal').open = false)}>Cancel</ana-button>
        </ana-button-group>
      </form>
    </ana-modal>

    <ana-toast>
      ${team.toast.text}
      <ana-button slot="actions" variant="text" size="sm" @click=${team.toast.undo}>Undo</ana-button>
    </ana-toast>
  `);
};
