import { html } from 'lit';
import './ana-avatar.js';

// A drawing, so there is no photo of a real person in the repo.
const drawing = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88"><path fill="#f3d9c4" d="M0 0h88v88H0z"/><circle cx="44" cy="36" r="16" fill="#8a4b32"/><path fill="#24504a" d="M12 88c0-20 14-30 32-30s32 10 32 30z"/></svg>',
)}`;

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

export const Photo = { args: { src: drawing } };

export const Small = { args: { size: 'sm' } };

/** For the top of a profile page. Next to text in a row, use `md` or `sm`. */
export const Large = { args: { size: 'lg', src: drawing } };

/** You do not know the name yet, for example in an empty form. */
export const WithoutName = { name: 'Without a name', args: { label: '' } };

/** The photo cannot load, so the initials take over. */
export const BrokenPhoto = { name: 'The photo does not load', args: { src: 'data:image/png;base64,broken' } };
