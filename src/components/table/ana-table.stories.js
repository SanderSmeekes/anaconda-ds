import { html } from 'lit';
import '../../index.js';

const bills = [
  ['December 2026', 'Paid', 'positive', '€8.00'],
  ['November 2026', 'Paid', 'positive', '€8.00'],
  ['October 2026', 'Paid back', 'neutral', '€4.00'],
];

const table = ({ label, narrow }) => html`
  <ana-table label=${label} narrow=${narrow} style="width: 640px; max-width: 100%">
    <table>
      <thead>
        <tr>
          <th scope="col">Bill</th>
          <th scope="col">Status</th>
          <th scope="col" class="ana-table-number">Amount</th>
          <th scope="col" class="ana-table-actions"><span class="ana-table-hidden">Actions</span></th>
        </tr>
      </thead>
      <tbody>
        ${bills.map(
          ([month, status, tone, amount]) => html`
            <tr>
              <th scope="row">${month}</th>
              <td><ana-badge tone=${tone}>${status}</ana-badge></td>
              <td class="ana-table-number">${amount}</td>
              <td class="ana-table-actions"><ana-button variant="ghost" size="sm">Download</ana-button></td>
            </tr>
          `,
        )}
      </tbody>
    </table>
  </ana-table>
`;

export default {
  title: 'Components/Data/Table',
  id: 'components-table',
  component: 'ana-table',
  subcomponents: { 'ana-table-sort': 'ana-table-sort' },
  tags: ['draft'],
  args: { label: 'Your bills', narrow: 'stack' },
  render: table,
};

export const Default = {};

/** Under 560 pixels, every row is a block. The name of the column is in front of each fact. */
export const Narrow = {
  name: 'On a phone',
  render: (args) => html`<div style="width: 320px">${table(args)}</div>`,
};

/** For numbers that people compare. The columns stay, and the table scrolls sideways. */
export const Scroll = {
  name: 'Scrolls sideways',
  args: { label: 'Visitors per month', narrow: 'scroll' },
  render: ({ label, narrow }) => html`
    <ana-table label=${label} narrow=${narrow} style="width: 320px">
      <table>
        <thead>
          <tr>
            <th scope="col">Page</th>
            ${['September', 'October', 'November', 'December'].map((month) => html`<th scope="col" class="ana-table-number">${month}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${[
            ['Tickets', '4,120', '4,380', '5,012', '6,204'],
            ['Opening hours', '2,904', '2,760', '2,811', '3,950'],
            ['Shop', '804', '911', '1,240', '2,077'],
          ].map(
            ([name, ...numbers]) => html`
              <tr>
                <th scope="row">${name}</th>
                ${numbers.map((number) => html`<td class="ana-table-number">${number}</td>`)}
              </tr>
            `,
          )}
        </tbody>
      </table>
    </ana-table>
  `,
};
