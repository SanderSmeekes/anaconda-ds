# Pebble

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
- `type` and `name` exist only in code. They do not change how anything looks.
