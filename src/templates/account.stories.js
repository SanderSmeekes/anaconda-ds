import { accountSettings } from './account-settings.js';
import { cancelPage } from './cancel-subscription.js';
import { logInPage } from './log-in.js';
import { peoplePage } from './people.js';

export default {
  title: 'Templates/Account',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** Try it: leave a field empty, or fill in both and log in. */
export const LogIn = { render: () => logInPage() };

export const LogInWithErrors = {
  render: () =>
    logInPage({
      email: 'robin@example',
      emailError: 'Enter your full email address, like robin@example.com.',
      passwordError: 'Enter your password.',
    }),
};

/** Only the profile has a save button, because a switch works right away. Try it: cancel the subscription in Your plan. */
export const AccountSettings = { render: () => accountSettings() };

/** One page deeper than the settings. Try it: take the offer or cancel, and see what changes in Your plan. */
export const CancelSubscription = { render: () => cancelPage(accountSettings) };

/** This is what someone sees after cancelling. They can still change their mind. */
export const AccountSettingsCancelled = { render: () => accountSettings('cancelled') };

/** A table with a menu in every row. Try it: change a role, take someone out or invite someone, and undo it in the message at the bottom. */
export const PeopleAndRoles = { render: () => peoplePage() };
