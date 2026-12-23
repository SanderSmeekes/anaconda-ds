# Anaconda

<img src="public/snake.webp" alt="The logo of Anaconda: a snake with a green eye and its mouth wide open, in front of a pink circle" width="360" height="303" />

A small web components library to practise with design systems, AI and Figma. It has 39 components, a few example pages, and 4 themes that each work in light and dark.

This is a practice project, so things will change and break.

**[Open the Storybook](https://sandersmeekes.github.io/anaconda-ds/)**. It updates after every push to `main`.

## Start

You need [Node](https://nodejs.org) 22.12 or newer.

```sh
npm install
npm run storybook
```

Storybook opens at http://localhost:6006. Change the theme and the mode in the toolbar.

## Commands

| Command | What it does |
| --- | --- |
| `npm run storybook` | Builds the tokens and opens Storybook. Run it again after changing a token. |
| `npm run check` | Tests the token files, and looks for missing tokens, raw colours, loose motion values and low contrast. |
| `npm run test:keyboard` | Presses the keys of each component in a real browser. Run `npm run build-storybook` first, and `npx playwright install chromium` once. |
| `npm run test:controls` | Uses every control in Storybook, and looks if the component follows. It needs the same two steps first. |
| `npm run test:contrast` | Measures the contrast of text on the real pixels, in every theme and mode. It needs the same two steps first. |
| `npm run test:high-contrast` | Checks that you can see what is on in the high contrast mode of Windows. It needs the same two steps first. |
| `npm run build-storybook` | Makes a version of Storybook you can put online. |

## Use it on a page

```js
import 'anaconda-ds';
import 'anaconda-ds/styles.css';
```

```html
<ana-button variant="secondary">Save changes</ana-button>
```

Set the theme and the mode on the page, or on a part of it. On a part, always set both:

```html
<html data-theme="fern" data-mode="dark">
```

The themes are `glossy`, `basic`, `fern` and `bubble`. Without a theme, you get `glossy`.

The class `ana-backdrop` gives a page some colour in Glossy, so the glass has something to show. Only use it for a page with one thing on it, like logging in. In the other themes it does nothing.

## What is where

- [How it works](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/how-it-works.md): where something belongs and how to add it.
- [Which component?](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/which-component.md): what to use when two components both look right.
- [Themes](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/themes.md): the looks we have, and their known issues.
- [Tokens](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/tokens.md): every token, its value and when to use it.
- [Hiss or Kiss](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/hiss-or-kiss.md): the game that turns choices into rules.
- [Decisions](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/decisions.md): what was chosen and why.
- [Component API](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/component-api.md): how properties, slots and events work in all components.
- [Changelog](https://github.com/SanderSmeekes/anaconda-ds/blob/main/CHANGELOG.md): what changed in each version.
- [CLAUDE.md](https://github.com/SanderSmeekes/anaconda-ds/blob/main/CLAUDE.md): the rules for AI tools.
- [Working in Figma](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/figma.md): how to build in Figma, and which differences are on purpose.

## Things to try

1. **Change a token.** Change `radius.md` in `tokens/structure.tokens.json`, then run `npm run storybook`.
2. **Add a component with AI.** Ask for an `ana-select`. See if it follows the rules in `CLAUDE.md`.
3. **Take it to Figma.** Start with only the variables:
   > Read docs/figma.md. Create the Figma variables from the tokens folder in my open file. Stop when the variables are done so I can check them.
4. **Then one component:**
   > Build ana-button in Figma from the code, using the variables. Follow the component table in docs/figma.md.
5. **Find the differences.** Change a radius in Figma by hand, then ask the AI to compare `ana-button` in Figma and code.

`CLAUDE.md` holds the instructions for AI tools. If the AI makes the same mistake twice, add a rule. A rule for one component goes in the comment of that component.

## Thanks

The icons come from [Lucide](https://lucide.dev), which is free to use under the ISC license. [Morphicons](https://www.morphicons.com) changes one icon into another.

The logo of Commonroom, the made-up app in the example pages, is changed from a placeholder by [Logoipsum](https://logoipsum.com). You can use it under [their license](https://logoipsum.com/license), but never as the logo of something real.

The ideas about motion and detail come from [Craft](https://craft.gustavofior.com/) by Gustavo Fior and [7 practical animation tips](https://emilkowal.ski/ui/7-practical-animation-tips) by Emil Kowalski.
