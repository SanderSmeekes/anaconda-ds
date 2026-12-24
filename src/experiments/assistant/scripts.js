// What the agent of Doormat says and does. There is no real AI: everything is written here, so it is the same every time.
// An answer is a list of parts. A real model sends the same kind of parts, so only this file would change.
// It is Thursday 14 January, like in the rest of Doormat.

export const starters = ['Where is my rain jacket?', 'What comes today?', 'Can Sam pick up my shoes?'];

const text = (...paragraphs) => ({ kind: 'text', paragraphs });
const work = (done, ...steps) => ({ kind: 'work', done, steps });

const jacket = [
  work('Looked at 2 places', { now: 'Looks at your parcels', was: 'Looked at your parcels', help: '6 parcels, 1 on its way back' }, { now: 'Asks Blue Van where it is', was: 'Asked Blue Van where it is', help: 'BV 77 310 42' }),
  text(
    'Your rain jacket is on its way back to the shop, North and Wet. It was at Corner Books from 6 January, and you did not pick it up before yesterday, 18:00.',
    'I can ask the shop to send it again, or ask for your €89.00 back. What do you want?',
  ),
  { kind: 'sources', list: [{ label: 'Blue Van, tracking', href: '#tracking' }, { label: 'Your parcels', href: '#parcels' }] },
  {
    kind: 'choice',
    label: 'Your rain jacket',
    options: [
      { value: 'again', label: 'Send it again', help: 'It takes about 3 days.' },
      { value: 'money', label: 'Get my money back', help: '€89.00, after the shop has it.' },
    ],
  },
];

const mail = {
  again: { text: 'Hello, my rain jacket is on its way back to you. Can you send it again? This time I am at home on Saturday.', what: 'Send it again' },
  money: { text: 'Hello, my rain jacket is on its way back to you. I do not need it anymore. Can you pay the €89.00 back?', what: 'Get your money back' },
};

/** What comes after someone chose something in the answer. */
export const afterChoice = (value) => [
  text('This is the message. I only send it if you say yes.'),
  { kind: 'permission', heading: 'Send this to North and Wet?', message: mail[value].text, facts: [['To', 'North and Wet'], ['It also sees', 'Your name and your order number']], yes: 'Send message', no: 'Do not send', value },
];
export const afterYes = [
  work('Sent the message', { now: 'Sends your message', was: 'Sent your message', help: 'To North and Wet, today at 10:42' }),
  text('It is sent. North and Wet answers within 2 days most of the time. You get a message from me when they do.'),
];
export const afterNo = [text('Fine, I sent nothing. The message is still here if you want it later.')];

const today = [
  work('Looked at your parcels', { now: 'Looks at your parcels', was: 'Looked at your parcels', help: '6 parcels' }),
  text('One parcel comes today, and one is waiting for you until 18:00.'),
  {
    kind: 'list',
    rows: [
      { name: 'Desk lamp', help: 'Today, 14:00 to 16:00, at home', tone: 'info', status: 'In the van' },
      { name: 'Running shoes', help: 'Corner Books, until 18:00', tone: 'warning', status: 'Last day' },
    ],
  },
];

const shoes = [
  work('Could not ask Postbird', { now: 'Asks Postbird', was: 'Asked Postbird', help: 'No answer after 10 seconds' }),
  { kind: 'error', text: 'Postbird does not answer. So I do not know if someone else can pick it up.' },
];
export const again = [
  work('Asked Postbird', { now: 'Asks Postbird again', was: 'Asked Postbird', help: 'PB 5520 1874' }),
  text('Yes, Sam can pick up your running shoes at Corner Books, until 18:00 today. Sam needs the pick-up code from you.', 'I do not share the code myself, because everyone who has it can take the parcel.'),
  { kind: 'sources', list: [{ label: 'Postbird, picking up for someone else', href: '#rules' }] },
];

const other = [text('This is only a test, so I know three things. Try one of these.'), { kind: 'starters' }];

export const answerTo = (question) => {
  const asked = question.toLowerCase();
  if (asked.includes('jacket')) return jacket;
  if (asked.includes('today')) return today;
  if (asked.includes('shoes') || asked.includes('sam')) return shoes;
  return other;
};
