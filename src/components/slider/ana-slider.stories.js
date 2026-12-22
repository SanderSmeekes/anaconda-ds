import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Slider',
  component: 'ana-slider',
  tags: ['draft'],
  args: { label: 'Photos on a page', help: '', end: '', value: 24, min: 0, max: 100, step: 1, name: 'photos', disabled: false },
  render: ({ label, help, end, value, min, max, step, name, disabled }) => html`
    <ana-slider
      label=${label}
      help=${help}
      end=${end}
      .value=${value}
      min=${min}
      max=${max}
      step=${step}
      name=${name}
      ?disabled=${disabled}
      style="max-width: 400px"
    ></ana-slider>
  `,
};

/** Without `end`, you see the number itself. */
export const Default = {};

/** The page writes the number as money, on every `input`. */
export const Money = {
  render: () => {
    const money = (value) => `€${value.toLocaleString('en')}`;
    return html`
      <ana-slider
        label="Spending each month"
        help="You spent €640 this month."
        end=${money(1500)}
        min="100"
        max="5000"
        step="50"
        value="1500"
        style="max-width: 400px"
        @input=${({ currentTarget }) => (currentTarget.end = money(currentTarget.value))}
      ></ana-slider>
    `;
  },
};

/** For a setting that does not count right now. Say why close to it. */
export const Disabled = { args: { disabled: true } };
