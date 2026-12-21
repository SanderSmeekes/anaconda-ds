import { html } from 'lit';
import structure from '../../tokens/structure.tokens.json';
import './type-scale.css';

export default {
  title: 'Foundations/Type scale',
  tags: ['!autodocs'],
  argTypes: {
    text: { control: 'text', description: 'The text of the examples.' },
    weight: { control: 'inline-radio', options: ['regular', 'semibold'] },
  },
  args: { text: 'The quick brown fox jumps over the lazy dog' },
};

// Reads the token file, so this page is never out of date. The largest size comes first.
const { size, 'line-height': lineHeight } = structure.font;
const scale = Object.entries(size)
  .filter(([name]) => !name.startsWith('$'))
  .map(([name, token]) => ({ name, px: token.$value.value, line: lineHeight[name].$value.value, use: token.$description }))
  .reverse();

const render = ({ text, weight }) => html`
  <dl class="type-scale">
    ${scale.map(
      ({ name, px, line, use }) => html`
        <div>
          <dt>
            <strong>${name}</strong>
            <span>${px} / ${line}px</span>
            <span>${px / 16}rem</span>
          </dt>
          <dd>
            <p
              style="font: var(--ana-font-weight-${weight}) var(--ana-font-size-${name}) / var(--ana-font-line-height-${name}) var(--ana-font-family-body)"
            >
              ${text}
            </p>
            <span>${use}</span>
          </dd>
        </div>
      `,
    )}
  </dl>
`;

/** Every size with its line height. Change the theme in the toolbar to see another font. */
export const Regular = { args: { weight: 'regular' }, render };

export const Semibold = { args: { weight: 'semibold' }, render };
