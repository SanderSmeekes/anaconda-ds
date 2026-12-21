// Cards that have a rule now. They are a test for agents, so never show this file to an agent that takes the test.
// If someone answers differently later, look at the rule again.
const issue = 'https://github.com/SanderSmeekes/anaconda-ds/issues/20';
const issue21 = 'https://github.com/SanderSmeekes/anaconda-ds/issues/21';

export const settled = {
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
  delete: 'Deleting or ending something, like a subscription, MUST ask first in an ana-modal, also if it is something small. After that, you MAY also offer Undo.',
  form: 'A form in it SHOULD have at most three fields. A longer form goes on its own page.',
  back: 'Deleting or ending something, like a subscription, MUST ask first in an ana-modal, also if it is something small. After that, you MAY also offer Undo.',
  disabled: 'It MUST NOT be `disabled` because a form is not complete. Let people press it, and show what is missing.',
  error: 'An error MUST be below the field that is wrong. A banner at the top MAY come with it, but it MUST NOT be the only message.',
  primary: 'A page SHOULD have only one primary button. Other cards use `secondary`. An open modal or drawer has its own.',
  banner: 'A message about one card SHOULD be in that card. A message about the whole page goes at the top.',
};
