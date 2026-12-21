# Anaconda

A small web components library to practise with design systems, AI and Figma. It has 6 components, a light and a dark theme, and one set of tokens.

This is a practice project, so things will change and break.

**[Open the Storybook](https://sandersmeekes.github.io/anaconda-ds/)**. It updates after every push to `main`.

## Start

You need [Node](https://nodejs.org) 22.12 or newer.

```sh
npm install
npm run storybook
```

Storybook opens at http://localhost:6006. Switch between light and dark in the toolbar.

## Commands

| Command | What it does |
| --- | --- |
| `npm run storybook` | Builds the tokens and opens Storybook. Run it again after changing a token. |
| `npm run check` | Looks for missing tokens, raw colours, loose motion values and low contrast. |
| `npm run build-storybook` | Makes a version of Storybook you can put online. |

## Use it on a page

```js
import 'anaconda-ds';
import 'anaconda-ds/styles.css';
```

```html
<pb-button variant="secondary">Save changes</pb-button>
```

Add `data-theme="dark"` to any element to make that part dark.

## Things to try

1. **Change a token.** Change `palette.blue.600` in `tokens/core.json`, then run `npm run check`.
2. **Add a component with AI.** Ask for a `pb-checkbox`. See if it follows the rules in `CLAUDE.md`.
3. **Take it to Figma.** Start with only the variables:
   > Read CLAUDE.md. Create the Figma variables from the tokens folder in my open file. Stop when the variables are done so I can check them.
4. **Then one component:**
   > Build pb-button in Figma from the code, using the variables. Follow the component table in CLAUDE.md.
5. **Find the differences.** Change a radius in Figma by hand, then ask the AI to compare `pb-button` in Figma and code.

`CLAUDE.md` holds the instructions for AI tools. If the AI makes the same mistake twice, add a rule there.

## Thanks

The ideas about motion and detail come from [Craft](https://craft.gustavofior.com/) by Gustavo Fior and [7 practical animation tips](https://emilkowal.ski/ui/7-practical-animation-tips) by Emil Kowalski.
