import { namePage, signUpPage, startPage, topicsPage, workPage } from './first-time.js';
import { logInPage, resetPage } from './log-in.js';

export default {
  title: 'Templates/Log in',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** Try it: leave a field empty, or fill in both and log in. */
export const LogIn = { name: 'Log in', render: () => logInPage() };

export const LogInWithErrors = {
  name: 'Log in with errors',
  render: () =>
    logInPage({
      email: 'robin@example',
      emailError: 'Enter your full email address, like robin@example.com.',
      passwordError: 'Enter your password.',
    }),
};

/** It never says if there is an account with that address. Try it: fill in an address. */
export const ForgotPassword = { name: 'Forgot password', render: () => resetPage() };

/** Only an email address and a password. After this there are three short questions. */
export const SignUp = { name: 'Sign up', render: () => signUpPage() };

/** Try it: type your name, and look at the round picture. It shows what your team will see. */
export const YourName = { name: 'Sign up: your name', render: () => namePage() };

/** From here on you can skip a question, because we do not need the answer. */
export const YourWork = { name: 'Sign up: your work', render: () => workPage() };

export const YourTopics = { name: 'Sign up: your topics', render: () => topicsPage() };

/** The first page of someone new. Nothing is on it yet, so it says what you can do first. */
export const FirstPage = { name: 'First page', render: () => startPage('Robin', ['Technology'], []) };
