import { accountSettings } from './account-settings.js';
import { cancelPage } from './cancel-subscription.js';
import { namePage, signUpPage, startPage, topicsPage, workPage } from './first-time.js';
import { logInPage, resetPage } from './log-in.js';
import { notificationsPage } from './notifications.js';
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

/** It never says if there is an account with that address. Try it: fill in an address. */
export const ForgotPassword = { render: () => resetPage() };

/** Only an email address and a password. After this there are three short questions. */
export const SignUp = { render: () => signUpPage() };

/** Try it: type your name, and look at the round picture. It shows what your team will see. */
export const YourName = { render: () => namePage() };

/** From here on you can skip a question, because we do not need the answer. */
export const YourWork = { render: () => workPage() };

export const YourTopics = { render: () => topicsPage() };

/** The first page of someone new. Nothing is on it yet, so it says what you can do first. */
export const FirstPage = { render: () => startPage('Robin', ['Technology'], []) };

/** Try it: choose a kind, or mark everything as read. */
export const Notifications = { render: () => notificationsPage() };

/** Only the profile has a save button, because a switch works right away. Try it: cancel the subscription in Your plan. */
export const AccountSettings = { render: () => accountSettings() };

/** One page deeper than the settings. Try it: take the offer or cancel, and see what changes in Your plan. */
export const CancelSubscription = { render: () => cancelPage(accountSettings) };

/** This is what someone sees after cancelling. They can still change their mind. */
export const AccountSettingsCancelled = { render: () => accountSettings('cancelled') };

/** A table with a menu in every row. Try it: change a role, take someone out or invite someone, and undo it in the message at the bottom. */
export const PeopleAndRoles = { render: () => peoplePage() };
