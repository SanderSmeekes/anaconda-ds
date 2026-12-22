import { html, nothing } from 'lit';
import '../../index.js';
import { icons } from '../icon/icons.js';

export default {
  title: 'Components/Actions/Button',
  id: 'components-button',
  component: 'ana-button',
  tags: ['draft'],
  args: { label: 'Button', variant: 'primary', size: 'md', icon: '', 'icon-only': false, disabled: false, loading: false, description: '', type: 'button' },
  argTypes: {
    // The same as `icon-only`, so it does not need its own row.
    iconOnly: { table: { disable: true } },
    label: { control: 'text', description: 'Text in the default slot.' },
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'text', 'critical'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
    icon: { control: 'select', options: ['', ...Object.keys(icons)] },
  },
  render: ({ label, variant, size, icon, 'icon-only': iconOnly, disabled, loading, description, type }) => html`
    <ana-button variant=${variant} size=${size} icon=${icon} ?icon-only=${iconOnly} ?disabled=${disabled} ?loading=${loading} description=${description || nothing} type=${type}
      >${label}</ana-button
    >
  `,
};

export const Primary = {};
export const Secondary = { args: { variant: 'secondary' } };
export const Ghost = { args: { variant: 'ghost' } };

/** For an action that belongs to a message, like in a banner. It takes the colour of the text around it. */
export const Text = { args: { variant: 'text', label: 'Get 50% off' } };
export const Critical = { args: { variant: 'critical', label: 'Delete account' } };
export const WithIcon = { args: { icon: 'add', label: 'Create project' } };

/** The hint shows the text that you do not see on the button. */
export const IconOnly = {
  args: { icon: 'edit', label: 'Edit', variant: 'ghost', 'icon-only': true },
  render: ({ label, variant, size, icon, 'icon-only': iconOnly, disabled, loading }) => html`
    <ana-tooltip text=${label} placement="bottom">
      <ana-button variant=${variant} size=${size} icon=${icon} ?icon-only=${iconOnly} ?disabled=${disabled} ?loading=${loading}
        >${label}</ana-button
      >
    </ana-tooltip>
  `,
};

export const Small = { args: { size: 'sm' } };
export const Disabled = { args: { disabled: true } };
export const Loading = { args: { loading: true } };

/** Click to see the label change into a spinner and back. */
export const SaveAndWait = {
  render: () => html`
    <ana-button
      @click=${({ currentTarget: button }) => {
        button.loading = true;
        setTimeout(() => (button.loading = false), 1500);
      }}
      >Save changes</ana-button
    >
  `,
};
