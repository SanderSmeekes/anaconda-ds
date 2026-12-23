import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Data/Filter',
  id: 'components-filter',
  component: 'ana-filter',
  subcomponents: { 'ana-filter-option': 'ana-filter-option' },
  tags: ['draft'],
  args: { label: 'Topics', all: 'All', name: 'topic' },
  render: ({ label, all, name }) => html`
    <ana-filter label=${label} all=${all} name=${name}>
      <ana-filter-option label="Design" value="design"></ana-filter-option>
      <ana-filter-option label="People" value="people"></ana-filter-option>
      <ana-filter-option label="Technology" value="technology"></ana-filter-option>
    </ana-filter>
  `,
};

/** Turn on one or more. With the first one, you see everything again. */
export const Default = {};

/** With the number of results, so people know what they get. */
export const WithNumbers = {
  name: 'With numbers',
  render: ({ label, all, name }) => html`
    <ana-filter label=${label} all=${all} name=${name} .value=${['design']}>
      <ana-filter-option label="Design" value="design" count="12"></ana-filter-option>
      <ana-filter-option label="People" value="people" count="8"></ana-filter-option>
      <ana-filter-option label="Technology" value="technology" count="3"></ana-filter-option>
    </ana-filter>
  `,
};
