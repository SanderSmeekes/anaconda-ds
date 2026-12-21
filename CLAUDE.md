# Anaconda

A small web components library for practice. Code comes first, Figma follows. Built with Lit in plain JavaScript, so there is no TypeScript step.

## Where things live

- `tokens/`: the source of all design decisions, in the [Design Tokens format 2025.10](https://www.designtokens.org/tr/2025.10/format/). Primitives hold the palette, theme holds the choices that make a look, structure holds space, size, radius, type and motion, and color holds colours by purpose.
- `docs/how-it-works.md`: where something belongs, and what the statuses mean.
- `docs/tokens.md`: all tokens with their value and use. Edit the text by hand, but never the tables. They come from the token files.
- `docs/component-api.md`: the choices about properties, slots and events. Read it before you add a component or a property. `npm run check` compares its table of shared names with the code.
- `docs/decisions.md`: why things are the way they are. Read it before you suggest a change to the setup.
- `src/recipes/`: one component, filled in for a need that comes back often. Storybook is the source. The Figma page `Recipes` has the same cards as filled instances to copy. Never make a recipe a component or a variant in Figma. If you add, rename or change a recipe, change it in both places and keep the Figma link in the description of the story correct.
- `src/templates/`: whole pages built from the components. They only set the layout, the background of the page and the look of loose text. Use a text class for loose text, like `class="ana-text-3xl-semibold"` for the title of a page. If you need more than that, a component is missing something, so say so.
- `src/experiments/`: tests without rules. Never import from here in a component, and never copy a value from here.
- `public/`: the logo. `snake.webp` and `snake-small.png` have no background, so they work in light and dark. `logo-square.jpg` and `favicon.png` are the blue version, for places that need a square, like the browser tab. Never redraw, recolour or crop the logo. If you replace a picture, give the file a new name, because browsers keep the old one for a while.
- `src/tokens/`: CSS made from `tokens/`. Never edit it by hand.
- `src/components/<name>/`: one component and its stories.
- `custom-elements.json`: made from the code comments. Read this first to learn the API of every component.

## Rules

- Use `--ana-color-*` for colour in a component. Never use `--ana-palette-*`, `--ana-theme-*` or a raw colour.
- If no token fits, stop and ask. Do not add a token to solve one case.
- A token file ends in `.tokens.json`. A colour is an object with `colorSpace`, `components` and `hex`. A size or a time is an object with `value` and `unit`.
- The layers are primitives, theme, color and structure, component. A token points to a layer below, never to its own layer. Greys and the main colour go through the theme. Red, green, yellow and the blue of a message point to the palette, because their meaning is the same in every theme.
- All themes have the same tokens. If you add one, add it to each theme.
- Text has a contrast of at least 7:1 in every theme and mode. Disabled text and the edges of controls have at least 3:1. If a colour does not reach this, change the colour, not the rule.
- Centre short text on its capitals with `text-box: trim-both cap alphabetic`. In Figma, set the vertical trim of the text to cap height.
- A switch works right away. Never put it in a form with a save button, and never add one save button for a whole page that also has switches. Use `help` for an explanation, not loose text next to it. In a list of settings, use `placement="end"`.
- An icon next to text is decoration. An icon alone needs a name: use `icon-only` on `ana-button` and still write the text, or `label` on `ana-icon`. Put an `icon-only` button in an `ana-tooltip`.
- Only use an icon if it helps people find something faster. Never put one on every button or in front of every title. A new icon comes from [Lucide](https://lucide.dev) and goes in `src/components/icon/icons.js`.
- To choose between a modal, a drawer and a page, use the table in `docs/how-it-works.md`. Never open a modal from a modal, and never open one by itself when a page loads.
- To choose between help text, a tooltip and a toggletip, use the table in `docs/how-it-works.md`. Never put something people need in one of the two.
- To choose between a switch, a checkbox and a radio, use the table in `docs/how-it-works.md`.
- A `critical` button is only for deleting something or for an action you cannot undo. Say exactly what happens, like "Delete account", and never use it next to a primary button.
- A page with cards has `--ana-color-surface-subtle` as background. A page without cards has `--ana-color-surface-default`.
- A message about something that worked, like "You are logged in", goes away when someone changes the form again.
- A new colour token goes in both the light and the dark file.
- A property is for meaning or content. Never add one for movement or another detail of the style, like `morph` or `animated`. That goes in a token or in the component.
- Reuse the property names that exist: `variant` for emphasis, `tone` for meaning, `size`, `disabled`, `label`.
- Every public property, slot and event needs a short comment. Storybook and AI tools read it.
- Use the native element inside the component (`button`, `input`). Every control needs a visible focus ring and a name.
- Every component works with only a keyboard. Follow the [keyboard guidelines on MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Keyboard) and the keys of the matching [ARIA pattern](https://www.w3.org/WAI/ARIA/apg/patterns/). Never use a `tabindex` above 0.
- Write the keys in the comment of the component, like `@keyboard Enter - Starts the action.` This becomes the Keyboard table in Storybook. If it is not a control, write `@keyboard none` with the reason.
- Add a test for those keys in `tests/keyboard.mjs`. Run `npm run build-storybook` and then `npm run test:keyboard`.
- Every option of a property needs a story.
- A page has one story. Never make extra stories for a screen size, a theme or a mode, because the toolbar in Storybook switches those.
- A new component gets the tag `draft`. Only the owner changes it to `stable`.
- Run `npm run check` after each change, and add a line to `CHANGELOG.md`. Raise the version with `npm version minor --no-git-tag-version`, so it changes in both package files. Use the same version in the changelog.
- Do not add a contribution model, a review step or another process. This is a sandbox for one person.
- A mode is light or dark. A theme is a different look, like other colours and corners. Do not mix up the words.

## How it should feel

Based on [Craft](https://craft.gustavofior.com/) by Gustavo Fior and [7 practical animation tips](https://emilkowal.ski/ui/7-practical-animation-tips) by Emil Kowalski.

- Hover is instant. Never put a transition on a hover colour.
- A small control shrinks a little while pressed. Use `--ana-motion-scale-press`. Do not use it on a card, because a large surface moves too much.
- Something that appears starts at `--ana-motion-scale-enter` and fades in. Never start at `scale(0)`.
- Something that opens grows from the control that opened it. Set `transform-origin`, because the default is the centre.
- Use `--ana-motion-easing-out`, not the easings that CSS has. Never use an ease-in. Only a spinner is `linear`.
- Leaving is faster than appearing: `--ana-motion-duration-exit` and `--ana-motion-duration-enter`. Nothing takes longer than 300ms.
- Only the first tooltip waits. If one is open, the next one opens at once and without movement.
- An icon that shows a state changes with the state, like `show` and `hide`. Only change the `name` or the `icon`. `ana-icon` does the movement for the pairs in `icons.js`, with `--ana-motion-duration-move` and `--ana-motion-easing-out`. Never add your own animation to an icon.
- Only add a pair if the two icons look alike. Try it first in the story Experiments/Morphing icons.
- When one part replaces another in the same place, add `--ana-motion-blur-swap`. Try the easing and the duration first.
- Every action gives an answer. If it takes time, use `loading` on the button.
- Use a CSS `transition` for anything a person can turn on and off, so they can change their mind halfway. Use `@keyframes` only for something that cannot be interrupted, like a spinner.
- Never block clicks while something moves.
- Name the property that moves. Never use `transition: all`.
- Put movement inside `@media (prefers-reduced-motion: no-preference)`. A spinner is the exception, because it says that something is happening.
- For a rounded box inside another, the inner radius is the outer radius minus the space between them, and never below 0.
- Use `font-variant-numeric: tabular-nums` for numbers that change or line up in a column.

## Building this in Figma

Work in this order: variables, then components, then the Overview page, then the templates. Finish and check one component before you start the next.

### Variables

| File | Collection | Modes |
| --- | --- | --- |
| `tokens/primitives.tokens.json` | Primitives | Value |
| `tokens/theme.*.tokens.json` | Theme | Anaconda, Fern, Bubble |
| `tokens/structure.tokens.json` | Structure | Value |
| `tokens/color.light.tokens.json`, `tokens/color.dark.tokens.json` | Color | Light, Dark |

- Keep the names, with a slash for each level: `color.action.primary.default` becomes `color/action/primary/default`.
- Keep the links between the layers. A Color variable points to a Theme or Primitives variable, a Theme colour points to a Primitives variable, and some Structure variables point to a Theme variable. Never copy a value that is a link in the token file.
- Copy `$description` to the variable description.
- In a component description, use curly quotes. Figma changes straight quotes to `&quot;`.
- Set the code syntax for Web to the CSS name, like `var(--ana-color-action-primary-default)`.
- Hide the Primitives and Theme collections from publishing. People still switch the theme with the modes of the Theme collection, so check that this works before you go on.
- Motion tokens go in Figma too. A duration or a delay is a variable of the type timing, in seconds, so `120ms` becomes `0.12`. An easing is a variable of the type easing. A scale or a blur is a number.
- Every size has two text styles, like `text/md/regular` and `text/md/semibold`. The font, weight, size and line height of a style are all variables. If you add a size, add both styles.
- Text in a component uses a text style. The label of `ana-button` and the initials of `ana-avatar` do not: they need the vertical trim to be in the middle, and a text style would switch that off. Connect those to the four font variables.
- The fonts are Geist, Source Serif 4 and Nunito. Figma does not know the names that end in "Variable".

### Components

Use the code names for components and properties, so both sides can be compared.

| Component | Variant properties | Boolean | Text | Slots |
| --- | --- | --- | --- | --- |
| `ana-app-header` | `breakpoint` | `show context`, `show action`, `show account` | `brand`, `context`, `account` | |
| `ana-button` | `variant`, `size`, `state` | `show icon` | `label` | |
| `ana-button icon-only` | `variant`, `size`, `state` | | | |
| `ana-checkbox` | `checked`, `state` | `show help` | `label`, `help`, `error` | |
| `ana-radio` | `checked`, `state` | `show help` | `label`, `help` | |
| `ana-radio-group` | | `show help`, `show error` | `label`, `help`, `error` | `options` |
| `ana-button-group` | `orientation` | | | |
| `ana-avatar` | `size`, `type` | | `initials` | |
| `ana-badge` | `tone` | | `label` | |
| `ana-text-field` | `state` | `show help`, `show password button` | `label`, `help`, `error`, `value` | |
| `ana-switch` | `checked`, `state`, `placement` | `show help` | `label`, `help` | |
| `ana-card` | | `show actions` | `heading` | `content`, `actions` |
| `ana-tooltip` | `placement` | | `text` | |

Next to every component is a native Figma spec, called `ana-button spec` for the button, with its properties, events and keys, and where each one exists: in Figma, in code or in both. The text comes from the comments in the component file. If you add or change a property, change the spec too. Edit it with `figma.spec`, and never draw it with frames and text layers.

`ana-toggletip`, `ana-modal` and `ana-drawer` are only in code for now.

These differences between Figma and code are on purpose. Do not report them as mistakes:

- `breakpoint` and the three `show` properties of `ana-app-header` exist only in Figma. In code, the header changes with its own width, and a part disappears when it is empty. The button is a slot in code.
- `state` exists only in Figma. It covers hover, focus, disabled and loading. In code, hover and focus come from the browser, and `disabled` and `loading` are properties.
- Each icon is a component in Figma, like `ana-icon/add`. The button has an instance swap `icon`, and the text field `password icon`. An icon is one filled shape there, so it keeps its colour when you swap it and it scales well.
- `ana-button icon-only` is one component with `ana-button` in code. There, the property `icon-only` does this.
- In the theme Bubble, a checkbox is a bit rounder in Figma. In code the corners stop at 5 pixels, so it never looks like a radio.
- `show help` on the text field and the switch exists only in Figma. In code, the help disappears when `help` is empty.
- `ana-text-field` also has the `error` state in Figma. In code, the error state starts when `error` has text.
- `label` on the button and badge is the default slot in code. The default text of the button in Figma is "Button".
- A field has no placeholder, on purpose. It disappears when you type, and people think that the field is already filled in. Use `help`. The type `password` exists only in code. In Figma, type dots in `value`.
- The label of a loading button has no fill in Figma. It only keeps the width of the button.
- The heading of `ana-card` is a text property in Figma, so it is easy to change. In code it is a slot.
- In the Person recipe, the avatar is next to the heading in code. In Figma it is in the content, because the heading is a text property.
- `show actions` on `ana-card` exists only in Figma. In code, the row disappears when it is empty.
- `type` on `ana-avatar` exists only in Figma, with the options `initials`, `photo` and `empty`. In code this depends on `src` and `name`, and the initials come from `name`.
- `label` on `ana-button-group` exists only in code, for screen readers.
- The pressed state is not a variant in Figma. It is movement, not a new look.
- `ana-tooltip` in Figma is only the hint. In code it also holds the control.
- `type`, `name`, `autocomplete` and `description` on the button and the text field exist only in code. They do not change how anything looks.
