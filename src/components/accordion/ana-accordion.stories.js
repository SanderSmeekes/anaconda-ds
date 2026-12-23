import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Content/Accordion',
  id: 'components-accordion',
  component: 'ana-accordion',
  subcomponents: { 'ana-accordion-item': 'ana-accordion-item' },
  tags: ['draft'],
  args: { variant: 'inline' },
  argTypes: { variant: { control: 'inline-radio', options: ['inline', 'card'] } },
  render: ({ variant }) => html`
    <ana-accordion variant=${variant} style="max-width: 560px">
      <ana-accordion-item open>
        <h3 slot="heading">Can I stop at any time?</h3>
        <p>Yes. You keep Pro until the end of the month you paid for.</p>
      </ana-accordion-item>
      <ana-accordion-item>
        <h3 slot="heading">What happens to my projects?</h3>
        <p>They stay. On the free plan you can open 2 projects at the same time.</p>
      </ana-accordion-item>
      <ana-accordion-item>
        <h3 slot="heading">Can I pay for the whole year?</h3>
        <p>Not yet. You pay every month.</p>
      </ana-accordion-item>
    </ana-accordion>
  `,
};

const bill = (amount) => html`
  <ana-list>
    <ana-list-item><p>Pro, monthly</p><span slot="end">${amount}</span></ana-list-item>
    <ana-list-item><p>Paid with</p><span slot="end">Bank account</span></ana-list-item>
  </ana-list>
  <ana-button variant="secondary" style="justify-self: start; align-self: start">Download bill</ana-button>
`;

/** A line between the items. It fits between text on a page. */
export const Inline = {};

/** Every item is a card. Use it straight on the page, when an item has more in it than some text. */
export const Card = {
  name: 'As cards',
  args: { variant: 'card' },
  render: ({ variant }) => html`
    <ana-accordion variant=${variant} style="max-width: 560px">
      <ana-accordion-item open help="Paid on 1 December 2026">
        <h2 slot="heading">December 2026</h2>
        ${bill('€8.00')}
      </ana-accordion-item>
      <ana-accordion-item help="Paid on 1 November 2026">
        <h2 slot="heading">November 2026</h2>
        ${bill('€8.00')}
      </ana-accordion-item>
      <ana-accordion-item help="Paid on 1 October 2026, with 50% off">
        <h2 slot="heading">October 2026</h2>
        ${bill('€4.00')}
      </ana-accordion-item>
    </ana-accordion>
  `,
};

/** In a card, the accordion is always `inline`. */
export const InACard = {
  name: 'In a card',
  render: () => html`
    <ana-card style="max-width: 440px">
      <h2 slot="heading">Questions about Pro</h2>
      <ana-accordion>
        <ana-accordion-item>
          <h3 slot="heading">Can I stop at any time?</h3>
          <p>Yes. You keep Pro until the end of the month you paid for.</p>
        </ana-accordion-item>
        <ana-accordion-item>
          <h3 slot="heading">What happens to my projects?</h3>
          <p>They stay. On the free plan you can open 2 projects at the same time.</p>
        </ana-accordion-item>
      </ana-accordion>
      <ana-button slot="actions">Choose Pro</ana-button>
    </ana-card>
  `,
};

/** With something before the title and at the end of the row, so people know enough without opening it. */
export const StartAndEnd = {
  name: 'With more in a row',
  render: () => html`
    <ana-accordion style="max-width: 480px">
      <ana-accordion-item help="Today, 10:42">
        <ana-icon slot="start" icon="food"></ana-icon>
        <h3 slot="heading">Bakery The Mill</h3>
        <span slot="end">€8.40</span>
        <p>Paid with your physical card.</p>
      </ana-accordion-item>
      <ana-accordion-item help="Yesterday, 18:05">
        <ana-avatar slot="start" label="Noor Visser" aria-hidden="true"></ana-avatar>
        <h3 slot="heading">Noor Visser</h3>
        <ana-badge slot="end" tone="info">Pending</ana-badge>
        <p>For the train to Utrecht.</p>
      </ana-accordion-item>
    </ana-accordion>
  `,
};
