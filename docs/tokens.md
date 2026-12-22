# Tokens

A token is a design choice with a name. Components use the name, so you change a value in one place and it changes everywhere.

## How they fit together

A component asks for a job. The job points to the theme, and the theme points to the palette. This is the fill of the main button in the theme Glossy:

| Step | In light | In dark |
| --- | --- | --- |
| The component asks for a job | `color.action.primary.default` | `color.action.primary.default` |
| The job points to the theme | `theme.main.600` | `theme.main.400` |
| The theme points to the palette | `palette.cobalt.600` | `palette.cobalt.400` |
| The palette holds the value | `#1f3ee2` | `#93a8ff` |

There are four groups:

- **Primitives:** the palette. All colours that exist, without a meaning.
- **Theme:** the choices that make a look: greys, the colour of the main button, the colour of what is chosen, corners, font and press.
- **Color:** the jobs, like text, borders and actions. Once for light and once for dark.
- **Structure:** space, size, radius, font and motion. A few of these follow the theme. The rest is the same everywhere.

Components only use Color and Structure.

## Modes and themes

**A mode is light or dark.** The look stays the same, but it works in a bright or a dark place.

**A theme is a different look.** There are four: Glossy, Basic, Fern and Bubble. Glossy is the default. Change the theme in the toolbar of Storybook to see them.

Both work in the same way: **the name stays, the value changes.** A button does not know which mode or theme is on, so you never change a component to add one.

Set them on the page, or on a part of it. On a part, always set both:

```html
<div data-theme="fern" data-mode="dark">...</div>
```

This is what each theme chooses:

<!-- table: theme -->

