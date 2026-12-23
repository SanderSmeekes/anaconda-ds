// Cards that have a rule now. They are a test for agents, so never show this file to an agent that takes the test.
// If someone answers differently later, look at the rule again.
const issue = 'https://github.com/SanderSmeekes/anaconda-ds/issues/20';
const issue21 = 'https://github.com/SanderSmeekes/anaconda-ds/issues/21';
const issue43 = 'https://github.com/SanderSmeekes/anaconda-ds/issues/43';
const issue44 = 'https://github.com/SanderSmeekes/anaconda-ds/issues/44';
const issue45 = 'https://github.com/SanderSmeekes/anaconda-ds/issues/45';
const issue66 = 'https://github.com/SanderSmeekes/anaconda-ds/issues/66';
const issue67 = 'https://github.com/SanderSmeekes/anaconda-ds/issues/67';

// When the answers of each issue came in.
export const dates = { [issue]: '21 December 2026', [issue21]: '21 December 2026', [issue43]: '22 December 2026', [issue44]: '22 December 2026', [issue45]: '22 December 2026', [issue66]: '23 December 2026', [issue67]: '23 December 2026' };

export const settled = {
  'chosen-chips': { answer: 'hiss', issue: issue67 },
  'chosen-in-list': { answer: 'kiss', issue: issue67 },
  'filters-scroll': { answer: 'kiss', issue: issue67 },
  'filters-button': { answer: 'kiss', issue: issue67 },
  'slides-part': { answer: 'kiss', issue: issue66 },
  'slides-whole': { answer: 'depends', issue: issue66 },
  'limit-slider': { answer: 'kiss', issue: issue45 },
  'parts-biggest': { answer: 'depends', issue: issue45 },
  'parts-fixed': { answer: 'kiss', issue: issue45 },
  'required-star': { answer: 'hiss', issue: issue43 },
  'required-optional': { answer: 'depends', issue: issue43 },
  'required-nothing': { answer: 'hiss', issue: issue43 },
  'saved-banner': { answer: 'depends', issue: issue43 },
  'saved-button': { answer: 'kiss', issue: issue43 },
  'loading-shapes': { answer: 'kiss', issue: issue44 },
  'loading-words': { answer: 'hiss', issue: issue44 },
  'loading-nothing': { answer: 'hiss', issue: issue44 },
  'form-modal-three': { answer: 'kiss', issue: issue21 },
  'form-modal-four': { answer: 'hiss', issue: issue21 },
  'form-page-five': { answer: 'kiss', issue: issue21 },
  'back-undo': { answer: 'kiss', issue: issue21 },
  'back-cancel-now': { answer: 'hiss', issue: issue21 },
  'delete-small-now': { answer: 'hiss', issue },
  'disabled-until-filled': { answer: 'hiss', issue },
  'delete-small-modal': { answer: 'kiss', issue },
  'disabled-never': { answer: 'kiss', issue },
  'delete-large-now': { answer: 'hiss', issue },
  'error-banner-only': { answer: 'hiss', issue },
  'primary-each-card': { answer: 'hiss', issue },
  'error-field-only': { answer: 'kiss', issue },
  'primary-one': { answer: 'depends', issue },
  'error-both': { answer: 'kiss', issue },
  'form-modal-two': { answer: 'kiss', issue },
  'banner-two': { answer: 'kiss', issue },
  'form-modal-five': { answer: 'depends', issue },
  'banner-in-card': { answer: 'kiss', issue },
  'form-drawer-five': { answer: 'hiss', issue },
};

// The rules that came from these cards, for each topic. The game shows them after you swipe.
// The text is the same as in the component or in CLAUDE.md, and npm run check compares them.
export const rules = {
  chosen: 'If someone chooses more than one thing from a list, everything MUST stay in its place. The control in the row shows that it is chosen, with a check. You MUST NOT move it to the top or to another list.',
  filters: 'It SHOULD have 2 to 8 options. With more than 6, a phone MUST show one button instead, that says how many are on. It opens an `ana-drawer` with an `ana-checkbox-group`.',
  slides: 'People MUST see a part of the next one, because that says there is more. One at a time is only for `gallery`.',
  limit: 'A limit that people set for themselves SHOULD be a slider, and it MUST count right away, without a button to save it.',
  parts: 'Meters below each other MUST keep the same order, also if the numbers change. A choice above them MAY let people change the order.',
  required: 'In a form, a field that people can skip MUST have `optional`. A field that they must fill in MUST NOT get a star or another mark.',
  saved: 'After something is saved and people stay on the page, the button MUST say so with `done`. If something changed in another place, a message in that card MAY come with it.',
  loading: 'A list that is on its way MUST have one. A title alone, or one line of text, looks like there is nothing.',
  delete: 'Deleting or ending something, like a subscription, MUST ask first in an ana-modal, also if it is something small. After that, you MAY also offer Undo.',
  form: 'A form in it SHOULD have at most three fields. A longer form goes on its own page.',
  back: 'Deleting or ending something, like a subscription, MUST ask first in an ana-modal, also if it is something small. After that, you MAY also offer Undo.',
  disabled: 'It MUST NOT be `disabled` because a form is not complete. Let people press it, and show what is missing.',
  error: 'An error MUST be below the field that is wrong. A banner at the top MAY come with it, but it MUST NOT be the only message.',
  primary: 'A page SHOULD have only one primary button. Other cards use `secondary`. An open modal or drawer has its own.',
  banner: 'A message about one card SHOULD be in that card. A message about the whole page goes at the top.',
};
