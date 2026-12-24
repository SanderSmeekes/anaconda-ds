import { html } from 'lit';
import './index.js';
import museum from './blocks/images/museum.svg';
import boat from './blocks/images/boat.svg';
import plant from './blocks/images/plant.svg';
import { logo } from './blocks/images/commonroom.js';
import { photoOf } from './blocks/images/people.js';
import './overview.css';

export default {
  title: 'Components/All components',
  id: 'about-overview',
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
};

const open = ({ currentTarget }) => (currentTarget.nextElementSibling.open = true);
const close = ({ currentTarget }) => (currentTarget.closest('ana-modal, ana-drawer').open = false);

// The form of an example sends nothing, so the page does not load again.
const stay = (event) => event.preventDefault();

// The same folders as in the menu. `npm run check` looks if every component is here.
const all = {
  Actions: {
    Button: html`<ana-button>Save changes</ana-button> <ana-button variant="secondary" icon="edit">Edit</ana-button> <ana-button variant="ghost">Cancel</ana-button> <ana-button variant="critical">Delete</ana-button>`,
    'Button group': html`<ana-button-group label="Profile"><ana-button>Save</ana-button><ana-button variant="ghost">Cancel</ana-button></ana-button-group>`,
    Link: html`<p>Read <a class="ana-link" href="#about">how it works</a>.</p>`,
    Menu: html`<ana-menu label="More for Beach.jpg"><ana-menu-item label="Rename" icon="edit"></ana-menu-item><ana-menu-item label="Delete" icon="delete" separate></ana-menu-item></ana-menu>`,
  },
  Forms: {
    Checkbox: html`<ana-checkbox label="Send me the newsletter" checked></ana-checkbox>`,
    'Checkbox group': html`<ana-checkbox-group label="Topics"><ana-checkbox label="Design" name="topic" value="design" checked></ana-checkbox><ana-checkbox label="People" name="topic" value="people"></ana-checkbox></ana-checkbox-group>`,
    'File upload': html`<ana-file-upload label="Photos" help="JPG or PNG, up to 5 MB."></ana-file-upload>`,
    Prompt: html`<form @submit=${stay}><ana-prompt label="Ask about your parcels"></ana-prompt></form>`,
    Quantity: html`<ana-quantity label="How many" value="2"></ana-quantity>`,
    'Radio group': html`<ana-radio-group label="Who can see this?" value="team"><ana-radio value="all" label="Everyone"></ana-radio><ana-radio value="team" label="Only my team"></ana-radio></ana-radio-group>`,
    Select: html`<ana-select label="Language"><option>English</option><option>Nederlands</option></ana-select>`,
    Slider: html`<ana-slider label="Limit for each month" value="40" end="€400"></ana-slider>`,
    Switch: html`<ana-switch label="Comments on your work" checked></ana-switch>`,
    'Text area': html`<ana-text-area label="About this project"></ana-text-area>`,
    'Text field': html`<ana-text-field label="Email" type="email" help="Only for your receipt."></ana-text-field>`,
  },
  Navigation: {
    'App header': html`<ana-app-header brand="Commonroom" account="Robin de Vries" photo=${photoOf('Robin de Vries')}>${logo}</ana-app-header>`,
    Breadcrumb: html`<ana-breadcrumb><ana-breadcrumb-item label="Projects" href="#projects"></ana-breadcrumb-item><ana-breadcrumb-item label="New website"></ana-breadcrumb-item></ana-breadcrumb>`,
    Search: html`<ana-search label="Search stories and people"></ana-search>`,
    Sidebar: html`<ana-sidebar brand="Sam Bakker" help="Illustrator" style="position: static; height: auto"><ana-sidebar-item label="All work" href="#work" here></ana-sidebar-item><ana-sidebar-group label="Drawings"><ana-sidebar-item label="The museum" href="#museum" end="2026"></ana-sidebar-item><ana-sidebar-item label="Six blocks" href="#blocks" end="2025"></ana-sidebar-item></ana-sidebar-group></ana-sidebar>`,
    Stepper: html`<ana-stepper label="Your order" current="2"><ana-step label="Address"></ana-step><ana-step label="Delivery"></ana-step><ana-step label="Payment"></ana-step></ana-stepper>`,
    Tabs: html`<ana-tabs label="Spending"><ana-tab label="Week" open><p>€260.74</p></ana-tab><ana-tab label="Month"><p>€1,204.10</p></ana-tab></ana-tabs>`,
  },
  Data: {
    Facts: html`<ana-facts><ana-fact label="Open">Today until 18:00</ana-fact><ana-fact label="Phone">020 555 0142</ana-fact></ana-facts>`,
    Filter: html`<ana-filter label="Topics"><ana-filter-option label="Design" value="design"></ana-filter-option><ana-filter-option label="People" value="people"></ana-filter-option></ana-filter>`,
    List: html`<ana-list><ana-list-item><p>New website</p><ana-badge slot="end" tone="info">In progress</ana-badge></ana-list-item><ana-list-item><p>Photo library</p><ana-badge slot="end" tone="positive">Online</ana-badge></ana-list-item></ana-list>`,
    Meter: html`<ana-meter label="Food" end="€62.30" percent="35"></ana-meter>`,
    Table: html`<ana-table label="Prices"><table><thead><tr><th scope="col">Plan</th><th scope="col">Price</th></tr></thead><tbody><tr><th scope="row">Free</th><td>€0</td></tr><tr><th scope="row">Pro</th><td>€8</td></tr></tbody></table></ana-table>`,
    Timeline: html`<ana-timeline><ana-timeline-item time="Today, 10:42" heading="Noor wrote a comment"></ana-timeline-item><ana-timeline-item time="Yesterday" heading="Sam added a photo"></ana-timeline-item></ana-timeline>`,
  },
  Content: {
    Accordion: html`<ana-accordion><ana-accordion-item><h4 slot="heading">Can I stop at any time?</h4><p>Yes. You keep Pro until the end of the month.</p></ana-accordion-item><ana-accordion-item><h4 slot="heading">What happens to my projects?</h4><p>They stay.</p></ana-accordion-item></ana-accordion>`,
    Avatar: html`<ana-avatar label="Robin de Vries" src=${photoOf('Robin de Vries')}></ana-avatar> <ana-avatar label="Mia Chen"></ana-avatar>`,
    Badge: html`<ana-badge>Draft</ana-badge> <ana-badge tone="info">In review</ana-badge> <ana-badge tone="positive">Online</ana-badge> <ana-badge tone="warning">Last day</ana-badge> <ana-badge tone="critical">Failed</ana-badge>`,
    Bento: html`<ana-bento><ana-card><h4 slot="heading">Low water is at 14:20</h4><p>You can walk to the wreck.</p></ana-card><ana-card><p class="ana-text-3xl-semibold">6.4 m</p></ana-card><ana-card><h4 slot="heading">Full moon</h4></ana-card></ana-bento>`,
    Card: html`<ana-card><h4 slot="heading">Your plan</h4><p>Pro, €8 a month.</p><ana-button slot="actions" variant="secondary">Change plan</ana-button></ana-card>`,
    Carousel: html`<ana-carousel label="Three drawings"><ana-media><img src=${museum} alt="A museum" /></ana-media><ana-media><img src=${boat} alt="A boat" /></ana-media><ana-media><img src=${plant} alt="A plant" /></ana-media></ana-carousel>`,
    Chip: html`<ana-chip label="Amsterdam"></ana-chip>`,
    Embed: html`<ana-embed label="A map of the lake" site="Example Maps" src="about:blank"></ana-embed>`,
    Icon: html`<ana-icon icon="search"></ana-icon> <ana-icon icon="edit"></ana-icon> <ana-icon icon="cart"></ana-icon>`,
    Media: html`<ana-media caption="The museum in the evening"><img src=${museum} alt="A museum with a blue sky" /></ana-media>`,
    Prose: html`<div class="ana-prose"><p>Long text that people read from top to bottom, with a <strong>strong</strong> word in it.</p></div>`,
  },
  Feedback: {
    Banner: html`<ana-banner tone="info"><p>Your trial ends in 5 days.</p></ana-banner>`,
    Skeleton: html`<ana-skeleton label="Your activity is loading" rows="2"></ana-skeleton>`,
    Spinner: html`<ana-spinner label="Opening the file"></ana-spinner>`,
    Toast: html`<ana-button variant="secondary" @click=${open}>Show a toast</ana-button><ana-toast>Saved</ana-toast>`,
  },
  Overlays: {
    Drawer: html`<ana-button variant="secondary" @click=${open}>Open a drawer</ana-button><ana-drawer heading="Filters"><p>What belongs to the page behind it.</p><ana-button slot="actions" @click=${close}>Done</ana-button></ana-drawer>`,
    Modal: html`<ana-button variant="secondary" @click=${open}>Open a modal</ana-button><ana-modal heading="Delete Beach.jpg?"><p>You cannot undo this.</p><ana-button slot="actions" variant="critical" @click=${close}>Delete photo</ana-button><ana-button slot="actions" variant="ghost" @click=${close}>Keep photo</ana-button></ana-modal>`,
    Toggletip: html`<ana-toggletip label="What is a limit?">The most that your card can pay each month.</ana-toggletip>`,
    Tooltip: html`<ana-tooltip text="Edit"><ana-button variant="secondary" icon="edit" icon-only>Edit</ana-button></ana-tooltip>`,
  },
};

/** Every component once, in the same folders as in the menu. Press a name to open its page. */
export const AllComponents = {
  name: 'All components',
  render: () => html`
    <div class="overview">
      ${Object.entries(all).map(
        ([folder, components]) => html`
          <section>
            <h2 class="ana-text-2xl-semibold">${folder}</h2>
            <div>
              ${Object.entries(components).map(
                ([name, example]) => html`
                  <article>
                    <h3 class="ana-text-sm-semibold"><a class="ana-link" href=${`./?path=/docs/components-${name.toLowerCase().replace(' ', '-')}--docs`} target="_top">${name}</a></h3>
                    <div>${example}</div>
                  </article>
                `,
              )}
            </div>
          </section>
        `,
      )}
    </div>
  `,
};
