import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Navigation/Stepper',
  id: 'components-stepper',
  component: 'ana-stepper',
  subcomponents: { 'ana-step': 'ana-step' },
  tags: ['draft'],
  args: { label: 'Your order', current: 2, orientation: 'horizontal', 'can-go-back': false },
  argTypes: {
    current: { control: { type: 'number', min: 1, max: 5 } },
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
  },
  render: ({ label, current, orientation, 'can-go-back': canGoBack }) => html`
    <ana-stepper label=${label} current=${current} orientation=${orientation} ?can-go-back=${canGoBack} style="max-width: 640px">
      <ana-step label="Your details" help="Name and address."></ana-step>
      <ana-step label="Delivery" help="Choose a day that works for you."></ana-step>
      <ana-step label="Payment" help="By bank account or card."></ana-step>
      <ana-step label="Check and order" help="Nothing is final before this step."></ana-step>
    </ana-stepper>
  `,
};

export const Default = {};

/** Below each other, with a line of help. Good next to a form, or when the names are long. */
export const Vertical = { args: { orientation: 'vertical', current: 3 } };

/** You can press a step that is done, to repair something. Everything after it stays. */
export const CanGoBack = {
  name: 'Go back to a step',
  args: { current: 3, 'can-go-back': true },
  render: ({ label, current, orientation, 'can-go-back': canGoBack }) => html`
    <ana-stepper
      label=${label}
      current=${current}
      orientation=${orientation}
      ?can-go-back=${canGoBack}
      style="max-width: 640px"
      @back=${({ currentTarget, detail }) => (currentTarget.current = detail)}
    >
      <ana-step label="Your details"></ana-step>
      <ana-step label="Delivery"></ana-step>
      <ana-step label="Payment"></ana-step>
      <ana-step label="Check and order"></ana-step>
    </ana-stepper>
  `,
};

/** All steps are done, so nothing is "now" anymore. */
export const AllDone = { name: 'All done', args: { current: 5 } };

const step = ({ currentTarget }, change) => {
  const stepper = currentTarget.closest('[data-order]').querySelector('ana-stepper');
  stepper.current = Math.min(Math.max(stepper.current + change, 1), 5);
};

/** Under 560 pixels, it becomes a short line. A screen reader still reads all steps. */
export const Narrow = {
  name: 'On a phone',
  render: ({ label, current }) => html`
    <ana-stepper label=${label} current=${current} style="max-width: 358px">
      <ana-step label="Your details"></ana-step>
      <ana-step label="Delivery"></ana-step>
      <ana-step label="Payment"></ana-step>
      <ana-step label="Check and order"></ana-step>
    </ana-stepper>
  `,
};

/** Press the buttons to see it change. */
export const TryIt = {
  name: 'Try it',
  render: ({ label }) => html`
    <div data-order style="display: grid; gap: var(--ana-space-6); max-width: 640px">
      <ana-stepper label=${label} current="1">
        <ana-step label="Your details"></ana-step>
        <ana-step label="Delivery"></ana-step>
        <ana-step label="Payment"></ana-step>
        <ana-step label="Check and order"></ana-step>
      </ana-stepper>
      <ana-button-group label="Steps">
        <ana-button @click=${(event) => step(event, 1)}>Next</ana-button>
        <ana-button variant="ghost" @click=${(event) => step(event, -1)}>Back</ana-button>
      </ana-button-group>
    </div>
  `,
};
