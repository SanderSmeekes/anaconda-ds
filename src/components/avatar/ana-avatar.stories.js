import { html } from 'lit';
import './ana-avatar.js';
// A drawing, so there is no photo of a real person in the repo.
import robin from './robin.svg';

export default {
  title: 'Components/Content/Avatar',
  id: 'components-avatar',
  component: 'ana-avatar',
  tags: ['draft'],
  args: { label: 'Robin de Vries', src: '', size: 'md' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  render: ({ label, src, size }) => html`<ana-avatar label=${label} src=${src} size=${size}></ana-avatar>`,
};

export const Initials = {};

export const Photo = { args: { src: robin } };

export const Small = { args: { size: 'sm' } };

/** For the top of a profile page. Next to text in a row, use `md` or `sm`. */
export const Large = { args: { size: 'lg', src: robin } };

/** You do not know the name yet, for example in an empty form. */
export const WithoutName = { name: 'Without a name', args: { label: '' } };

/** The photo cannot load, so the initials take over. */
export const BrokenPhoto = { name: 'The photo does not load', args: { src: 'data:image/png;base64,broken' } };
