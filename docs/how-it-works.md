# How it works

This is a sandbox for one person. It has just enough structure to learn from, and no more.

## Where does it go?

| It is | When | Where | Rules |
| --- | --- | --- | --- |
| A component | One part with one job, useful in many places | `src/components` | All of them |
| A pattern | A few components that solve one task together | A story in `src/patterns` | Only uses components, adds no new styles |
| A template | A whole page, built from components and patterns | A story in `src/templates` | Only uses components, and only sets the layout |
| An experiment | You want to find something out | A story in `src/experiments` | None. It may be ugly and it may break rules |

Start with an experiment if you are not sure. Patterns and templates are pages to look at and copy, so they are never components that you import. If a template needs something that does not exist, add it to a component first.

## From idea to component

1. **Ask what it solves.** Write one sentence. If a component that exists can do it, stop here.
2. **Agree on the API.** List the properties, options and slots before you build. Use names that exist.
3. **Build it in code** with its stories. Give it the tag `draft`.
4. **Run `npm run check`** and try it with a keyboard, in light and in dark.
5. **Build it in Figma** with the same names.
6. **Compare both.** If they match, change the tag to `stable`.
7. **Write it down.** Add a line to `CHANGELOG.md`. If you made a choice that you could forget, add it to `docs/decisions.md`.

## Status

| Tag | What it means |
| --- | --- |
| `draft` | It works in code, but it can still change |
| `stable` | It is in code and in Figma, and they match |
| `experiment` | A test. Do not build on it |

You can filter on these tags in the sidebar of Storybook.

## Tokens

| File | What it holds | Who uses it |
| --- | --- | --- |
| `primitives.tokens.json` | The palette | Only other tokens |
| `structure.tokens.json` | Space, size, radius, type and motion | Components |
| `color.light.tokens.json` and `color.dark.tokens.json` | Colours by purpose | Components |

The files follow the [Design Tokens format, version 2025.10](https://www.designtokens.org/tr/2025.10/format/). `npm run check` tests this.

- A token only exists if something uses it.
- Name a colour after its job, not after how it looks.
- A colour points to a primitive in one step, never to another colour by purpose.

## Versions

The number in `package.json` has three parts, like 0.2.0. Below version 1.0, anything can change.

- **Last number:** you fixed something.
- **Middle number:** you added something, or renamed or removed something.
- **1.0:** all components are `stable`.
