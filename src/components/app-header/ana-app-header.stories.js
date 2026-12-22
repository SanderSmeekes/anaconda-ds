import { html, nothing } from 'lit';
import '../../index.js';
import { logo } from '../../blocks/images/commonroom.js';

export default {
  title: 'Components/App header',
  component: 'ana-app-header',
  tags: ['draft'],
  parameters: { layout: 'fullscreen' },
  args: { brand: 'Commonroom', context: 'Settings', account: 'Mia Chen', photo: '', action: '' },
  argTypes: { action: { control: 'text', description: 'Label of the button in the slot `actions`.' } },
  render: ({ brand, context, account, photo, action }) => html`
    <ana-app-header brand=${brand} context=${context} account=${account} photo=${photo}>
      ${logo}
      ${action ? html`<ana-button slot="actions">${action}</ana-button>` : nothing}
    </ana-app-header>
  `,
};

export const Default = {};
export const WithAction = { args: { action: 'Invite' } };

/** Nobody is logged in yet, so there is a button and no avatar. */
export const LoggedOut = { args: { context: '', account: '', action: 'Log in' } };