| Token | Glossy | Basic | Fern | Bubble |
| --- | --- | --- | --- | --- |
| `theme.neutral.0` | mist 0 `#ffffff` | neutral 0 `#ffffff` | sand 0 `#fffdf7` | mauve 0 `#fffbfd` |
| `theme.neutral.50` | mist 50 `#f0f2f6` | neutral 50 `#f7f7f8` | sand 50 `#f8f5ec` | mauve 50 `#fcf1f6` |
| `theme.neutral.100` | mist 100 `#eceef2` | neutral 100 `#efeff1` | sand 100 `#efebde` | mauve 100 `#f6e5ed` |
| `theme.neutral.200` | mist 200 `#dadee6` | neutral 200 `#e2e2e6` | sand 200 `#dfd9c7` | mauve 200 `#ebd0dd` |
| `theme.neutral.300` | mist 300 `#c0c6d2` | neutral 300 `#c6c6cd` | sand 300 `#c8c0aa` | mauve 300 `#d3b3c3` |
| `theme.neutral.500` | mist 500 `#7a8396` | neutral 500 `#7b7b86` | sand 500 `#857d68` | mauve 500 `#8e7080` |
| `theme.neutral.600` | mist 600 `#3f4655` | neutral 600 `#4d4d57` | sand 600 `#524c3d` | mauve 600 `#5c4552` |
| `theme.neutral.700` | mist 700 `#353c4c` | neutral 700 `#3f3f48` | sand 700 `#464032` | mauve 700 `#4b3542` |
| `theme.neutral.800` | mist 800 `#2b3140` | neutral 800 `#29292f` | sand 800 `#332e23` | mauve 800 `#37262f` |
| `theme.neutral.900` | mist 900 `#181c26` | neutral 900 `#17171b` | sand 900 `#201d15` | mauve 900 `#24181f` |
| `theme.neutral.950` | mist 950 `#0f121a` | neutral 950 `#0d0d10` | sand 950 `#14120c` | mauve 950 `#170e13` |
| `theme.main.300` | cobalt 300 `#b3c2ff` | neutral 200 `#e2e2e6` | forest 300 `#a3d9b8` | pink 300 `#ffb0d3` |
| `theme.main.400` | cobalt 400 `#93a8ff` | neutral 50 `#f7f7f8` | forest 400 `#7cc39a` | pink 400 `#ff8dc0` |
| `theme.main.600` | cobalt 600 `#1f3ee2` | neutral 900 `#17171b` | forest 600 `#1c5f3d` | pink 600 `#9c1e5e` |
| `theme.main.700` | cobalt 700 `#1630b0` | neutral 700 `#3f3f48` | forest 700 `#164a2f` | pink 700 `#7a1749` |
| `theme.accent.300` | cobalt 300 `#b3c2ff` | blue 300 `#9db5ff` | forest 300 `#a3d9b8` | pink 300 `#ffb0d3` |
| `theme.accent.400` | cobalt 400 `#93a8ff` | blue 400 `#8199ff` | forest 400 `#7cc39a` | pink 400 `#ff8dc0` |
| `theme.accent.600` | cobalt 600 `#1f3ee2` | blue 600 `#2b4dff` | forest 600 `#1c5f3d` | pink 600 `#9c1e5e` |
| `theme.accent.700` | cobalt 700 `#1630b0` | blue 700 `#1835a0` | forest 700 `#164a2f` | pink 700 `#7a1749` |
| `theme.radius.sm` | 6px | 4px | 2px | 8px |
| `theme.radius.md` | 12px | 8px | 2px | 999px |
| `theme.radius.lg` | 20px | 16px | 4px | 32px |
| `theme.radius.tall` | 12px | 8px | 2px | 18px |
| `theme.font.body` | Figtree Variable, Figtree, system-ui, sans-serif | Geist Variable, Geist, system-ui, sans-serif | Source Serif 4 Variable, Source Serif 4, Georgia, serif | Nunito Variable, Nunito, system-ui, sans-serif |
| `theme.press.scale` | 1 | 0.97 | 0.98 | 0.95 |
| `theme.gloss.shine.light` | 0.3 | 0 | 0 | 0 |
| `theme.gloss.shine.dark` | 0.4 | 0 | 0 | 0 |
| `theme.gloss.depth.light` | 0.16 | 0 | 0 | 0 |
| `theme.gloss.depth.dark` | 0.12 | 0 | 0 | 0 |
| `theme.gloss.glow.light` | 0.42 | 0 | 0 | 0 |
| `theme.gloss.glow.dark` | 0.42 | 0 | 0 | 0 |
| `theme.gloss.rim.light` | 0.75 | 0 | 0 | 0 |
| `theme.gloss.rim.dark` | 0.14 | 0 | 0 | 0 |
| `theme.gloss.clear.light` | 0.32 | 0 | 0 | 0 |
| `theme.gloss.clear.dark` | 0.24 | 0 | 0 | 0 |
| `theme.gloss.backdrop.light` | 0.2 | 0 | 0 | 0 |
| `theme.gloss.backdrop.dark` | 0.26 | 0 | 0 | 0 |

<!-- end -->

Text always has a contrast of at least 7:1, in every theme and mode. That is stricter than the usual 4.5:1. Only disabled text has less.

Red, green, yellow and the blue of a message are not part of a theme. An error has to look like an error everywhere.

### Add a theme

1. Copy `tokens/theme.fern.tokens.json` and change the values. Add colours to the primitives if you need new ones.
2. Add the theme to `scripts/build-tokens.mjs`, `scripts/build-token-docs.mjs`, `src/styles.css`, `.storybook/preview.js` and `tests/contrast.mjs`.
3. Run `npm run check`. It tests the contrast of the new theme in light and dark. If the theme has gloss, `npm run test:contrast` measures it with the light on top.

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

Each colour has a value for light and for dark. The name stays the same, so a component does not need to know which mode is on. The values here are from the theme Glossy.

<!-- table: color -->

