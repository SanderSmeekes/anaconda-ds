import { html, nothing } from 'lit';
import color from '../../tokens/color.light.tokens.json';
import dark from '../../tokens/color.dark.tokens.json';
import primitives from '../../tokens/primitives.tokens.json';
import basic from '../../tokens/theme.basic.tokens.json';
import bubble from '../../tokens/theme.bubble.tokens.json';
import fern from '../../tokens/theme.fern.tokens.json';
import glossy from '../../tokens/theme.glossy.tokens.json';
import structure from '../../tokens/structure.tokens.json';
import '../index.js';
import './tokens.css';

export default {
  title: 'Foundations/Token examples',
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
};

// The names and the descriptions come from the token files, so this page is never out of date.
const tokens = (group) => Object.entries(group).filter(([key]) => !key.startsWith('$'));
const value = ({ $value: v }) => `${v.value}${v.unit}`;
const words = (text) => text?.replaceAll('`', '');

const page = (intro, ...parts) => html`
  <div class="tokens">
    <p class="ana-text-md-regular">${intro} The exact values are in <a class="ana-link" href="./?path=/docs/foundations-tokens--docs" target="_top">Tokens</a>.</p>
    ${parts}
  </div>
`;
const part = (title, tiles) => html`
  <section>
    <h2 class="ana-text-xl-semibold">${title}</h2>
    <ul class="tiles">${tiles}</ul>
  </section>
`;
const tile = (names, sample, about) => html`
  <li>
    <div class="sample">${sample}</div>
    ${[names].flat().map((name) => html`<code>${name}</code>`)}
    ${about ? html`<p>${words(about)}</p>` : nothing}
  </li>
`;

// The same thing in light and in dark, next to each other.
const both = (theme, content, look = '') =>
  ['light', 'dark'].map((mode) => html`<div class="mode ${look}" data-theme=${theme} data-mode=${mode}>${content}</div>`);
const fill = (name, text, content) => html`<span class="fill" style="background: var(--ana-color-${name}); color: var(--ana-color-${text})">${content}</span>`;

// Follows a token through the layers, until there is a value.
const themes = { basic, bubble, fern, glossy };
const find = (path, ...files) => {
  for (const file of files) {
    const found = path.split('.').reduce((node, key) => node?.[key], file);
    if (found) return found;
  }
  return undefined;
};
const follow = (path, theme, mode) => {
  const files = [mode === 'dark' ? dark : color, structure, themes[theme], primitives];
  const steps = [];
  for (let next = path; next; ) {
    const { $value } = find(next, ...files);
    const link = typeof $value === 'string' && $value.match(/^\{(.+)\}$/)?.[1];
    steps.push({ name: next, value: link ? '' : ($value.hex ?? `${$value.value}${$value.unit}`) });
    next = link;
  }
  const at = (test) => steps.find(({ name }) => test.test(name));
  return { primitive: at(/^(palette|space)\./), theme: at(/^theme\./), semantic: at(/^(color|radius)\./) };
};
const swatch = (name) => (name.startsWith('palette.') || name.startsWith('theme.main') ? html`<span class="swatch" style="background: var(--ana-${name.replaceAll('.', '-')})"></span>` : nothing);
const step = (token, none) =>
  token ? html`<div class="layer">${swatch(token.name)}<div><code>${`--ana-${token.name.replaceAll('.', '-')}`.split(/(?<=\w)(?=-)/).map((word, index) => (index ? html`<wbr />${word}` : word))}</code>${token.value ? html`<p>${token.value}</p>` : nothing}</div></div>` : html`<p>${none}</p>`;

