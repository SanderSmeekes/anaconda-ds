// Cards that have a rule now. They are a test for agents, so never show this file to an agent that takes the test.
// If someone answers differently later, look at the rule again.
const issue = 'https://github.com/SanderSmeekes/anaconda-ds/issues/20';

export const settled = {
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
