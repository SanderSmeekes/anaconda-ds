import { html, nothing } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import museum from '../blocks/images/museum.svg';
import boat from '../blocks/images/boat.svg';
import palette from '../blocks/images/palette.svg';
import { live } from './shared.js';

export default { title: 'Patterns/Choose a few things', tags: ['!autodocs', 'draft'] };

const bought = [
  { id: 'print', what: 'the print', label: 'Print: The museum', help: 'A3, on thick paper.', price: 24, image: museum },
  { id: 'cards', what: 'the postcards', label: 'Postcards: A week on a boat', help: 'Set of 8, with envelopes.', price: 12.5, image: boat },
  { id: 'notebook', what: 'the notebook', label: 'Notebook: Fewer colours', help: 'A5, 120 pages with dots.', price: 9.5, image: palette },
];
const money = (amount) => `€${amount.toFixed(2)}`;

/** Choose another thing. The list stays where it is, and the new question comes below it. */
export const Example = {
  render: live({ chosen: ['print'] }, ({ chosen }, update) => {
    const things = bought.filter(({ id }) => chosen.includes(id));
    const choose = ({ currentTarget }) => update({ chosen: [...currentTarget.querySelectorAll('ana-checkbox')].filter(({ checked }) => checked).map(({ value }) => value) });
    return html`
      <form @submit=${(event) => event.preventDefault()}>
        <ana-checkbox-group variant="card" label="What do you want to send back?" required @change=${choose}>
          ${bought.map(
            ({ id, label, help, price, image }) => html`
              <ana-checkbox name="what" value=${id} label=${label} help=${help} end=${money(price)} ?checked=${chosen.includes(id)}><img slot="start" src=${image} alt="" /></ana-checkbox>
            `,
          )}
        </ana-checkbox-group>
        ${things.length
          ? html`
              <div class="fields">
                ${repeat(
                  things,
                  ({ id }) => id,
                  ({ id, what }) => html`
                    <ana-select label=${`Why do you send back ${what}?`} name=${`why-${id}`} required>
                      <option value="">Choose a reason</option>
                      <option value="mind">I changed my mind</option>
                      <option value="different">It looks different from the picture</option>
                      <option value="broken">It is damaged</option>
                      <option value="wrong">It is not what I ordered</option>
                    </ana-select>
                  `,
                )}
              </div>
            `
          : nothing}
        <p class="ana-text-md-regular" role="status">
          ${things.length ? html`You get <strong class="ana-text-md-semibold">${money(things.reduce((sum, { price }) => sum + price, 0))}</strong> back.` : 'Choose what goes back, and you see how much money you get.'}
        </p>
        <ana-button-group label="Send back"><ana-button type="submit">Choose how to send it</ana-button></ana-button-group>
      </form>
    `;
  }),
};
