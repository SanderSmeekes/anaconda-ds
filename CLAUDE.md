# Anaconda

A small web components library for practice. Code comes first, Figma follows. Built with Lit in plain JavaScript, so there is no TypeScript step.

MUST and MUST NOT have no exceptions, unless the rule itself names one. If you think you need another one, stop and ask. SHOULD means: do it, unless you have a good reason, and then say what the reason is. MAY means that it is fine, but you do not need it.

## The most important rules

1. You MUST read `custom-elements.json` before you use a component. It has the properties, slots, events, keys and `rules` of each one. You MUST follow those rules.
2. You MUST use `--ana-color-*` for colour. You MUST NOT use `--ana-palette-*`, `--ana-theme-*` or a raw colour in a component or a page.
3. If no token fits, you MUST stop and ask. You MUST NOT add a token to solve one case.
4. Text MUST have a contrast of at least 7:1 in every theme and mode. Disabled text and the edges of controls MUST have at least 3:1. If a colour does not reach this, change the colour, not the rule.
5. Every component MUST work with only a keyboard, and every control MUST have a visible focus ring and a name. The ring MUST be `focusRing` from `src/components/focus-styles.js`, unless it has to be inside the part.
6. You MUST reuse the property names that exist. You MUST NOT add a property for movement or another detail of the style.
7. You MUST NOT edit files that are made by a script: `src/tokens/`, `custom-elements.json` and the tables in `docs/tokens.md`.
8. You MUST NOT import or copy anything from `src/experiments/`.
9. You MUST run `npm run check` after each change, and it MUST pass. You MUST NOT change the check to make it pass.
10. You MUST read `docs/figma.md` before you do anything in Figma.
11. If you leave out or change a part of the request, you MUST say which part and why, in your last message and in the pull request.
12. Before you add something to Anaconda, like a component, a property or a block, you MUST ask: would a completely different site need this too? If only one project needs it, it MUST NOT go in Anaconda. It stays in that project, or it is left out. You MUST say that to the owner before you build it, also if the owner asked for it. If you are not sure, try it in `src/experiments/` first, with made-up content.

## Where things live

| Where | What | Read it when |
| --- | --- | --- |
| `custom-elements.json` | The API and the rules of every component, made from the code comments | You use a component |
| `docs/how-it-works.md` | Where something belongs, and what the statuses mean | You add something |
| `docs/which-component.md` | Which component to choose | You choose between two components |
| `docs/patterns.md` | How components work together: a task in steps, changing a choice, choosing a few things, and what happens after you save. Every pattern is a file in `docs/patterns/` | You make a page where someone does something |
| `docs/making-a-page.md` | What the example pages share, like `goTo`, `send` and the layout classes, and which day it is in them | You make or change a template |
| `docs/component-api.md` | The choices about properties, slots and events. `npm run check` compares its table of shared names with the code | You add a component or a property |
| `docs/tokens.md` | All tokens with their value and use | You need a token |
| `docs/decisions.md` | Why things are the way they are | You want to change the setup |
| `docs/hiss-or-kiss.md` | How the answers of the owner become rules | There is a new issue with the label `rules`, or you make a component |
| `docs/figma.md` | How to build in Figma, and which differences are on purpose | You work in Figma |

