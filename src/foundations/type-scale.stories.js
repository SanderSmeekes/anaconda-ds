import { html } from 'lit';
import structure from '../../tokens/structure.tokens.json';
import './tokens.css';
import './type-scale.css';

export default {
  title: 'Foundations/Type scale',
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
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
  <div class="tokens">
    <p class="ana-text-md-regular">Every size with its line height. Change the theme in the toolbar to see another font, or the text in the controls. The exact values are in <a class="ana-link" href="./?path=/docs/foundations-tokens--docs" target="_top">Tokens</a>.</p>
    <ul class="type-scale">
      ${scale.map(
        ({ name, px, line, use }) => html`
          <li>
            <p class="ana-text-${name}-${weight}">${text}</p>
            <div>
              <code>ana-text-${name}-${weight}</code>
              <span class="number">${px} / ${line}px, ${px / 16}rem</span>
              <span>${use}</span>
            </div>
          </li>
        `,
      )}
    </ul>
  </div>
`;

/** Every size with its line height. Change the theme in the toolbar to see another font. */
export const Regular = { args: { weight: 'regular' }, render };

export const Semibold = { args: { weight: 'semibold' }, render };
