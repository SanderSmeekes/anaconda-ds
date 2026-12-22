import { html, nothing } from 'lit';
import color from '../../tokens/color.light.tokens.json';
import structure from '../../tokens/structure.tokens.json';
import './tokens.css';

export default {
  title: 'Foundations/Token examples',
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
};

// Reads the token files, so this page is never out of date.
const list = (node, path = []) =>
  '$value' in node
    ? [{ name: path.join('.'), css: `--ana-${path.join('-')}`, ...node }]
    : Object.entries(node).flatMap(([key, child]) => (key.startsWith('$') ? [] : list(child, [...path, key])));

const text = ({ $value: v }) => (v.unit ? `${v.value}${v.unit}` : [v].flat().join(', '));

const table = (tokens, sample) => html`
  <ul class="tokens">
    ${tokens.map(
      (token) => html`
        <li>
          <div class="sample">${sample(token)}</div>
          <div>
            <code>${token.name}</code>
            <p>${text(token)}${token.$description ? html`<br />${token.$description}` : nothing}</p>
          </div>
        </li>
      `,
    )}
  </ul>
`;

const swatch = (mode, css) =>
  html`<span class="swatch" data-mode=${mode}><span style="background: var(${css})"></span></span>`;

/** Each colour in light and in dark. */
export const Color = {
  render: () => table(list(color), ({ css }) => [swatch('light', css), swatch('dark', css)]),
};

export const Space = {
  render: () => table(list(structure.space, ['space']), ({ css }) => html`<span class="bar" style="width: var(${css})"></span>`),
};

export const Radius = {
  render: () =>
    table(list(structure.radius, ['radius']), ({ css }) => html`<span class="corner" style="border-radius: var(${css})"></span>`),
};

/** A card lies on the page, and the results of a search float over it. In dark mode you hardly see a shadow. */
export const Shadow = {
  render: () =>
    html`<ul class="tokens">
      ${['raised', 'floating'].map(
        (name) => html`<li>
          <div class="sample"><span class="corner" style="border: 0; border-radius: var(--ana-radius-md); background: var(--ana-color-surface-raised); box-shadow: var(--ana-shadow-${name})"></span></div>
          <div><code>shadow.${name}</code><p>${structure.shadow[name].$description}</p></div>
        </li>`,
      )}
    </ul>`,
};

/** Click a row to see how long it takes. */
export const Motion = {
  render: () =>
    table(list(structure.motion, ['motion']), ({ name, css }) =>
      name.includes('duration')
        ? html`<button
            class="track"
            aria-label="Play ${name}"
            style="--duration: var(${css})"
            @click=${({ currentTarget }) => currentTarget.toggleAttribute('data-moved')}
          >
            <span></span>
          </button>`
        : nothing,
    ),
};
