import { accountSettings } from './account-settings.js';
import { cancelPage } from './cancel-subscription.js';
import { logInPage } from './log-in.js';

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

/** Only the profile has a save button, because a switch works right away. */
export const AccountSettings = { render: accountSettings };

/** Try it: take the offer, or change the choices and cancel. Reload the story to start again. */
export const CancelSubscription = { render: cancelPage };
