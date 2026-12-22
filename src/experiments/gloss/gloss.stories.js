import { html } from 'lit';
import { ref } from 'lit/directives/ref.js';
import '../../index.js';
import { header } from '../../templates/commonroom.js';
import { gloss } from './gloss.css.js';
import './gloss.css';

export default {
  title: 'Experiments/Gloss',
  tags: ['!autodocs', 'experiment'],
  parameters: { layout: 'fullscreen' },
  args: { look: 'glass', colour: 'accent' },
  argTypes: {
    look: { control: 'inline-radio', options: ['off', 'glass', 'aqua'], description: 'Glass is soft, aqua has a wet shine. Off is how the system looks now.' },
    colour: { control: 'inline-radio', options: ['accent', 'main'], description: 'The colour of the main button.' },
  },
};

const apply = (look) => (page) =>
  page && customElements.whenDefined('ana-search').then(() => page.querySelectorAll('*').forEach((element) => gloss(element, look)));

/**
 * Can the system shine? Change the look in the controls, and the theme and the mode in the toolbar.
 * All of it is calculated from the colours we already have.
 */
export const Page = {
  render: ({ look, colour }) => html`
    <div class="gloss" data-look=${look} data-colour=${colour} ${ref(apply(look))}>
      ${header('Gloss')}
      <main>
        <section class="start">
          <ana-badge tone="info">Experiment</ana-badge>
          <h1 class="ana-text-3xl-semibold">Buy your ticket before the rain starts</h1>
          <p class="ana-text-lg-regular">Two steps, one email, and you walk straight in.</p>
          <div class="row">
            <ana-button>Buy a ticket</ana-button>
            <ana-button variant="secondary">See what is on</ana-button>
          </div>
        </section>
        <section class="cards">
          <ana-card>
            <h2 slot="heading">Your visit</h2>
            <ana-stepper label="Your order" current="2">
              <ana-step label="Day"></ana-step><ana-step label="Details"></ana-step><ana-step label="Pay"></ana-step>
            </ana-stepper>
            <div class="fields"><ana-text-field label="Name" value="Mia Chen"></ana-text-field></div>
            <ana-button slot="actions">Next</ana-button>
            <ana-button slot="actions" variant="ghost">Back</ana-button>
          </ana-card>
          <ana-card>
            <h2 slot="heading">Tell me about</h2>
            <ana-list>
              <ana-switch placement="end" label="New paintings" checked></ana-switch>
              <ana-switch placement="end" label="Quiet hours" checked></ana-switch>
              <ana-switch placement="end" label="The café"></ana-switch>
            </ana-list>
            <ana-checkbox label="Only by email" checked></ana-checkbox>
          </ana-card>
          <ana-card>
            <h2 slot="heading">All buttons</h2>
            <div class="row">
              <ana-button>Main</ana-button>
              <ana-button variant="secondary">Secondary</ana-button>
              <ana-button variant="critical">Critical</ana-button>
              <ana-button size="sm">Small</ana-button>
              <ana-button icon="add" icon-only>Add</ana-button>
              <ana-button loading>Wait</ana-button>
              <ana-button disabled>Disabled</ana-button>
            </div>
          </ana-card>
        </section>
      </main>
    </div>
  `,
};
