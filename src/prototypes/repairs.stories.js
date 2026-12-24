import { bookedState, bookingState, draw, miaState, newState } from './repairs.js';

export default {
  title: 'Prototypes/Noor Mends',
  // The address stays the same, so old links still work.
  id: 'templates-repairs',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

/** Start here. All links work, so you can walk through the whole site. Try it: choose Nederlands in the header. */
export const Home = { render: () => draw(newState(), 'home') };

/** What it costs and how long it takes, before someone books. */
export const Prices = { render: () => draw(newState(), 'prices') };

/** How to send it, and what happens after that. */
export const HowItWorks = { name: 'How it works', render: () => draw(newState(), 'how') };

/** Who does the work. */
export const About = { name: 'About Noor', render: () => draw(newState(), 'about') };

/** Try it: choose Cashmere or Not sure, and read what is below it. */
export const Knit = { name: 'Book: your knit', render: () => draw(newState(), 'knit') };

/** Try it: choose Something else. There is no price for that, so you ask for one. */
export const Damage = { name: 'Book: the damage', render: () => draw(bookingState(), 'damage') };

/** The day that you have it back changes with the week and the way to send it. */
export const Week = { name: 'Book: the week', render: () => draw(bookingState(), 'when') };

/** Everything that it costs is above the button. Try it: go back, choose that you bring it, and the address is gone. */
export const Details = { name: 'Book: your details', render: () => draw(bookingState(), 'details') };

/** It is booked, and this is what to do now. */
export const Booked = { name: 'Your repair', render: () => draw(bookedState(), 'repair') };

/** What you get back with every repair. */
export const Report = { render: () => draw(miaState(), 'report') };

/** All repairs of someone who is logged in. */
export const MyRepairs = { name: 'My repairs', render: () => draw(miaState(), 'mine') };

/** For a question, or a repair without a fixed price. */
export const Contact = { render: () => draw(newState(), 'contact') };

/** Any email address and any password work. */
export const LogIn = { name: 'Log in', render: () => draw(newState(), 'log-in') };

/** For someone without an account. After booking, only the password is still empty. */
export const SignUp = { name: 'Make an account', render: () => draw(newState(), 'sign-up') };