| Token | Light | Dark | Use it for |
| --- | --- | --- | --- |
| `--ana-color-surface-default` | neutral 0 `#ffffff` | neutral 950 `#0f121a` | Background of a page without cards, and of a field. |
| `--ana-color-surface-subtle` | neutral 50 `#f0f2f6` | neutral 950 `#0f121a` | Background of a page with cards on it. |
| `--ana-color-surface-backdrop` | neutral 950 `#0f121a` | neutral 950 `#0f121a` | The layer over the page behind a modal or a drawer. Always use it with `opacity.backdrop`. |
| `--ana-color-surface-raised` | neutral 0 `#ffffff` | neutral 900 `#181c26` | Cards that sit on top of the page. |
| `--ana-color-surface-inverse` | neutral 900 `#181c26` | neutral 100 `#eceef2` | Small parts that must stand out from the page, like a tooltip. |
| `--ana-color-text-default` | neutral 900 `#181c26` | neutral 50 `#f0f2f6` | Headings and body text. |
| `--ana-color-text-muted` | neutral 600 `#3f4655` | neutral 300 `#c0c6d2` | Help text and secondary information. |
| `--ana-color-text-critical` | red 600 `#992721` | red 300 `#ffa79f` | Error messages. |
| `--ana-color-text-inverse` | neutral 0 `#ffffff` | neutral 900 `#181c26` | Text on an inverse surface. |
| `--ana-color-border-default` | neutral 200 `#dadee6` | neutral 800 `#2b3140` | Decorative borders, like a card edge. |
| `--ana-color-border-strong` | neutral 500 `#7a8396` | neutral 500 `#7a8396` | Borders that show where a control is. |
| `--ana-color-border-focus` | accent 600 `#1f3ee2` | accent 400 `#93a8ff` | Focus ring on every interactive element. |
| `--ana-color-border-critical` | red 600 `#992721` | red 300 `#ffa79f` | Border of a field with an error. |
| `--ana-color-action-primary-default` | main 600 `#1f3ee2` | main 400 `#93a8ff` | Fill of the main action. |
| `--ana-color-action-primary-hover` | main 700 `#1630b0` | main 300 `#b3c2ff` |  |
| `--ana-color-action-primary-text` | neutral 0 `#ffffff` | neutral 950 `#0f121a` | Text and marks on a primary fill. |
| `--ana-color-action-secondary-default` | neutral 100 `#eceef2` | neutral 800 `#2b3140` | Fill of a supporting action. |
| `--ana-color-action-secondary-hover` | neutral 200 `#dadee6` | neutral 700 `#353c4c` |  |
| `--ana-color-action-secondary-text` | neutral 900 `#181c26` | neutral 50 `#f0f2f6` |  |
| `--ana-color-action-critical-default` | red 600 `#992721` | red 300 `#ffa79f` | Fill of an action that deletes something or cannot be undone. |
| `--ana-color-action-critical-hover` | red 700 `#87221d` | red 200 `#ffc6c0` |  |
| `--ana-color-action-critical-text` | neutral 0 `#ffffff` | neutral 950 `#0f121a` |  |
| `--ana-color-action-disabled-default` | neutral 100 `#eceef2` | neutral 800 `#2b3140` | Fill of any disabled control. |
| `--ana-color-action-disabled-text` | neutral 500 `#7a8396` | neutral 500 `#7a8396` |  |
| `--ana-color-selected-default` | accent 600 `#1f3ee2` | accent 400 `#93a8ff` | What is chosen, on or done, like a switch, a tab or a step. |
| `--ana-color-selected-mark` | neutral 0 `#ffffff` | neutral 950 `#0f121a` | A mark on that fill, like a check. Not for text. |
| `--ana-color-feedback-neutral-background` | neutral 100 `#eceef2` | neutral 800 `#2b3140` |  |
| `--ana-color-feedback-neutral-text` | neutral 700 `#353c4c` | neutral 200 `#dadee6` |  |
| `--ana-color-feedback-info-background` | blue 50 `#edf2ff` | blue 900 `#172454` |  |
| `--ana-color-feedback-info-text` | blue 700 `#1835a0` | blue 300 `#9db5ff` |  |
| `--ana-color-feedback-positive-background` | green 50 `#e9f7f0` | green 900 `#113d2c` |  |
| `--ana-color-feedback-positive-text` | green 700 `#145a3f` | green 300 `#7fd6ab` |  |
| `--ana-color-feedback-warning-background` | yellow 50 `#fff5d6` | yellow 900 `#422f05` |  |
| `--ana-color-feedback-warning-text` | yellow 700 `#664700` | yellow 300 `#f0cd6a` |  |
| `--ana-color-feedback-critical-background` | red 50 `#fdefee` | red 900 `#571a17` |  |
| `--ana-color-feedback-critical-text` | red 700 `#87221d` | red 300 `#ffa79f` |  |
| `--ana-color-gloss-shine` | gloss shine.light `0.3` | gloss shine.dark `0.4` | Light on something with a colour, like the main button. Zero is flat. |
| `--ana-color-gloss-depth` | gloss depth.light `0.16` | gloss depth.dark `0.12` | How much darker the bottom of it is. |
| `--ana-color-gloss-glow` | gloss glow.light `0.42` | gloss glow.dark `0.42` | The shadow below it, in its own colour. |
| `--ana-color-gloss-rim` | gloss rim.light `0.75` | gloss rim.dark `0.14` | Light along the edge of glass, like a card. |
| `--ana-color-gloss-clear` | gloss clear.light `0.32` | gloss clear.dark `0.24` | How much you see through glass. Zero is solid. |
| `--ana-color-gloss-backdrop` | gloss backdrop.light `0.2` | gloss backdrop.dark `0.26` | How much colour the page behind the glass has. |

