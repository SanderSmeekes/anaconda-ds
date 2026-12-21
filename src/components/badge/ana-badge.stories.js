import { html } from 'lit';
import './ana-badge.js';

export default {
  title: 'Components/Badge',
  component: 'ana-badge',
  tags: ['draft'],
  args: { label: 'Draft', tone: 'neutral' },
  argTypes: {
    label: { control: 'text', description: 'Text in the default slot.' },
    tone: { control: 'inline-radio', options: ['neutral', 'info', 'positive', 'critical'] },
  },
  render: ({ label, tone }) => html`<ana-badge tone=${tone}>${label}</ana-badge>`,
};

export const Neutral = {};
export const Info = { args: { tone: 'info', label: 'In review' } };
export const Positive = { args: { tone: 'positive', label: 'Published' } };
export const Critical = { args: { tone: 'critical', label: 'Failed' } };
