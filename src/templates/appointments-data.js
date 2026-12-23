// The hairdresser of the example pages. The Good Cut, its address and the people do not exist.
// It is always Thursday 14 January 2027, so every date on the page is right.

export const salon = { name: 'The Good Cut', address: 'Elm Street 12, Amsterdam', open: 'Tuesday to Friday 9:00 to 18:00, Saturday until 13:00', phone: '020 555 0142' };

/** `price` is in cents, and `minutes` decides which times are long enough. */
export const treatments = {
  cut: { name: 'Cut', text: 'With washing and drying', minutes: 45, price: 4200 },
  clippers: { name: 'Clipper cut', text: 'Short all over, without washing', minutes: 30, price: 2600 },
  kids: { name: 'Children’s cut', text: 'Until 12 years', minutes: 30, price: 2200 },
  fringe: { name: 'Fringe', text: 'Only the front, on dry hair', minutes: 15, price: 1200 },
  colour: { name: 'Colour and cut', text: 'One colour, with washing and drying', minutes: 150, price: 11500 },
  highlights: { name: 'Highlights', text: 'With washing and drying, without a cut', minutes: 120, price: 9500 },
};

// From tomorrow, and three months ahead.
export const firstDay = '2027-01-15';
export const lastDay = '2027-04-14';

const noon = (day) => new Date(`${day}T12:00:00Z`);
const weekday = (day) => noon(day).getUTCDay();

// The parts of a day when nobody is in the chair yet, for each day of the week. Sunday and Monday are not in it.
const free = {
  2: [['09:00', '12:00'], ['13:00', '18:00']],
  3: [['14:00', '17:00']],
  4: [['10:30', '13:30']],
  5: [['09:30', '10:30'], ['16:30', '18:00']],
  6: [['09:00', '10:30']],
};

const toMinutes = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const toTime = (minutes) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

export const isBookable = (day) => day >= firstDay && day <= lastDay;
export const isClosed = (day) => !free[weekday(day)];

/** All times on a day that are long enough for a treatment. You can start every half hour. Next Thursday is full. */
export const timesOn = (day, treatment) => {
  if (!isBookable(day) || isClosed(day) || day === '2027-01-21') return [];
  return free[weekday(day)].flatMap(([from, until]) => {
    const last = toMinutes(until) - treatments[treatment].minutes;
    const times = [];
    for (let start = toMinutes(from); start <= last; start += 30) times.push(toTime(start));
    return times;
  });
};

/** The first five days with a time that is long enough. */
export const nextDays = (treatment) => {
  const days = [];
  for (let date = noon(firstDay); days.length < 5; date.setUTCDate(date.getUTCDate() + 1)) {
    const day = date.toISOString().slice(0, 10);
    if (timesOn(day, treatment).length) days.push(day);
  }
  return days;
};

export const dayName = (day) => noon(day).toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' });
export const date = (day) => noon(day).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
export const inWords = (day) => noon(day).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).replace(',', '');
export const howLong = (minutes) => (minutes < 60 ? `${minutes} minutes` : `${minutes / 60} hours`);
export const money = (cents) => `€${(cents / 100).toFixed(2)}`;
