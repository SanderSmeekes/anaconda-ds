import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Filter',
  component: 'ana-filter',
  subcomponents: { 'ana-filter-option': 'ana-filter-option' },
  tags: ['draft'],
  args: { label: 'Topics', name: 'topic' },
  render: ({ label, name }) => html`
    <ana-filter label=${label} name=${name}>
      <ana-filter-option label="Design" value="design"></ana-filter-option>
      <ana-filter-option label="People" value="people"></ana-filter-option>
      <ana-filter-option label="Technology" value="technology"></ana-filter-option>
    </ana-filter>
  `,
};

/** Turn one on, and a button to show all of them comes at the end. */
export const Default = {};

/** With the number of results, so people know what they get. */
export const WithNumbers = {
  render: ({ label, name }) => html`
    <ana-filter label=${label} name=${name} .value=${['design']}>
      <ana-filter-option label="Design" value="design" count="12"></ana-filter-option>
      <ana-filter-option label="People" value="people" count="8"></ana-filter-option>
      <ana-filter-option label="Technology" value="technology" count="3"></ana-filter-option>
    </ana-filter>
  `,
};
