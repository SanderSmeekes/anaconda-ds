import { html } from 'lit';
import '../index.js';
import './anaconda-looks.css';
import museum from '../blocks/images/museum.svg';

export default {
  title: 'Experiments/Anaconda looks',
  tags: ['!autodocs', 'experiment'],
  parameters: { layout: 'fullscreen' },
};

const looks = [
  ['now', 'Now', 'How it is today.'],
  ['refined', '1. Refined', 'The same blue. Only better details: bigger titles, softer edges, lighter bold.'],
  ['ink', '2. Ink', 'Black for the main action. Blue only for what is chosen.'],
  ['eye', '3. The eye', 'Black and white like the logo. The green of the eye for what is chosen.'],
];

const page = (look, mode) => html`
  <div class="look ${look} ${look === 'now' ? '' : 'fine'}" data-theme="anaconda" data-mode=${mode}>
    <ana-app-header brand="Commonroom" context="Museum website" account="Robin de Vries"></ana-app-header>
    <div class="page">
      <div class="title">
        <h1 class="ana-text-3xl-semibold big">Museum website</h1>
        <p class="ana-text-md-regular muted">3 pages to review before 12 January</p>
      </div>
      <ana-stepper label="Project" current="3">
        <ana-step label="Draft"></ana-step>
        <ana-step label="Design"></ana-step>
        <ana-step label="Review"></ana-step>
        <ana-step label="Online"></ana-step>
      </ana-stepper>
      <ana-tabs label="Project">
        <ana-tab label="Overview">
          <div class="two">
            <ana-card>
              <img slot="media" src=${museum} alt="" />
              <h2 slot="heading">Buying a ticket</h2>
              <ana-badge slot="end" tone="info">In review</ana-badge>
              <p>We took three steps out of the form, and more people finished it.</p>
              <ana-button slot="actions">Approve</ana-button>
              <ana-button slot="actions" variant="secondary">Give feedback</ana-button>
            </ana-card>
            <ana-card>
              <h2 slot="heading">Notify me</h2>
              <div class="fields">
                <ana-text-field label="Email" value="robin@example.com" help="Only for this project."></ana-text-field>
                <ana-list>
                  <ana-switch placement="end" label="New feedback" help="When someone writes something." checked></ana-switch>
                  <ana-switch placement="end" label="Weekly summary" help="Every Monday at 9:00."></ana-switch>
                </ana-list>
                <ana-checkbox label="Also send it to the team" checked></ana-checkbox>
              </div>
              <ana-button slot="actions">Save</ana-button>
              <ana-button slot="actions" variant="ghost">Cancel</ana-button>
            </ana-card>
          </div>
        </ana-tab>
        <ana-tab label="Photos"><p>38 of 412 photos still need a description.</p></ana-tab>
        <ana-tab label="People"><p>Robin de Vries and Sam Bakker.</p></ana-tab>
      </ana-tabs>
      <ana-accordion variant="card">
        <ana-accordion-item help="Changed today by Sam Bakker"><h3 slot="heading">Opening hours</h3><p>The new hours start on 1 February.</p></ana-accordion-item>
      </ana-accordion>
    </div>
  </div>
`;

/** The same page four times, with real components. Use the mode in the toolbar to see it in dark. */
export const Compare = {
  render: (_, { globals }) => html`
    <div class="looks">
      ${looks.map(
        ([look, name, text]) => html`
          <section>
            <p class="ana-text-sm-regular" style="color: var(--ana-color-text-default); background: var(--ana-color-surface-default)">
              <strong class="ana-text-sm-semibold">${name}</strong><br />${text}
            </p>
            ${page(look, globals.mode)}
          </section>
        `,
      )}
    </div>
  `,
};

const one = (look) => ({ render: (_, { globals }) => page(look, globals.mode) });
export const Now = one('now');
export const Refined = one('refined');
export const Ink = one('ink');
export const TheEye = one('eye');
