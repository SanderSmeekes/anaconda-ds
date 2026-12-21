# Anaconda

A small web components library for practice. Code comes first, Figma follows. Built with Lit in plain JavaScript, so there is no TypeScript step.

## Where things live

- `tokens/`: the source of all design decisions. `core.json` holds raw values, `color.light.json` and `color.dark.json` hold colours by purpose.
- `src/tokens/`: CSS made from `tokens/`. Never edit it by hand.
- `src/components/<name>/`: one component and its stories.
- `custom-elements.json`: made from the code comments. Read this first to learn the API of every component.

## Rules

- Use `--pb-color-*` for colour in a component. Never use `--pb-palette-*` or a raw colour.
- If no token fits, stop and ask. Do not add a token to solve one case.
- A new colour token goes in both the light and the dark file.
- Reuse the property names that exist: `variant` for emphasis, `tone` for meaning, `size`, `disabled`, `label`.
- Every public property, slot and event needs a short comment. Storybook and AI tools read it.
- Use the native element inside the component (`button`, `input`). Every control needs a visible focus ring and a name.
- Every option of a property needs a story.
- Run `npm run check` after each change.

## How it should feel

Based on [Craft](https://craft.gustavofior.com/) by Gustavo Fior.

- Hover is instant. Never put a transition on a hover colour.
- A small control shrinks a little while pressed. Use `--pb-motion-scale-press`. Do not use it on a card, because a large surface moves too much.
- Use a CSS `transition` for anything a person can turn on and off, so they can change their mind halfway. Use `@keyframes` only for something that cannot be interrupted, like a spinner.
- Never block clicks while something moves.
- Name the property that moves. Never use `transition: all`.
- Put movement inside `@media (prefers-reduced-motion: no-preference)`.
- For a rounded box inside another, the inner radius is the outer radius minus the space between them, and never below 0.
- Use `font-variant-numeric: tabular-nums` for numbers that change or line up in a column.

## Building this in Figma

Work in this order: variables, then components, then the Overview page. Finish and check one component before you start the next.

### Variables

| File | Collection | Modes |
| --- | --- | --- |
| `tokens/core.json` | Core | Value |
| `tokens/color.light.json`, `tokens/color.dark.json` | Color | Light, Dark |

- Keep the names, with a slash for each level: `color.action.primary.default` becomes `color/action/primary/default`.
- Color variables point to Core variables. Do not copy the hex value.
- Copy `$description` to the variable description.
- Set the code syntax for Web to the CSS name, like `var(--pb-color-action-primary-default)`.
- Hide the `palette` variables from publishing.
- Skip the `motion` tokens. They only exist in code.
- The font is Figtree. Figma does not know the name "Figtree Variable".

### Components

Use the code names for components and properties, so both sides can be compared.

| Component | Variant properties | Boolean | Text |
| --- | --- | --- | --- |
| `pb-button` | `variant`, `size`, `state` | | `label` |
| `pb-badge` | `tone` | | `label` |
| `pb-text-field` | `state` | `show help` | `label`, `help`, `error`, `value` |
| `pb-switch` | `checked`, `state` | | `label` |
| `pb-card` | | `show actions` | `heading` |

These differences between Figma and code are on purpose. Do not report them as mistakes:

- `state` exists only in Figma. It covers hover, focus and disabled. In code, hover and focus come from the browser and `disabled` is a property.
- `pb-text-field` also has the `error` state in Figma. In code, the error state starts when `error` has text.
- `label` on the button and badge is the default slot in code.
- The content and actions of `pb-card` are slots in code. Use slots in Figma too if the file supports them.
- The pressed state exists only in code. It is movement, not a new look.
- `type` and `name` exist only in code. They do not change how anything looks.
