# Anaconda

<img src="public/snake.webp" alt="The logo of Anaconda: a snake with a green eye and its mouth wide open, in front of a pink circle" width="360" height="303" />

A small web components library to practise with design systems, AI and Figma. It has 43 components, a few example pages, and 4 themes that each work in light and dark.

This is a practice project, so things will change and break.

**[Read the docs as plain pages](https://sandersmeekes.github.io/anaconda-ds/docs/)**. They have the same text and work without JavaScript, so an AI can read them too. The list for an AI is [llms.txt](https://sandersmeekes.github.io/anaconda-ds/llms.txt).

**[Open the Storybook](https://sandersmeekes.github.io/anaconda-ds/)**. It updates after every push to `main`.

## Start

You need [Node](https://nodejs.org) 22.12 or newer.

```sh
npm install
npm run storybook
```

Storybook opens at http://localhost:6006. Change the theme, the mode and the language in the toolbar.

## Commands

| Command | What it does |
| --- | --- |
| `npm run storybook` | Builds the tokens and opens Storybook. Run it again after changing a token. |
| `npm run check` | Tests the token files, and looks for missing tokens, raw colours, loose motion values and low contrast. |
| `npm run test:keyboard` | Presses the keys of each component in a real browser. |
| `npm run test:controls` | Uses every control in Storybook, and looks if the component follows. |
| `npm run test:contrast` | Measures the contrast of text on the real pixels, in every theme and mode. |
| `npm run test:high-contrast` | Checks that you can see what is on in the high contrast mode of Windows. |
| `npm run test:accessibility` | Looks at every example with axe, in light and dark. |
| `npm run build-storybook` | Makes a version of Storybook you can put online, and the plain pages for AI and search engines. |

The five tests with `test:` in the name need a real browser. Run `npm run build-storybook` first, and `npx playwright install chromium` once. If you already have Chrome, put its path in `CHROME_PATH`. The tests start their own server, on the ports 6007 and 6013 to 6017.

## Use it on a page

```js
import 'anaconda-ds';
import 'anaconda-ds/styles.css';
```

```html
<ana-button variant="secondary">Save changes</ana-button>
```

Without a theme, you get Glossy in light. [Tokens](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/tokens.md#modes-and-themes) shows how to choose another theme or dark mode.

The class `ana-backdrop` gives a page some colour in Glossy, so the glass has something to show. Only use it for a page with one thing on it, like logging in. In the other themes it does nothing.

## What is where

| Page | What you find there |
| --- | --- |
| [How it works](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/how-it-works.md) | Where something belongs, and how to add it |
| [Which component?](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/which-component.md) | What to use when two components both look right |
| [Patterns](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/patterns.md) | How components work together in a task, a change, and after you save |
| [Making a page](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/making-a-page.md) | How the example pages work, and what they share |
| [Component API](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/component-api.md) | How properties, slots and events work in all components |
| [Tokens](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/tokens.md) | Every token, its value and when to use it |
| [Themes](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/themes.md) | The looks we have, and their known issues |
| [Decisions](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/decisions.md) | What was chosen, and why |
| [Changelog](https://github.com/SanderSmeekes/anaconda-ds/blob/main/CHANGELOG.md) | What changed in each version |
| [Hiss or Kiss](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/hiss-or-kiss.md) | The game that turns choices into rules |
| [Working in Figma](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/figma.md) | How to build in Figma, and which differences are on purpose |
| [CLAUDE.md](https://github.com/SanderSmeekes/anaconda-ds/blob/main/CLAUDE.md) | The rules for AI tools |

## Things to try

| Try this | How |
| --- | --- |
| **Change a token** | Change `radius.md` in `tokens/theme.glossy.tokens.json`, then run `npm run storybook`. Every button and field changes. |
| **Make a component with AI** | Ask for something that we do not have yet, like a rating with stars. See if it follows the rules in `CLAUDE.md`. |
| **Find a difference** | Change a radius in Figma by hand. Then ask AI to compare `ana-button` in Figma and in code. |
| **Make a rule** | [Play a round of Hiss or Kiss](https://sandersmeekes.github.io/anaconda-ds/iframe.html?viewMode=story&id=experiments-hiss-or-kiss--play). Your answers can become rules. |

`CLAUDE.md` holds the instructions for AI tools. If the AI makes the same mistake twice, add a rule. A rule for one component goes in the comment of that component.

## Thanks

The icons come from [Lucide](https://lucide.dev), which is free to use under the ISC license. [Morphicons](https://www.morphicons.com) changes one icon into another.

The logo of Commonroom, the made-up app in the example pages, is changed from a placeholder by [Logoipsum](https://logoipsum.com). You can use it under [their license](https://logoipsum.com/license), but never as the logo of something real.

The ideas about motion and detail come from [Craft](https://craft.gustavofior.com/) by Gustavo Fior and [7 practical animation tips](https://emilkowal.ski/ui/7-practical-animation-tips) by Emil Kowalski.
