import { render } from 'lit';
import { keepHistory, pageFor } from '../templates/commonroom.js';

/**
 * All templates as one site. It starts at the login page, remembers what you do until you load it again,
 * and the back button of the browser works. The address of a page ends in its name, like #projects, so you can share it.
 */
export const startPrototype = () => {
  const root = document.createElement('div');
  const start = async () => {
    const draw = (await pageFor(location.hash.slice(1))) ?? (await pageFor('log-in'));
    render(draw(), root);
    keepHistory(root, draw);
  };
  start();
  return root;
};
