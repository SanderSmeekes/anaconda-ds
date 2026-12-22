// The made-up money of Mia, and how to count with it. All amounts are in cents, so nothing gets lost when you divide.

export const me = { id: 'me', name: 'Mia Chen', email: 'mia.chen@example.com' };

export const contacts = [
  { id: 'amir', name: 'Amir Haddad', email: 'amir.haddad@example.com' },
  { id: 'lena', name: 'Lena Hofman', email: 'lena@example.com' },
  { id: 'max', name: 'Maximiliane van den Boogaard-Oosterhuis', email: 'maximiliane.boogaard@example.com' },
  { id: 'noor', name: 'Noor Visser', email: 'noor.visser@example.com' },
  { id: 'robin', name: 'Robin de Vries', email: 'robin@example.com' },
  { id: 'sam', name: 'Sam Bakker', email: 'sam.bakker@example.com' },
];
export const contact = (id) => (id === me.id ? me : contacts.find((one) => one.id === id));

export const categories = { food: 'Food', travel: 'Travel', bills: 'Bills', entertainment: 'Entertainment' };

export const statuses = { pending: { tone: 'info', name: 'Pending' }, settled: { tone: 'positive', name: 'Settled' }, declined: { tone: 'critical', name: 'Declined' } };

export const today = '2026-12-22';
const days = { '2026-12-22': 'Today', '2026-12-21': 'Yesterday' };
export const dayName = (day) => days[day] ?? new Date(`${day}T12:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

// `with` is how it was paid: one of the cards, or straight from the account.
const transactions = [
  { id: 't12', day: '2026-12-22', time: '09:12', name: 'Bakery The Mill', category: 'food', amount: -840, status: 'pending', with: 'physical' },
  { id: 't11', day: '2026-12-22', time: '08:40', name: 'Sam Bakker', who: 'sam', amount: 2400, status: 'settled', note: 'Tickets for the boat' },
  { id: 't10', day: '2026-12-21', time: '18:05', name: 'The International Railway and Ferry Company of the Netherlands', category: 'travel', amount: -3420, status: 'settled', with: 'virtual' },
  { id: 't9', day: '2026-12-21', time: '12:30', name: 'Present for Lena', shares: { robin: 2100, noor: 2100 }, amount: 4200, status: 'pending' },
  { id: 't8', day: '2026-12-21', time: '06:00', name: 'Filmhouse Monthly', category: 'entertainment', amount: -1199, status: 'settled', with: 'virtual' },
  { id: 't7', day: '2026-12-19', time: '21:48', name: 'Restaurant The Old Harbour Master and Daughters', category: 'food', amount: -6480, status: 'settled', with: 'physical' },
  { id: 't6', day: '2026-12-19', time: '15:20', name: 'Museum shop', category: 'entertainment', amount: -2250, status: 'declined', with: 'physical', note: 'The code was wrong three times.' },
  { id: 't5', day: '2026-12-18', time: '07:00', name: 'Commonroom', category: 'bank', amount: 264000, status: 'settled', note: 'Salary for December' },
  { id: 't4', day: '2026-12-18', time: '17:32', name: 'Supermarket The Corner', category: 'food', amount: -5235, status: 'settled', with: 'physical' },
  { id: 't3', day: '2026-12-17', time: '06:00', name: 'Green Energy Cooperative Amsterdam-Noord', category: 'bills', amount: -8900, status: 'settled' },
  { id: 't2', day: '2026-12-17', time: '20:15', name: 'Robin de Vries', who: 'robin', amount: -1500, status: 'settled', note: 'Our present for Noor' },
  { id: 't1', day: '2026-12-15', time: '06:00', name: 'Phone and internet', category: 'bills', amount: -4250, status: 'settled' },
].sort((a, b) => `${b.day} ${b.time}`.localeCompare(`${a.day} ${a.time}`));

// What was spent before the first payment in the list.
export const periods = {
  week: { label: 'Week', since: '2026-12-16', text: 'since 16 December', before: { food: 0, travel: 0, bills: 0, entertainment: 0 } },
  month: { label: 'Month', since: '2026-12-01', text: 'since 1 December', before: { food: 18240, travel: 6600, bills: 62000, entertainment: 2400 } },
  year: { label: 'Year', since: '2026-01-01', text: 'since 1 January', before: { food: 412385, travel: 148920, bills: 861500, entertainment: 96440 } },
};

const newCard = (more) => ({ frozen: false, shown: false, contactless: true, online: true, abroad: false, ...more });
export const limits = {
  physical: { month: { label: 'Payments each month', min: 10000, max: 500000, step: 5000, normal: 150000 }, day: { label: 'Cash each day', min: 0, max: 100000, step: 5000, normal: 25000 } },
  virtual: { month: { label: 'Payments each month', min: 10000, max: 300000, step: 5000, normal: 50000 }, day: { label: 'Payments each day', min: 0, max: 100000, step: 2500, normal: 20000 } },
};

/** Everything that can change. There is no server, so all pages share this one object. */
export const newMoney = () => ({
  accounts: { everyday: { name: 'Everyday', number: 'NL•• •••• •••• 48', balance: 248136 }, savings: { name: 'Savings', number: 'NL•• •••• •••• 07', balance: 640000 } },
  hidden: false,
  transactions: structuredClone(transactions),
  feed: 'ready',
  opened: null,
  notifications: [
    { id: 'n1', kind: 'requests', isNew: true, who: 'noor', title: 'Noor Visser asks for €18.50', text: 'For the groceries', when: 'Today, 09:30', amount: 1850, note: 'The groceries' },
    { id: 'n2', kind: 'security', isNew: true, title: 'Someone logged in on a new phone', text: 'In Utrecht. Not you? Freeze your cards.', when: 'Today, 08:15', cards: true },
    { id: 'n3', kind: 'activity', isNew: true, title: 'Filmhouse Monthly is settled', text: '€11.99 from Everyday', when: 'Yesterday, 14:00', transaction: 't8' },
    { id: 'n4', kind: 'requests', isNew: false, who: 'amir', title: 'Amir Haddad asks for €9.75', text: 'For coffee and cake', when: 'Sunday 20 December', amount: 975, note: 'Coffee and cake' },
    { id: 'n5', kind: 'activity', isNew: false, title: 'Museum shop was declined', text: 'The code was wrong three times.', when: 'Saturday 19 December', transaction: 't6' },
    { id: 'n6', kind: 'security', isNew: false, title: 'You changed your password', text: 'On your own laptop', when: 'Thursday 3 December' },
  ],
  cards: {
    physical: newCard({ name: 'Physical card', number: '5210 4417 0932 4821', until: '08/29', code: '417', spent: 27240, limits: { month: 150000, day: 25000 } }),
    virtual: newCard({ name: 'Virtual card', number: '5210 8806 1175 3094', until: '02/28', code: '062', spent: 9000, limits: { month: 50000, day: 20000 } }),
  },
  moving: 'send',
  reporting: null,
  errors: {},
  split: null,
  toast: { text: '', undo: null },
});

const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });
const round = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
export const money = (amount) => euro.format(amount / 100);
/** Without cents, for a limit. */
export const wholeMoney = (amount) => round.format(amount / 100);
/** With a plus or a minus, for what comes in and goes out. */
export const change = (amount) => `${amount < 0 ? '−' : '+'}${money(Math.abs(amount))}`;

/** The value of an amount field, in cents. */
export const cents = (value) => Math.round(Number(value) * 100);
/** And the other way around, for a field that already has an amount. */
export const amountOf = (inCents) => (inCents / 100).toFixed(2);

/** A percentage that someone typed, in hundredths. A comma and a point both work. Nothing is 0, and something that is not a number is null. */
export const readPercent = (text) => {
  const typed = text.replace(/[%\s]/g, '').replace(',', '.');
  return /^\d{0,3}(\.\d{0,2})?$/.test(typed) ? Math.round(Number(`0${typed}`) * 100) : null;
};

/** Divides an amount by weight, without losing a cent. The cents that are left go to who is closest to one more. */
export const divide = (total, weights) => {
  const all = weights.reduce((sum, weight) => sum + weight, 0);
  if (!all) return weights.map(() => 0);
  const exact = weights.map((weight) => (total * weight) / all);
  const parts = exact.map(Math.floor);
  const left = total - parts.reduce((sum, part) => sum + part, 0);
  const order = exact.map((value, index) => [value - parts[index], index]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (const [, index] of order.slice(0, left)) parts[index] += 1;
  return parts;
};

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
