import { html } from 'lit';
import '../../index.js';
import { icons } from '../icon/icons.js';

export default {
  title: 'Components/Data/Meter',
  id: 'components-meter',
  component: 'ana-meter',
  tags: ['draft'],
  args: { label: 'Food', help: '', end: '€212.40', icon: '', percent: 45 },
  argTypes: { icon: { control: 'select', options: ['', ...Object.keys(icons)] }, percent: { control: { type: 'range', min: 0, max: 100 } } },
  render: ({ label, help, end, icon, percent }) => html`
    <ana-meter label=${label} help=${help} end=${end} icon=${icon} percent=${percent} style="max-width: 400px"></ana-meter>
  `,
};

/** Move `percent` in the controls, and the bar moves with it. */
export const Default = {};

/** For something people do not know yet, like what counts. */
export const WithHelp = { name: 'With help', args: { label: 'Storage', help: 'Photos count, and texts do not.', end: '6 of 10 GB', percent: 60 } };

/** Parts of the same whole, so you can compare the bars. They have one colour, and the name and the icon tell them apart. */
export const MoreThanOne = {
  name: 'More than one',
  render: () => html`
    <div style="display: grid; gap: var(--ana-space-4); max-width: 400px">
      <ana-meter icon="food" label="Food" end="€212.40" percent="45"></ana-meter>
      <ana-meter icon="bills" label="Bills" end="€165.20" percent="35"></ana-meter>
      <ana-meter icon="travel" label="Travel" end="€94.40" percent="20"></ana-meter>
    </div>
  `,
};
