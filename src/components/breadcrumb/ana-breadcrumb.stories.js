import { html } from 'lit';
import '../../index.js';

const stay = (event) => event.preventDefault();

export default {
  title: 'Components/Navigation/Breadcrumb',
  id: 'components-breadcrumb',
  component: 'ana-breadcrumb',
  subcomponents: { 'ana-breadcrumb-item': 'ana-breadcrumb-item' },
  tags: ['draft'],
  args: { label: 'Breadcrumb' },
  render: ({ label }) => html`
    <ana-breadcrumb label=${label} style="width: 560px; max-width: 100%" @click=${stay}>
      <ana-breadcrumb-item label="Shop" href="#shop"></ana-breadcrumb-item>
      <ana-breadcrumb-item label="Paper" href="#paper"></ana-breadcrumb-item>
      <ana-breadcrumb-item label="Notebook: Fewer colours"></ana-breadcrumb-item>
    </ana-breadcrumb>
  `,
};

export const Default = {};

/** Under 480 pixels, only the way back stays. */
export const Narrow = {
  name: 'On a phone',
  render: ({ label }) => html`
    <ana-breadcrumb label=${label} style="width: 320px" @click=${stay}>
      <ana-breadcrumb-item label="Shop" href="#shop"></ana-breadcrumb-item>
      <ana-breadcrumb-item label="Paper" href="#paper"></ana-breadcrumb-item>
      <ana-breadcrumb-item label="Notebook: Fewer colours"></ana-breadcrumb-item>
    </ana-breadcrumb>
  `,
};
