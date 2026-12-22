import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Content/List',
  id: 'components-list',
  component: 'ana-list',
  subcomponents: { 'ana-list-item': 'ana-list-item' },
  tags: ['draft'],
  render: () => html`
    <ana-list style="max-width: 440px">
      <ana-list-item>
        <ana-avatar slot="start" label="Mia Chen"></ana-avatar>
        <p class="ana-text-md-semibold">Mia Chen</p>
        <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">mia.chen@example.com</p>
        <ana-badge slot="end">Owner</ana-badge>
      </ana-list-item>
      <ana-list-item>
        <ana-avatar slot="start" label="Sam Okafor"></ana-avatar>
        <p class="ana-text-md-semibold">Sam Okafor</p>
        <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">sam@example.com</p>
        <ana-button slot="end" variant="secondary" size="sm">Remove</ana-button>
      </ana-list-item>
      <ana-list-item>
        <ana-avatar slot="start" label="Robin de Vries"></ana-avatar>
        <p class="ana-text-md-semibold">Robin de Vries</p>
        <p class="ana-text-sm-regular" style="color: var(--ana-color-text-muted)">Invited yesterday</p>
        <ana-button slot="end" variant="secondary" size="sm">Send again</ana-button>
      </ana-list-item>
    </ana-list>
  `,
};

export const Default = {};

/** A control can be a row itself. The list only adds the lines. */
export const Settings = {
  render: () => html`
    <ana-list style="max-width: 440px">
      <ana-switch placement="end" label="Mentions and replies" help="When someone replies to your post." checked></ana-switch>
      <ana-switch placement="end" label="Weekly digest" help="Every Monday at 9:00."></ana-switch>
      <ana-switch placement="end" label="Product updates" help="New features and tips."></ana-switch>
    </ana-list>
  `,
};

/** A number at the end, like in an order. */
export const Amounts = {
  render: () => html`
    <ana-list style="max-width: 440px">
      <ana-list-item><p>Pro, monthly</p><span slot="end">€8.00</span></ana-list-item>
      <ana-list-item><p>Discount for 3 months</p><span slot="end">−€4.00</span></ana-list-item>
      <ana-list-item><p class="ana-text-md-semibold">To pay now</p><span slot="end" class="ana-text-md-semibold">€4.00</span></ana-list-item>
    </ana-list>
  `,
};

/** Between two parts that are not rows, use the class `ana-divider` on an `hr`. */
export const Divider = {
  render: () => html`
    <div style="display: grid; gap: var(--ana-space-4); max-width: 440px; color: var(--ana-color-text-default)">
      <p style="margin: 0">Your profile photo and name.</p>
      <hr class="ana-divider" />
      <p style="margin: 0">Your email address.</p>
    </div>
  `,
};
