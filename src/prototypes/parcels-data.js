// The parcels of Doormat. The app, the shops, the delivery companies, the places and the people do not exist.
// It is always Thursday 14 January, so every date on the page is right.

export const me = { name: 'Mia Chen' };
export const today = 'Thursday 14 January';

export const friends = [
  { name: 'Sam Bakker', help: 'Works around the corner' },
  { name: 'Noor Visser', help: 'Lives on your street' },
  { name: 'Robin de Vries', help: 'Picked up a parcel for you before' },
];

const books = { name: 'Corner Books', address: 'Elm Street 4', open: 'Today until 18:00' };
const locker = { name: 'Station lockers', address: 'Station Square, next to the bikes', open: 'Day and night' };

/** `status` is `ready`, `coming`, `missed`, `returning` or `delivered`. The page only looks at this, and not at the delivery company. */
export const newParcels = () => ({
  toast: '',
  undo: null,
  current: 'shoes',
  reminders: { ready: true, before: true, last: true },
  parcels: [
    {
      id: 'shoes',
      name: 'Running shoes',
      shop: 'Long Way Shoes',
      company: 'Postbird',
      number: 'PB 5520 1874',
      status: 'ready',
      place: books,
      until: 'Today, 18:00',
      lastDay: true,
      later: 'Sunday 17 January, 18:00',
      code: '482 913',
      history: [
        { time: 'Friday 8 January', text: 'Ready at Corner Books' },
        { time: 'Friday 8 January', text: 'You were not at home' },
        { time: 'Thursday 7 January', text: 'Sent by Long Way Shoes' },
      ],
    },
    {
      id: 'jacket',
      name: 'Rain jacket',
      shop: 'North and Wet',
      company: 'Blue Van',
      number: 'BV 77 310 42',
      status: 'missed',
      place: books,
      price: '€89.00',
      history: [
        { time: 'Yesterday, 18:00', text: 'On its way back to the shop' },
        { time: 'Wednesday 6 January', text: 'Ready at Corner Books' },
        { time: 'Tuesday 5 January', text: 'Sent by North and Wet' },
      ],
    },
    {
      id: 'cookbook',
      name: 'Cookbook',
      shop: 'Paper Street',
      company: 'Quickbox',
      number: 'QB 0091 228',
      status: 'ready',
      place: locker,
      until: 'Monday 18 January',
      later: 'Thursday 21 January',
      code: '170 556',
      history: [
        { time: 'Yesterday, 15:20', text: 'Ready in the station lockers' },
        { time: 'Tuesday 12 January', text: 'Sent by Paper Street' },
      ],
    },
    {
      id: 'lamp',
      name: 'Desk lamp',
      shop: 'Bright Corner',
      company: 'Blue Van',
      number: 'BV 77 315 08',
      status: 'coming',
      when: 'Today, 14:00 to 16:00',
      choice: 'home',
      choices: [
        { value: 'home', label: 'At home', help: 'Today, 14:00 to 16:00' },
        { value: 'neighbour', label: 'With a neighbour', help: 'Today. You hear which house number.' },
        { value: 'point', label: 'At Corner Books', help: 'From tomorrow, 10:00', when: 'Tomorrow, from 10:00' },
      ],
      history: [
        { time: 'Today, 08:05', text: 'In the van' },
        { time: 'Tuesday 12 January', text: 'Sent by Bright Corner' },
      ],
    },
    {
      id: 'records',
      name: 'Two records',
      shop: 'Side B',
      company: 'Postbird',
      number: 'PB 5521 0033',
      status: 'coming',
      when: 'Tomorrow, 9:00 to 13:00',
      choice: 'home',
      choices: [
        { value: 'home', label: 'At home', help: 'Tomorrow, 9:00 to 13:00' },
        { value: 'saturday', label: 'At home, another day', help: 'Saturday 16 January, 10:00 to 14:00', when: 'Saturday, 10:00 to 14:00' },
        { value: 'neighbour', label: 'With a neighbour', help: 'Tomorrow. You hear which house number.' },
        { value: 'point', label: 'At Corner Books', help: 'Tomorrow, from 15:00', when: 'Tomorrow, from 15:00' },
      ],
      history: [
        { time: 'Today, 07:40', text: 'Arrived in your city' },
        { time: 'Yesterday, 16:10', text: 'Sent by Side B' },
      ],
    },
    {
      id: 'coffee',
      name: 'Coffee beans',
      shop: 'Slow Roast',
      company: 'Quickbox',
      number: 'QB 0090 871',
      status: 'delivered',
      where: 'With your neighbour at number 14',
      when: 'Yesterday',
      history: [
        { time: 'Yesterday, 11:32', text: 'Your neighbour at number 14 has it' },
        { time: 'Monday 11 January', text: 'Sent by Slow Roast' },
      ],
    },
  ],
});