<!-- end -->

## Space

The space inside and between things.

<!-- table: space -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-space-1` | 4px |  |
| `--ana-space-2` | 8px |  |
| `--ana-space-3` | 12px |  |
| `--ana-space-4` | 16px |  |
| `--ana-space-6` | 24px |  |
| `--ana-space-8` | 32px |  |
| `--ana-space-12` | 48px | Between parts of a page, not inside a component. |
| `--ana-space-16` | 64px | Between large parts of a page, not inside a component. |

<!-- end -->

## Size

Buttons, fields and avatars share these, so they line up next to each other.

<!-- table: size -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-size-control-sm` | 28px | Height of small controls. |
| `--ana-size-control-md` | 36px | Height of default controls. |
| `--ana-size-avatar-lg` | 64px | A large avatar, like at the top of a profile page. It is not the height of a control. |
| `--ana-size-icon-sm` | 16px | Icon next to text of 14 or smaller, and in every button. |
| `--ana-size-icon-md` | 20px | Icon next to text of 16, or alone. |

<!-- end -->

## Radius

These follow the theme, except `full`. The values here are from Glossy.

<!-- table: radius -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-radius-sm` | 6px | Badges and other small parts. |
| `--ana-radius-md` | 12px | Buttons and fields. |
| `--ana-radius-lg` | 20px | Cards. |
| `--ana-radius-tall` | 12px | Fields and messages that can be more than one line high. Never rounder than half a button, so the text fits. |
| `--ana-radius-full` | 999px | Round ends, like the switch track. |

<!-- end -->

## Shadow

A shadow says that something lies on the page. A card has a soft one, together with its border.

<!-- table: shadow -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-shadow-floating` | 0px 2px 6px 0px #0d0d10 at 8% and 0px 20px 48px -16px #0d0d10 at 24% | Under something that floats over the page, like the results of a search. In dark mode, the line around it does the work. |
| `--ana-shadow-raised` | 0px 1px 2px 0px #0d0d10 at 5% and 0px 8px 24px -12px #0d0d10 at 12% | Under a card, so it lies on the page. In dark mode you do not see it, and the lighter surface does the work. |

<!-- end -->

## Opacity

Only for the dark layer over the page. Never use it to make text lighter, because then the contrast is not checked.

