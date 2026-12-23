import { html } from 'lit';
import '../../index.js';

export default {
  title: 'Components/Feedback/Banner',
  id: 'components-banner',
  component: 'ana-banner',
  tags: ['draft'],
  args: { label: 'Your trial ends in 5 days.', tone: 'neutral', action: '' },
  argTypes: {
    label: { control: 'text', description: 'Text in the default slot.' },
    action: { control: 'text', description: 'Text of a button in the slot actions. Leave it empty for no button.' },
    tone: { control: 'inline-radio', options: ['neutral', 'info', 'positive', 'warning', 'critical'] },
  },
  render: ({ label, tone, action }) => html`
    <ana-banner tone=${tone} style="max-width: 640px">
      <p>${label}</p>
      ${action ? html`<ana-button slot="actions" variant="text" size="sm">${action}</ana-button>` : ''}
    </ana-banner>
  `,
};

export const Neutral = {};

export const Info = { args: { tone: 'info', label: 'Stay and pay 50% less for the next 3 months.' } };

export const Positive = { args: { tone: 'positive', label: 'Your payment went through.' } };

export const Warning = { args: { tone: 'warning', label: 'Your card expires this month. Add a new one to keep your plan.' } };

export const Critical = { args: { tone: 'critical', label: 'We could not charge your card. Your plan stops on 1 February.' } };

/** A button that belongs to the message goes in `actions`. */
export const WithAction = { name: 'With a link or button', args: { tone: 'info', label: 'Stay and pay 50% less for the next 3 months.', action: 'Get the discount' } };
