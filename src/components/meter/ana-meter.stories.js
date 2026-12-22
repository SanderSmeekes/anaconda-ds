import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Meter',
  component: 'ana-meter',
  tags: ['draft'],
  args: { label: 'Food', help: '', end: '€212.40', percent: 45 },
  argTypes: { percent: { control: { type: 'range', min: 0, max: 100 } } },
  render: ({ label, help, end, percent }) => html`
    <ana-meter label=${label} help=${help} end=${end} percent=${percent} style="max-width: 400px"></ana-meter>
  `,
};

export const Default = {};

/** For something people do not know yet, like what counts. */
export const WithHelp = { args: { label: 'Storage', help: 'Photos count, and texts do not.', end: '6 of 10 GB', percent: 60 } };

/** Parts of the same whole, so you can compare the bars. The biggest one comes first. */
export const MoreThanOne = {
  render: () => html`
    <div style="display: grid; gap: var(--ana-space-4); max-width: 400px">
      <ana-meter label="Food" end="€212.40" percent="45"></ana-meter>
      <ana-meter label="Bills" end="€165.20" percent="35"></ana-meter>
      <ana-meter label="Travel" end="€94.40" percent="20"></ana-meter>
    </div>
  `,
};
