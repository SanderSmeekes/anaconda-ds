# Tokens

A token is a design choice with a name. Components use the name, so you change a value in one place and it changes everywhere.

## How they fit together

A value passes through a few steps before you see it. This is the fill of the main button:

| Step | In light | In dark |
| --- | --- | --- |
| The component asks for a job | `color.action.primary.default` | `color.action.primary.default` |
| The job points to a primitive | `palette.blue.600` | `palette.blue.400` |
| The primitive holds the value | `#2f55e0` | `#7d9bff` |

There are three groups:

- **Primitives:** the palette. All colours that exist, without a meaning.
- **Color:** the jobs, like text, borders and actions. Each job points to a primitive, once for light and once for dark.
- **Structure:** space, size, radius, font and motion. These hold their value directly, because an extra step would add nothing.

## Modes and themes

**A mode is light or dark.** The look stays the same, but it works in a bright or a dark place. Add `data-mode="dark"` to an element to switch it.

**A theme is a different look.** It can have its own colours, corners, font and movement. Themes are still an experiment. You can see them under Experiments, in "Three themes".

Both work in the same way: **the name stays, the value changes.** A button always asks for `color.action.primary.default` and `radius.md`. It does not know which mode or theme is on, so you never change a component to add one.

| | Changes | Stays the same |
| --- | --- | --- |
| Mode | Which primitive a colour points to | Radius, font, space, motion |
| Theme | Colours, radius, font, motion | Names, component code, what a job means |

If a theme becomes real, it gets its own file with the few choices that make it different, like the main colour, the corners and the font. That file sits between Primitives and Color:

`primitives` → `theme` → `color` → component

Every theme needs a light and a dark mode, so two themes give four combinations to check.

## How to pick one

1. **Look for the job, not the look.** For an error message, pick `color.text.critical`, not "red".
2. **Never use the palette in a component.** It only feeds the colours by purpose.
3. **Nothing fits?** Use the closest one first. Add a new token only if the difference has a meaning.

In CSS, a token looks like this:

```css
padding: var(--ana-space-4);
color: var(--ana-color-text-muted);
```

## How to change one

1. Open the file in the `tokens` folder and change the value.
2. Run `npm run check`. It tests the format and the contrast.
3. Run `npm run storybook` to see the result. The tables on this page update too.

## Color

Each colour has a value for light and for dark. The name stays the same, so a component does not need to know which mode is on.

<!-- table: color -->

| Token | Light | Dark | Use it for |
| --- | --- | --- | --- |
| `--ana-color-surface-default` | neutral 0 `#ffffff` | neutral 950 `#0f121a` | Page background and field background. |
| `--ana-color-surface-subtle` | neutral 50 `#f6f7f9` | neutral 900 `#181c26` | Background for quiet areas. |
| `--ana-color-surface-raised` | neutral 0 `#ffffff` | neutral 900 `#181c26` | Cards that sit on top of the page. |
| `--ana-color-surface-inverse` | neutral 900 `#181c26` | neutral 100 `#eceef2` | Small parts that must stand out from the page, like a tooltip. |
| `--ana-color-text-default` | neutral 900 `#181c26` | neutral 50 `#f6f7f9` | Headings and body text. |
| `--ana-color-text-muted` | neutral 600 `#5a6376` | neutral 300 `#c0c6d2` | Help text and secondary information. |
| `--ana-color-text-critical` | red 600 `#c7332b` | red 300 `#ffa79f` | Error messages. |
| `--ana-color-text-inverse` | neutral 0 `#ffffff` | neutral 900 `#181c26` | Text on an inverse surface. |
| `--ana-color-border-default` | neutral 200 `#dadee6` | neutral 800 `#2b3140` | Decorative borders, like a card edge. |
| `--ana-color-border-strong` | neutral 500 `#7a8396` | neutral 500 `#7a8396` | Borders that show where a control is. |
| `--ana-color-border-focus` | blue 600 `#2f55e0` | blue 400 `#7d9bff` | Focus ring on every interactive element. |
| `--ana-color-border-critical` | red 600 `#c7332b` | red 300 `#ffa79f` | Border of a field with an error. |
| `--ana-color-action-primary-default` | blue 600 `#2f55e0` | blue 400 `#7d9bff` | Fill of the main action and of a switch that is on. |
| `--ana-color-action-primary-hover` | blue 700 `#2443bc` | blue 300 `#9db5ff` |  |
| `--ana-color-action-primary-text` | neutral 0 `#ffffff` | neutral 950 `#0f121a` | Text and marks on a primary fill. |
| `--ana-color-action-secondary-default` | neutral 100 `#eceef2` | neutral 800 `#2b3140` | Fill of a supporting action. |
| `--ana-color-action-secondary-hover` | neutral 200 `#dadee6` | neutral 700 `#3c4456` |  |
| `--ana-color-action-secondary-text` | neutral 900 `#181c26` | neutral 50 `#f6f7f9` |  |
| `--ana-color-action-disabled-default` | neutral 100 `#eceef2` | neutral 800 `#2b3140` | Fill of any disabled control. |
| `--ana-color-action-disabled-text` | neutral 500 `#7a8396` | neutral 500 `#7a8396` |  |
| `--ana-color-feedback-neutral-background` | neutral 100 `#eceef2` | neutral 800 `#2b3140` |  |
| `--ana-color-feedback-neutral-text` | neutral 700 `#3c4456` | neutral 200 `#dadee6` |  |
| `--ana-color-feedback-info-background` | blue 50 `#edf2ff` | blue 900 `#1b2a63` |  |
| `--ana-color-feedback-info-text` | blue 700 `#2443bc` | blue 300 `#9db5ff` |  |
| `--ana-color-feedback-positive-background` | green 50 `#e9f7f0` | green 900 `#113d2c` |  |
| `--ana-color-feedback-positive-text` | green 700 `#17694a` | green 300 `#7fd6ab` |  |
| `--ana-color-feedback-critical-background` | red 50 `#fdefee` | red 900 `#571a17` |  |
| `--ana-color-feedback-critical-text` | red 700 `#a3261f` | red 300 `#ffa79f` |  |

