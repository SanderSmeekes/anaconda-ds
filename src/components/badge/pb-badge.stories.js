import { html } from 'lit';
import './pb-badge.js';

export default {
  title: 'Components/Badge',
  component: 'pb-badge',
  args: { label: 'Draft', tone: 'neutral' },
  argTypes: {
    label: { control: 'text', description: 'Text in the default slot.' },
    tone: { control: 'inline-radio', options: ['neutral', 'info', 'positive', 'critical'] },
  },
  render: ({ label, tone }) => html`<pb-badge tone=${tone}>${label}</pb-badge>`,
};

export const Neutral = {};
export const Info = { args: { tone: 'info', label: 'In review' } };
export const Positive = { args: { tone: 'positive', label: 'Published' } };
export const Critical = { args: { tone: 'critical', label: 'Failed' } };