- `tokens/`: the source of all design decisions, in the [Design Tokens format 2025.10](https://www.designtokens.org/tr/2025.10/format/). Primitives hold the palette, theme holds the choices that make a look, structure holds space, size, radius, type and motion, and color holds colours by purpose.
- `src/tokens/`: CSS made from `tokens/`.
- `src/components/<name>/`: one component and its stories.
- `src/blocks/`: components filled in for one job, like pricing. One file is one folder in Storybook, and `docs/how-it-works.md` says which one. Look here before you make something new. Storybook is the source. The same blocks are in Figma, so change a block in both places.
- `src/patterns/`: a small example that works for each pattern. The text is in `docs/patterns/`. If a story needs other components to make sense, it is a pattern and MUST NOT be on the page of a component.
- `src/templates/`: pages to copy, built from the components, in the same folders as the blocks. A template MUST NOT use something from a prototype.
- `src/prototypes/`: whole made-up sites to walk through, with the same rules as a template. `docs/how-it-works.md` says how to choose between a template, a prototype and an experiment.
- `src/hiss-or-kiss/`: the game that makes rules. You MUST NOT copy its cards, because some of them are wrong on purpose.
- `src/experiments/`: open questions about the system, without rules.
- `public/`: the logo. `snake.webp` and `snake-small.png` have no background, so they work in light and dark. `snake-icon.png` is a close-up of the head on pink, for the browser tab. `logo-square.jpg` is the blue version, for places that need a large square. You MUST NOT redraw, recolour or crop the logo. If you replace a picture, give the file a new name, because browsers keep the old one for a while.

## Making a page

- A template MUST only set the layout, the background of the page and the look of loose text. If you need more than that, a component is missing something, so say so.
- Rows with a line between them MUST be an `ana-list`. A loose line MUST be `<hr class="ana-divider">`. You MUST NOT draw your own lines with a border.
- While a page sends something that counts, like an order or a payment, nothing else on it MUST work. Use `send` in `src/templates/commonroom.js`. If someone stops it, the page MUST say that it was not sent.
- To go to another page, you MUST use `<a class="ana-link" href="…">`. To start an action, you MUST use `ana-button`. The rules are in `src/components/link/link.md`.
- Something that someone has to know before they decide, like what it costs or the last day, MUST be on the page before the button that sends it.
- Loose text MUST use a text class, like `class="ana-text-3xl-semibold"` for the title of a page. Long text to read, like an article, MUST be in the class `ana-prose`. The rules are in `src/components/prose/prose.md`.
- A page with cards MUST have `--ana-color-surface-subtle` as background. One card next to the content, like what you pay, does not count. A page without cards has `--ana-color-surface-default`.
- All cards on a page MUST have the same space between them, next to each other and below each other: `--ana-space-6`, or `--ana-space-4` on a phone. If two things need less space because they belong together, they belong in one card.
- One task, like a form or one step, MUST be in one column, not wider than `--ana-size-page-text`, and that column MUST be in the middle of the page. The class `task` does both. Everything in it starts on the same line: the stepper, the title, the fields and the button. A second column is only for something to look at while someone does the task, like what they pay. Then the two columns together fill the page.
- What someone already chose in a step before SHOULD be one line of text below the title. Only if it is more than one line, it gets a card in the second column. On a phone, that card becomes one line that opens, like in the checkout.
- If someone saves something and goes to another page, the title of that page SHOULD say what happened. If it does not, an `ana-toast` MUST say it.
- A page MUST be in an element with the class `commonroom`, also if it is another site, because `goTo` and the frame of the page need it. Its own class comes after it, like `class="commonroom parcels"`.
- A page that is not in English MUST have its language in `lang`, on `<html>` or on its own element. The words in the components follow it.
- A page is what has its own `h1`.
- A page MUST have one story. You MUST NOT make extra stories for a screen size, a theme, a mode or a language of the components, because the toolbar in Storybook switches those.
- A field that someone must fill in MUST have `required`, and a field that they can skip MUST have `optional`. Do not check it with your own script, because the component already stops the form and shows the error. The same counts for an email address (`type="email"`) and the length of a password (`min-length`). A check that only the page can do, like "this person is already in the team", goes in `error`.
- An error MUST be below the field that is wrong. A banner at the top MAY come with it, but it MUST NOT be the only message.
- If someone chooses more than one thing from a list, everything MUST stay in its place. The control in the row shows that it is chosen, with a check. You MUST NOT move it to the top or to another list.
- If a control disappears while someone uses it, the focus MUST go to a logical place, like the title of what comes instead. A screen reader MUST hear what changed.
- A page MUST NOT say two things that cannot both be true. If someone makes a choice, take away what does not count anymore.
- Look at a new page in every theme, on a phone and on a large screen.
- A message about something that worked, like "You are logged in", SHOULD go away when someone changes the form again.

## Making or changing a component

- It MUST use the native element inside, like `button` or `input`.
- The keys MUST follow the [keyboard guidelines on MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Keyboard) and the matching [ARIA pattern](https://www.w3.org/WAI/ARIA/apg/patterns/). You MUST NOT use a `tabindex` above 0.
- A control for a form MUST extend `FormControl` from `src/components/form-control.js`, use `this.isDisabled` in `render`, and `:host(:disabled)` in the styles. Then `<fieldset disabled>` works too.
- A state MUST NOT only be a background, because high contrast mode takes that away. Give it a system colour, like `Highlight`, in `@media (forced-colors: active)`, and add it to `tests/high-contrast.mjs`.
- Something that moves or lies to the left or the right MUST also work with `dir="rtl"`.
- Write the keys in the comment of the component, like `@keyboard Enter - Starts the action.` This becomes the Keyboard table in Storybook. If it is not a control, write `@keyboard none` with the reason.
- The first story MUST have a control that works for every property. Put each one in `args` and use it in `render`. A property with a few options gets `inline-radio`. `npm run test:controls` checks this.
- A surface or a fill MUST use the styles in `gloss-styles.js`, like `solidGlass` for a card, `glass` only for navigation that stays in place and `shine` for a fill with a colour. In a theme without gloss they do nothing. Something that floats over text MUST use `solidGlass`. `npm run test:contrast` checks if the text is still easy to read.
- Add a test for those keys in `tests/keyboard.mjs`. Run `npm run build-storybook` and then `npm run test:keyboard`.
- If another component looks like it, both MUST say when to use the other one, like `@instead ana-menu - Every option starts an action.`
- A new component MUST be on the page All components, in `src/overview.stories.js`.
- You SHOULD only make a component for something that is on three pages or more. On one or two, leave it on the page.
- A rule for only one component goes in its comment, like `@rule It MUST NOT open by itself when a page loads.` This becomes the Rules list in Storybook. You MUST NOT put it in this file.
- Every public property, slot and event MUST have a short comment.
- A word that a component says by itself, like "Close", MUST be in `src/components/words.js`, in every language there. Read it with `this.language.words`.
- Every option of a property MUST have a story.
- Use `variant` for emphasis and `tone` for meaning. The other names are in `docs/component-api.md`.
- Centre short text on its capitals with `text-box: trim-both cap alphabetic`.
- A new icon MUST come from [Lucide](https://lucide.dev). It goes in `src/components/icon/icons.js`.
- A new component MUST be in the number in `README.md`, and in the table or in the list "Only in code for now" in `docs/figma.md`. `npm run check` looks at both.
- A part that can be more than one line high MUST use `--ana-radius-tall`, not `--ana-radius-md`, because `md` can be a full round end.
- If you had to choose and no rule helped you, you SHOULD add a card about it to Hiss or Kiss. This is also for a page. A new component SHOULD bring two. Read `docs/hiss-or-kiss.md` first.
- A new component gets the tag `draft`. Only the owner changes it to `stable`.

## Changing a token

- A token file ends in `.tokens.json`. A colour is an object with `colorSpace`, `components` and `hex`. A size or a time is an object with `value` and `unit`.
- The layers are primitive (`palette`, `space` and the font sizes), theme, semantic (`color` and the rest of `structure`). There are no component tokens, and you MUST ask before you add one. A token MUST point to a layer below, never to its own layer. Greys and the main colour go through the theme. Red, green, yellow and the blue of a message point to the palette, because their meaning is the same in every theme.
- All themes MUST have the same tokens. If you add one, add it to each theme.
- A new colour token MUST be in both the light and the dark file.

## Finishing a change

- A new template also needs: its folder in `docs/how-it-works.md` and in `folders` in `.storybook/main.js` if that is new, a line in `docs/figma.md` as only in code, and its most complete page in `tests/contrast.mjs`. If you had to choose something that others will copy, write a decision in `docs/decisions.md`.
- Add a line to `CHANGELOG.md`, with the date and the time in Amsterdam, like `*22 December 2026, 14:05*`. Raise the version with `npm version minor --no-git-tag-version`, so it changes in both package files. Use the same version in the changelog.
- A mode is light or dark. A theme is a different look, like other colours and corners. Do not mix up the words.
- You MUST NOT add a contribution model, a review step or another process. This is a sandbox for one person.

## How it should feel

Based on [Craft](https://craft.gustavofior.com/) by Gustavo Fior and [7 practical animation tips](https://emilkowal.ski/ui/7-practical-animation-tips) by Emil Kowalski.

- Hover is instant on something with a fill, like a button. Never put a transition on that colour. Only a line or a small icon fades: the line of a link, the edge of a card you can press and the icon in the search, with `--ana-motion-duration-move` (decision 44).
- A small control shrinks a little while pressed. Use `--ana-motion-scale-press`. Do not use it on a card, because a large surface moves too much.
- Something that appears starts at `--ana-motion-scale-enter` and fades in. Never start at `scale(0)`.
- Something that opens grows from the control that opened it. Set `transform-origin`, because the default is the centre.
- Use `--ana-motion-easing-out`, not the easings that CSS has. Never use an ease-in. Only a spinner and the light of a skeleton are `linear`, and only the number of `ana-nav-icon` uses `--ana-motion-easing-spring`.
- Leaving is faster than appearing: `--ana-motion-duration-exit` and `--ana-motion-duration-enter`. Nothing takes longer than 300ms.
- The line below a tab slides from the old option to the new one. Use `slideFrom` in `motion.js`.
- Only the first tooltip waits. If one is open, the next one opens at once and without movement.
- An icon that shows a state changes with the state, like `show` and `hide`. Only change `icon`. `ana-icon` does the movement for the pairs in `icons.js`, with `--ana-motion-duration-move` and `--ana-motion-easing-out`. Never add your own animation to an icon.
- Only add a pair if the two icons look alike. Try it first in the story Experiments/Morphing icons.
- When one part replaces another in the same place, add `--ana-motion-blur-swap`. Try the easing and the duration first.
- Every action gives an answer. If it takes time, use `loading` on the button.
- Use a CSS `transition` for anything a person can turn on and off, so they can change their mind halfway. Use `@keyframes` only for something that cannot be interrupted, like a spinner or a skeleton.
- Never block clicks while something moves.
- Name the property that moves. Never use `transition: all`.
- Movement MUST be inside `@media (prefers-reduced-motion: no-preference)`. A spinner is the exception, because it says that something is happening.
- For a rounded box inside another, the inner radius is the outer radius minus the space between them, and never below 0.
- Use `font-variant-numeric: tabular-nums` for numbers that change or line up in a column.