/** The same value in every layer, from what we have to what you see. Change the theme or the mode in the toolbar, and see which layers change. */
export const Layers = {
  name: 'From primitive to component',
  render: (_, { globals: { theme, mode } }) => {
    const row = (what, path, none, example) => {
      const layers = follow(path, theme, mode);
      return html`
        <tr>
          <th scope="row">${what}</th>
          <td>${step(layers.primitive, none.primitive)}</td>
          <td>${step(layers.theme, none.theme)}</td>
          <td>${step(layers.semantic, none.semantic)}</td>
          <td class="example">${example}</td>
        </tr>
      `;
    };
    return page(
      'Primitive is what we have, theme is what this look chooses, and semantic is what it is for. Every token points to the one on its left. We have no component tokens, so a component uses the semantic one.',
      html`
        <ana-table label="From primitive to component">
          <table>
            <thead>
              <tr>
                <th scope="col">What</th>
                <th scope="col">Primitive</th>
                <th scope="col">Theme</th>
                <th scope="col">Semantic</th>
                <th scope="col">Component</th>
              </tr>
            </thead>
            <tbody>
              ${row('The main colour', 'color.action.primary.default', {}, html`<ana-button>Save changes</ana-button>`)}
              ${row('An error', 'color.text.critical', { theme: 'Skipped. An error is the same in every theme.' }, html`<ana-text-field label="Name" error="Fill in your name."></ana-text-field>`)}
              ${row('A corner', 'radius.md', { primitive: 'Skipped. The theme holds the value.' }, html`<ana-button variant="secondary">Edit</ana-button>`)}
              ${row('Space', 'space.6', { theme: 'Skipped. It is the same in every theme.', semantic: 'Skipped. The component uses the primitive.' }, html`<ana-card><p>The space around this text.</p></ana-card>`)}
            </tbody>
          </table>
        </ana-table>
      `,
    );
  },
};

/** Every colour doing its job, in light on the left and in dark on the right. */
export const Color = {
  render: (_, { globals: { theme } }) => {
    const { surface, text, border, action, selected, feedback } = color.color ?? color;
    return page(
      'Every colour doing its job: in light on the left, in dark on the right.',
      part(
        'Surface',
        tokens(surface).map(([name, { $description }]) =>
          tile(`surface.${name}`, both(
              theme,
              html`${name === 'backdrop' ? html`<span class="ana-text-3xl-semibold" aria-hidden="true">Aa</span>` : nothing}<span class="area ${name}" style="background: var(--ana-color-surface-${name})"></span>`,
            ), $description),
        ),
      ),
      part(
        'Text',
        tokens(text).map(([name, { $description }]) =>
          tile(
            `text.${name}`,
            both(theme, html`<span class="letters ana-text-3xl-semibold" style="color: var(--ana-color-text-${name})">Aa</span>`, name === 'inverse' ? 'inverse' : ''),
            $description,
          ),
        ),
      ),
      part(
        'Border',
        tokens(border).map(([name, { $description }]) =>
          tile(`border.${name}`, both(theme, html`<span class="edge" style="border-color: var(--ana-color-border-${name})"></span>`), $description),
        ),
      ),
      part(
        'Action',
        tokens(action).map(([name, states]) =>
          tile(
            tokens(states).map(([state]) => `action.${name}.${state}`),
            both(
              theme,
              tokens(states)
                .filter(([state]) => state !== 'text')
                .map(([state]) => fill(`action-${name}-${state}`, `action-${name}-text`, state === 'hover' ? 'Hover' : name === 'critical' ? 'Delete' : 'Save')),
            ),
            states.default.$description,
          ),
        ),
      ),
      part('Selected', [
        tile(
          tokens(selected).map(([name]) => `selected.${name}`),
          both(theme, html`<span class="fill round" style="background: var(--ana-color-selected-default); color: var(--ana-color-selected-mark)"><ana-icon icon="check" size="sm"></ana-icon></span>`),
          selected.default.$description,
        ),
      ]),
      part(
        'Feedback',
        tokens(feedback).map(([name, pair]) =>
          tile(
            tokens(pair).map(([job]) => `feedback.${name}.${job}`),
            both(theme, fill(`feedback-${name}-background`, `feedback-${name}-text`, name[0].toUpperCase() + name.slice(1))),
          ),
        ),
      ),
    );
  },
};

