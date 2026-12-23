import { accountSettings } from './account-settings.js';
import { cancelPage } from './cancel-subscription.js';
import { notificationsPage } from './notifications.js';

export default {
  title: 'Templates/Account',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** Only the profile has a save button, because a switch works right away. Try it: cancel the subscription in Your plan. */
export const AccountSettings = { name: 'Account settings', render: () => accountSettings() };

/** One page deeper than the settings. Try it: take the offer or cancel, and see what changes in Your plan. */
export const CancelSubscription = { name: 'Cancel subscription', render: () => cancelPage(accountSettings) };

/** This is what someone sees after cancelling. They can still change their mind. */
export const AccountSettingsCancelled = { name: 'Account settings cancelled', render: () => accountSettings('cancelled') };

/** Try it: choose a kind, or mark everything as read. */
export const Notifications = { render: () => notificationsPage() };
