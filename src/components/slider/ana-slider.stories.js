import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Forms/Slider',
  id: 'components-slider',
  component: 'ana-slider',
  tags: ['draft'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: { type: 'number', min: 1 } },
  },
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

/** Without `end`, you see the number itself. Press somewhere on the line, and the round part slides to it. */
export const Default = {};

/** The page writes the number as money, on every `input`. */
export const Money = {
  args: { label: 'Spending each month', help: 'You spent €640 this month.', value: 1500, min: 100, max: 5000, step: 50, name: 'limit' },
  argTypes: { value: { control: { type: 'range', min: 100, max: 5000, step: 50 } }, end: { table: { disable: true } } },
  render: ({ label, help, value, min, max, step, name, disabled }) => {
    const money = (number) => `€${number.toLocaleString('en')}`;
    return html`
      <ana-slider
        label=${label}
        help=${help}
        end=${money(value)}
        min=${min}
        max=${max}
        step=${step}
        name=${name}
        .value=${value}
        ?disabled=${disabled}
        style="max-width: 400px"
        @input=${({ currentTarget }) => (currentTarget.end = money(currentTarget.value))}
      ></ana-slider>
    `;
  },
};

/** For a setting that does not count right now. Say why close to it. */
export const Disabled = { args: { disabled: true } };
