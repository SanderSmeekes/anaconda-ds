import { html } from 'lit';
import '../../index.js';
import plant from '../../blocks/images/plant.svg?raw';

export default {
  title: 'Components/Forms/File upload',
  id: 'components-file-upload',
  component: 'ana-file-upload',
  tags: ['draft'],
  args: { label: 'Photos for the story', help: 'JPG or PNG, up to 5 MB each.', error: '', variant: 'area', accept: 'image/jpeg, image/png', 'max-size': 5, multiple: true, disabled: false, required: false, optional: false, name: '' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['area', 'button'] },
    'max-size': { control: { type: 'number', min: 0 } },
    maxSize: { table: { disable: true } },
    files: { control: false },
  },
  render: ({ label, help, error, variant, accept, 'max-size': maxSize, multiple, disabled, required, optional, name, files = [] }) => html`
    <ana-file-upload
      style="max-width: 400px"
      label=${label}
      help=${help}
      error=${error}
      variant=${variant}
      accept=${accept}
      max-size=${maxSize}
      ?multiple=${multiple}
      ?disabled=${disabled}
      ?required=${required}
      ?optional=${optional}
      name=${name}
      .files=${files}
    ></ana-file-upload>
  `,
};

/** Drop a photo on it, and it opens to take it. Drop something else, like a PDF, and you get it back. */
export const Default = {};

/** A photo shows itself. Another file has an icon. */
export const WithFiles = {
  name: 'With files',
  args: {
    label: 'What do you want to send?',
    help: 'Up to 10 MB each.',
    accept: '',
    'max-size': 10,
    files: [new File([plant], 'plant-in-the-sun.svg', { type: 'image/svg+xml', lastModified: 1 }), new File([new Uint8Array(1300000)], 'What we decided in the meeting about the photo library.pdf', { type: 'application/pdf', lastModified: 2 })],
  },
};

/** Only a button, for a page that shows the photo itself. Choose one, and it grows out of the middle of the old one. */
export const Photo = {
  name: 'One photo',
  args: { label: 'Change photo', help: 'JPG or PNG, up to 5 MB.', variant: 'button', multiple: false },
  render: ({ label, help, error, variant, accept, 'max-size': maxSize }) => html`
    <div style="display: flex; align-items: center; gap: var(--ana-space-4)">
      <ana-avatar size="lg" label="Mia Chen"></ana-avatar>
      <ana-file-upload
        label=${label}
        help=${help}
        error=${error}
        variant=${variant}
        accept=${accept}
        max-size=${maxSize}
        @change=${({ currentTarget }) => (currentTarget.previousElementSibling.src = URL.createObjectURL(currentTarget.files[0]))}
      ></ana-file-upload>
    </div>
  `,
};

/** Press Send without a file. The form stops, and the error shows below the field. */
export const Required = {
  render: () => html`
    <form style="display: grid; gap: var(--ana-space-4); max-width: 400px" @submit=${(event) => event.preventDefault()}>
      <ana-file-upload label="Your bill" help="PDF, up to 5 MB." accept=".pdf" max-size="5" name="bill" required></ana-file-upload>
      <div><ana-button type="submit">Send</ana-button></div>
    </form>
  `,
};

/** The error says which file it is about, and what to do. The files that were right stay. */
export const Error = { args: { error: '“beach.tiff” is 18 MB. Choose a file up to 5 MB.' } };

export const Disabled = { args: { disabled: true } };