<!-- table: opacity -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-opacity-backdrop` | 0.6 | How much of the page behind a modal or a drawer gets dark. |

<!-- end -->

## Border width

<!-- table: border-width -->

| Token | Value |
| --- | --- |
| `--ana-border-width-default` | 1px |
| `--ana-border-width-focus` | 2px |

<!-- end -->

## Font

The font comes from the theme. Glossy uses [Figtree](https://fonts.google.com/specimen/Figtree), Basic uses [Geist](https://vercel.com/font), Fern uses [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) and Bubble uses [Nunito](https://fonts.google.com/specimen/Nunito). Always use a size together with the line height of the same name. You see all sizes on the page Type scale. For text outside a component, use a class that sets everything at once, like `ana-text-3xl-semibold`. It has the same name as the text style in Figma, `text/3xl/semibold`.

<!-- table: font -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-font-family-body` | Figtree Variable, Figtree, system-ui, sans-serif | The font of everything. |
| `--ana-font-weight-regular` | 400 |  |
| `--ana-font-weight-semibold` | 600 |  |
| `--ana-font-size-xs` | 12px | A small note, like a date. Never for something people must read. |
| `--ana-font-size-sm` | 14px | Labels, help text and badges. |
| `--ana-font-size-md` | 16px | Text that people read, and the text in buttons and fields. |
| `--ana-font-size-lg` | 18px | An introduction, or a small heading. |
| `--ana-font-size-xl` | 20px | The heading of a card. |
| `--ana-font-size-2xl` | 22px | The title of a page. |
| `--ana-font-size-3xl` | 36px | The title of a page. |
| `--ana-font-line-height-xs` | 16px |  |
| `--ana-font-line-height-sm` | 20px |  |
| `--ana-font-line-height-md` | 24px |  |
| `--ana-font-line-height-lg` | 26px |  |
| `--ana-font-line-height-xl` | 28px |  |
| `--ana-font-line-height-2xl` | 30px |  |
| `--ana-font-line-height-3xl` | 40px |  |
| `--ana-font-letter-spacing-xs` | 0.1px |  |
| `--ana-font-letter-spacing-sm` | 0px |  |
| `--ana-font-letter-spacing-md` | 0px |  |
| `--ana-font-letter-spacing-lg` | -0.2px |  |
| `--ana-font-letter-spacing-xl` | -0.3px |  |
| `--ana-font-letter-spacing-2xl` | -0.5px |  |
| `--ana-font-letter-spacing-3xl` | -1.1px |  |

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
| `--ana-motion-duration-spring` | 300ms | A movement with a bounce needs a bit more time. Only together with the easing `spring`, or next to it. |
| `--ana-motion-duration-spin` | 600ms | One turn of a spinner. A fast spinner makes waiting feel shorter. |
| `--ana-motion-delay-open` | 500ms | Wait before the first hint opens, so it does not pop up when the pointer passes by. |
| `--ana-motion-delay-close` | 150ms | Time to move the pointer to the hint or to the next control. |
| `--ana-motion-easing-out` | 0.23, 1, 0.32, 1 | Starts fast and slows down. Stronger than the ease-out in CSS. For everything except a spinner. |
| `--ana-motion-easing-spring` | 0.34, 1.45, 0.64, 1 | Goes a little too far and comes back. Only for one thing that someone opens for fun or often, like the search. |
| `--ana-motion-scale-press` | 1 | Size of a small control while it is pressed. |
| `--ana-motion-scale-enter` | 0.95 | Size at which something starts to appear. Never 0. |
| `--ana-motion-blur-swap` | 2px | Softens the moment when one part replaces another. |

<!-- end -->

## Palette

Only for other tokens. Do not use these in a component.

<!-- table: palette -->