/** The steps of space, at their real size. */
export const Space = {
  render: () =>
    page(
      'Every step at its real size. The number in the name is how many times 4 pixels it is. The last two are for between the parts of a page, and not inside a component.',
      html`
        <ul class="steps">
          ${tokens(structure.space).map(
            ([name, token]) => html`<li><span class="block" style="width: var(--ana-space-${name}); height: var(--ana-space-${name})"></span><code>space.${name}</code><span class="number">${value(token)}</span></li>`,
          )}
        </ul>
      `,
    ),
};

/** The corners of this theme. Change the theme in the toolbar to see others. */
export const Radius = {
  render: () =>
    page(
      'The corners of this theme. Change the theme in the toolbar to see how much they do.',
      part(
        'Corners',
        tokens(structure.radius).map(([name, { $description }]) =>
          tile(`radius.${name}`, html`<div class="mode"><span class="corner" style="border-radius: var(--ana-radius-${name})"></span></div>`, $description),
        ),
      ),
    ),
};

/** A card lies on the page, and the results of a search float over it. */
export const Shadow = {
  render: (_, { globals: { theme } }) =>
    page(
      'How far something is from the page. In dark, a lighter surface or a line does the work.',
      html`<ul class="tiles large">
        ${tokens(structure.shadow).reverse().map(([name, { $description }]) =>
          tile(`shadow.${name}`, both(theme, html`<span class="lifted" style="box-shadow: var(--ana-shadow-${name})"></span>`, 'soft'), $description),
        )}
      </ul>`,
    ),
};

const play = ({ currentTarget }) => currentTarget.closest('.tokens').toggleAttribute('data-moved');
const track = (name, token, style) => html`
  <li style=${style}>
    <div><code>${name}</code><span class="number">${token.$value.unit ? value(token) : nothing}</span></div>
    <div class="track"><span></span></div>
    <p>${words(token.$description)}</p>
  </li>
`;
const curve = ({ $value: [a, b, c, d] }) => html`
  <svg viewBox="-4 -24 108 132" aria-hidden="true"><path class="grid" d="M0 100H100M0 0H100" /><path d="M0 100C${a * 100} ${100 - b * 100} ${c * 100} ${100 - d * 100} 100 0" /></svg>
`;

/** Press Play to see the difference. */
export const Motion = {
  render: () => {
    const { duration, delay, easing, scale, blur } = structure.motion;
    return page(
      'Everything starts at the same time, so you see the difference.',
      html`<ana-button @click=${play}>Play</ana-button>`,
      html`
        <section>
          <h2 class="ana-text-xl-semibold">Duration</h2>
          <ul class="race">
            ${tokens(duration).map(([name, token]) => track(`duration.${name}`, token, `--duration: var(--ana-motion-duration-${name})`))}
          </ul>
        </section>
        <section>
          <h2 class="ana-text-xl-semibold">Delay</h2>
          <ul class="race">
            ${tokens(delay).map(([name, token]) => track(`delay.${name}`, token, `--delay: var(--ana-motion-delay-${name})`))}
          </ul>
        </section>
      `,
      part(
        'Easing',
        tokens(easing).map(([name, token]) =>
          tile(`easing.${name}`, html`<div class="mode">${curve(token)}<span class="ball" style="--easing: var(--ana-motion-easing-${name})"></span></div>`, token.$description),
        ),
      ),
      part('Scale and blur', [
        ...tokens(scale).map(([name, token]) =>
          tile(`scale.${name}`, html`<div class="mode"><span class="scales" style="--scale: var(--ana-motion-scale-${name})"></span></div>`, `${token.$description}${name === 'press' ? ' In Glossy it is 1, so nothing moves.' : ''}`),
        ),
        ...tokens(blur).map(([name, token]) =>
          tile(`blur.${name}`, html`<div class="mode"><span class="blurs ana-text-xl-semibold" style="--blur: var(--ana-motion-blur-${name})">Saved</span></div>`, token.$description),
        ),
      ]),
    );
  },
};