<!-- end -->

## Space

The space inside and between things.

<!-- table: space -->

| Token | Value |
| --- | --- |
| `--ana-space-1` | 4px |
| `--ana-space-2` | 8px |
| `--ana-space-3` | 12px |
| `--ana-space-4` | 16px |
| `--ana-space-6` | 24px |
| `--ana-space-8` | 32px |

<!-- end -->

## Size

Buttons, fields and avatars share these, so they line up next to each other.

<!-- table: size -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-size-control-sm` | 32px | Height of small controls. |
| `--ana-size-control-md` | 44px | Height of default controls. |

<!-- end -->

## Radius

<!-- table: radius -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-radius-sm` | 4px | Badges and other small parts. |
| `--ana-radius-md` | 8px | Buttons and fields. |
| `--ana-radius-lg` | 16px | Cards. |
| `--ana-radius-full` | 999px | Round ends, like the switch track. |

<!-- end -->

## Border width

<!-- table: border-width -->

| Token | Value |
| --- | --- |
| `--ana-border-width-default` | 1px |
| `--ana-border-width-focus` | 2px |

<!-- end -->

## Font

The font is [Geist](https://vercel.com/font). Always use a size together with the line height of the same name.

<!-- table: font -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-font-family-body` | Geist Variable, Geist, system-ui, sans-serif | In Figma, use the font named Geist. |
| `--ana-font-weight-regular` | 400 |  |
| `--ana-font-weight-semibold` | 600 |  |
| `--ana-font-size-sm` | 14px |  |
| `--ana-font-size-md` | 16px |  |
| `--ana-font-size-lg` | 20px |  |
| `--ana-font-line-height-sm` | 20px |  |
| `--ana-font-line-height-md` | 24px |  |
| `--ana-font-line-height-lg` | 28px |  |

<!-- end -->

## Motion

Movement answers what someone does, so it is short. Read the rules in [CLAUDE.md](https://github.com/SanderSmeekes/anaconda-ds/blob/main/CLAUDE.md#how-it-should-feel).

<!-- table: motion -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-motion-duration-press` | 120ms | Answer to a press. Must feel direct. |
| `--ana-motion-duration-enter` | 160ms | Something appears. |
| `--ana-motion-duration-exit` | 120ms | Something leaves. Shorter than enter. |
| `--ana-motion-duration-move` | 200ms | A part that moves from one place to another, or swaps with another part. |
| `--ana-motion-duration-spin` | 600ms | One turn of a spinner. A fast spinner makes waiting feel shorter. |
| `--ana-motion-delay-open` | 500ms | Wait before the first hint opens, so it does not pop up when the pointer passes by. |
| `--ana-motion-delay-close` | 150ms | Time to move the pointer to the hint or to the next control. |
| `--ana-motion-easing-out` | 0.23, 1, 0.32, 1 | Starts fast and slows down. Stronger than the ease-out in CSS. For everything except a spinner. |
| `--ana-motion-scale-press` | 0.97 | Size of a small control while it is pressed. |
| `--ana-motion-scale-enter` | 0.95 | Size at which something starts to appear. Never 0. |
| `--ana-motion-blur-swap` | 2px | Softens the moment when one part replaces another. |

<!-- end -->

## Palette

Only for other tokens. Do not use these in a component.

<!-- table: palette -->

| Token | Value |
| --- | --- |
| `--ana-palette-neutral-0` | `#ffffff` |
| `--ana-palette-neutral-50` | `#f6f7f9` |
| `--ana-palette-neutral-100` | `#eceef2` |
| `--ana-palette-neutral-200` | `#dadee6` |
| `--ana-palette-neutral-300` | `#c0c6d2` |
| `--ana-palette-neutral-500` | `#7a8396` |
| `--ana-palette-neutral-600` | `#5a6376` |
| `--ana-palette-neutral-700` | `#3c4456` |
| `--ana-palette-neutral-800` | `#2b3140` |
| `--ana-palette-neutral-900` | `#181c26` |
| `--ana-palette-neutral-950` | `#0f121a` |
| `--ana-palette-blue-50` | `#edf2ff` |
| `--ana-palette-blue-300` | `#9db5ff` |
| `--ana-palette-blue-400` | `#7d9bff` |
| `--ana-palette-blue-600` | `#2f55e0` |
| `--ana-palette-blue-700` | `#2443bc` |
| `--ana-palette-blue-900` | `#1b2a63` |
| `--ana-palette-red-50` | `#fdefee` |
| `--ana-palette-red-300` | `#ffa79f` |
| `--ana-palette-red-600` | `#c7332b` |
| `--ana-palette-red-700` | `#a3261f` |
| `--ana-palette-red-900` | `#571a17` |
| `--ana-palette-green-50` | `#e9f7f0` |
| `--ana-palette-green-300` | `#7fd6ab` |
| `--ana-palette-green-700` | `#17694a` |
| `--ana-palette-green-900` | `#113d2c` |

<!-- end -->
