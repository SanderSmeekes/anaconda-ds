import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Data/Facts',
  id: 'components-facts',
  component: 'ana-facts',
  subcomponents: { 'ana-fact': 'ana-fact' },
  tags: ['draft'],
  render: () => html`
    <ana-facts style="width: 400px; max-width: 100%">
      <ana-fact label="Address">Elm Street 4</ana-fact>
      <ana-fact label="Open">Tuesday to Friday 9:00 to 18:00, Saturday until 13:00</ana-fact>
      <ana-fact label="Phone">020 555 0142</ana-fact>
    </ana-facts>
  `,
};

export const Default = {};

/** The last row adds up the others, so it has more weight. */
export const Total = {
  name: 'With a total',
  render: () => html`
    <ana-facts style="width: 400px; max-width: 100%">
      <ana-fact label="Products">€55.50</ana-fact>
      <ana-fact label="Delivery">€3.95</ana-fact>
      <ana-fact label="You pay" total>€59.45</ana-fact>
    </ana-facts>
  `,
};

/** A card with a title says what the facts are about. */
export const InACard = {
  name: 'In a card',
  render: () => html`
    <ana-card style="width: 400px; max-width: 100%">
      <h2 slot="heading">Pick it up</h2>
      <ana-facts>
        <ana-fact label="Place">Corner Books</ana-fact>
        <ana-fact label="Open">Today until 18:00</ana-fact>
        <ana-fact label="Waits until">Monday 18 January</ana-fact>
      </ana-facts>
      <ana-button slot="actions" variant="secondary">Show code</ana-button>
    </ana-card>
  `,
};
