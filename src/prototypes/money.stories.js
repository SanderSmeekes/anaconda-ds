import { cardsPage } from './money-cards.js';
import { newMoney } from './money-data.js';
import { billPage, newSplit, partsPage, peoplePage } from './money-split.js';
import { homePage } from './money.js';

export default {
  title: 'Prototypes/Money',
  // The address stays the same, so old links still work.
  id: 'templates-money',
  tags: ['!autodocs', 'draft'],
  parameters: { layout: 'fullscreen' },
};

const halfway = (more) => ({ ...newMoney(), split: { ...newSplit(), amount: '84.65', title: 'Lunch at The Lighthouse', ...more } });

/** Start here. It is one app, so you can walk to every other page. Try it: the three dots of Latest activity show the list while it loads, empty, and with an error. */
export const Home = { render: () => homePage(newMoney()) };

/** The first step. Try it: add the receipt, and it fills in the rest. */
export const SplitTheBill = { name: 'Split: the bill', render: () => billPage(halfway({ amount: '', title: '' })) };

/** You search, and add people one by one. Try it: type a few letters and press Enter. */
export const SplitPeople = { name: 'Split: the people', render: () => peoplePage(halfway({ people: ['noor'] })) };

/** The same for everyone, a percentage or an exact amount. Try it: change one amount, and see what is left to divide. */
export const SplitParts = { name: 'Split: the parts', render: () => partsPage(halfway({ people: ['noor', 'sam', 'max'] })) };

/** Every change works right away. Try it: freeze a card, move a limit and reset it. */
export const Cards = { render: () => cardsPage(newMoney()) };