| Token | Value |
| --- | --- |
| `--ana-palette-neutral-0` | `#ffffff` |
| `--ana-palette-neutral-50` | `#f7f7f8` |
| `--ana-palette-neutral-100` | `#efeff1` |
| `--ana-palette-neutral-200` | `#e2e2e6` |
| `--ana-palette-neutral-300` | `#c6c6cd` |
| `--ana-palette-neutral-500` | `#7b7b86` |
| `--ana-palette-neutral-600` | `#4d4d57` |
| `--ana-palette-neutral-700` | `#3f3f48` |
| `--ana-palette-neutral-800` | `#29292f` |
| `--ana-palette-neutral-900` | `#17171b` |
| `--ana-palette-neutral-950` | `#0d0d10` |
| `--ana-palette-blue-50` | `#edf2ff` |
| `--ana-palette-blue-300` | `#9db5ff` |
| `--ana-palette-blue-400` | `#8199ff` |
| `--ana-palette-blue-600` | `#2b4dff` |
| `--ana-palette-blue-700` | `#1835a0` |
| `--ana-palette-blue-900` | `#172454` |
| `--ana-palette-red-50` | `#fdefee` |
| `--ana-palette-red-200` | `#ffc6c0` |
| `--ana-palette-red-300` | `#ffa79f` |
| `--ana-palette-red-600` | `#992721` |
| `--ana-palette-red-700` | `#87221d` |
| `--ana-palette-red-900` | `#571a17` |
| `--ana-palette-yellow-50` | `#fff5d6` |
| `--ana-palette-yellow-300` | `#f0cd6a` |
| `--ana-palette-yellow-700` | `#664700` |
| `--ana-palette-yellow-900` | `#422f05` |
| `--ana-palette-green-50` | `#e9f7f0` |
| `--ana-palette-green-300` | `#7fd6ab` |
| `--ana-palette-green-700` | `#145a3f` |
| `--ana-palette-green-900` | `#113d2c` |
| `--ana-palette-sand-0` | `#fffdf7` |
| `--ana-palette-sand-50` | `#f8f5ec` |
| `--ana-palette-sand-100` | `#efebde` |
| `--ana-palette-sand-200` | `#dfd9c7` |
| `--ana-palette-sand-300` | `#c8c0aa` |
| `--ana-palette-sand-500` | `#857d68` |
| `--ana-palette-sand-600` | `#524c3d` |
| `--ana-palette-sand-700` | `#464032` |
| `--ana-palette-sand-800` | `#332e23` |
| `--ana-palette-sand-900` | `#201d15` |
| `--ana-palette-sand-950` | `#14120c` |
| `--ana-palette-mauve-0` | `#fffbfd` |
| `--ana-palette-mauve-50` | `#fcf1f6` |
| `--ana-palette-mauve-100` | `#f6e5ed` |
| `--ana-palette-mauve-200` | `#ebd0dd` |
| `--ana-palette-mauve-300` | `#d3b3c3` |
| `--ana-palette-mauve-500` | `#8e7080` |
| `--ana-palette-mauve-600` | `#5c4552` |
| `--ana-palette-mauve-700` | `#4b3542` |
| `--ana-palette-mauve-800` | `#37262f` |
| `--ana-palette-mauve-900` | `#24181f` |
| `--ana-palette-mauve-950` | `#170e13` |
| `--ana-palette-forest-300` | `#a3d9b8` |
| `--ana-palette-forest-400` | `#7cc39a` |
| `--ana-palette-forest-600` | `#1c5f3d` |
| `--ana-palette-forest-700` | `#164a2f` |
| `--ana-palette-pink-300` | `#ffb0d3` |
| `--ana-palette-pink-400` | `#ff8dc0` |
| `--ana-palette-pink-600` | `#9c1e5e` |
| `--ana-palette-pink-700` | `#7a1749` |
| `--ana-palette-mist-0` | `#ffffff` |
| `--ana-palette-mist-50` | `#f0f2f6` |
| `--ana-palette-mist-100` | `#eceef2` |
| `--ana-palette-mist-200` | `#dadee6` |
| `--ana-palette-mist-300` | `#c0c6d2` |
| `--ana-palette-mist-500` | `#7a8396` |
| `--ana-palette-mist-600` | `#3f4655` |
| `--ana-palette-mist-700` | `#353c4c` |
| `--ana-palette-mist-800` | `#2b3140` |
| `--ana-palette-mist-900` | `#181c26` |
| `--ana-palette-mist-950` | `#0f121a` |
| `--ana-palette-cobalt-300` | `#b3c2ff` |
| `--ana-palette-cobalt-400` | `#93a8ff` |
| `--ana-palette-cobalt-600` | `#1f3ee2` |
| `--ana-palette-cobalt-700` | `#1630b0` |

<!-- end -->
