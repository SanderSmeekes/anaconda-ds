import { render } from 'lit';
import '../index.js';
import './patterns.css';

// The examples do not send anything, so they only wait.
export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Makes an example that draws itself again. `view` gets `update`, that changes the state and gives back the element. */
export const live = (state, view) => () => {
  const root = document.createElement('div');
  root.className = 'pattern';
  const now = { ...state };
  const update = (change) => {
    Object.assign(now, change);
    render(view(now, update), root);
    return root;
  };
  return update({});
};

/** The new title gets the focus, so a screen reader reads where you are. */
export const toTitle = (root) => root.querySelector('h3').focus({ preventScroll: true });
