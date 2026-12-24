import { html } from 'lit';
import { live, wait } from './shared.js';

export default { title: 'Patterns/Change a choice', tags: ['!autodocs', 'draft'] };

const places = {
  home: { name: 'At home', text: 'Lime Street 12' },
  shop: { name: 'At Corner Books', text: 'Elm Street 4' },
  locker: { name: 'In the station lockers', text: 'Station Square' },
};

/** What someone has now stays the same until they save. */
export const Example = {
  render: live({ place: 'home', message: '' }, ({ place, message }, update) => {
    const drawer = ({ currentTarget }) => currentTarget.closest('.pattern').querySelector('ana-drawer');
    const open = (event) => {
      const one = drawer(event);
      one.querySelector('ana-radio-group').value = place;
      one.open = true;
    };
    const save = async (event) => {
      event.preventDefault();
      const one = drawer(event);
      const button = one.querySelector('[type="submit"]');
      const { value } = one.querySelector('ana-radio-group');
      if (button.loading) return;
      button.loading = true;
      await wait(700);
      button.loading = false;
      if (!one.open) return;
      one.open = false;
      if (value !== place) update({ place: value, message: `Changed to: ${places[value].name.toLowerCase()}` }).querySelector('ana-toast').open = true;
    };
    return html`
      <ana-card>
        <h3 slot="heading">Your parcel</h3>
        <ana-list>
          <ana-list-item>
            <p class="ana-text-sm-regular muted">Where it goes</p>
            <p class="ana-text-md-semibold">${places[place].name}</p>
            <p class="ana-text-sm-regular muted">${places[place].text}</p>
            <ana-button slot="end" size="sm" variant="secondary" description="where it goes" @click=${open}>Change</ana-button>
          </ana-list-item>
        </ana-list>
      </ana-card>
      <ana-drawer heading="Where does it go?">
        <form @submit=${save}>
          <ana-radio-group label="Place" name="place" required .value=${place}>
            ${Object.entries(places).map(([value, { name, text }]) => html`<ana-radio value=${value} label=${name} help=${text}></ana-radio>`)}
          </ana-radio-group>
          <ana-button-group label="Place">
            <ana-button type="submit">Save</ana-button>
            <ana-button variant="ghost" @click=${(event) => (drawer(event).open = false)}>Do not change it</ana-button>
          </ana-button-group>
        </form>
      </ana-drawer>
      <ana-toast>${message}</ana-toast>
    `;
  }),
};
