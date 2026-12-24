# Tokens

A token is a design choice with a name. Components use the name, so you change a value in one place and it changes everywhere.

**Every token has one name, and that is the name in the CSS**, like `--ana-color-action-primary-default`. Always use that one, also when you talk about it. In the token files and in Figma it is the same token, written in the way of that tool: with groups inside groups in the files, and with a slash in Figma.

## Primitive, semantic or component?

Most design systems have three layers of tokens. We have the first two, with one extra in between, and we leave the third one out on purpose.

| Layer | The question it answers | Ours | Can a component use it? |
| --- | --- | --- | --- |
| **Primitive** | What do we have? | `--ana-palette-*`, `--ana-space-*`, and `--ana-font-size-*`, `--ana-font-weight-*`, `--ana-font-line-height-*` and `--ana-font-letter-spacing-*` | The palette never. Space and font sizes yes |
| **Theme** | What does this look choose? | `--ana-theme-*` | Never. It only feeds the layer below |
| **Semantic** | What is it for? | `--ana-color-*`, `--ana-radius-*`, `--ana-size-*`, `--ana-shadow-*`, `--ana-border-width-*`, `--ana-opacity-*`, `--ana-motion-*` and `--ana-font-family-body` | Yes, always this one first |
| **Component** | What is it for in one component? | None | There are none, see below |

You often see it in the name. `--ana-palette-cobalt-600` says which blue it is, and not where it goes. `--ana-color-action-primary-default` says where it goes, and not which blue it is.

### From a blue to a button

A component asks for a job. The job points to the theme, and the theme points to the palette. This is the fill of the main button in the theme Glossy:

| Layer | In light | In dark |
| --- | --- | --- |
| The component `ana-button` asks for | `--ana-color-action-primary-default` | `--ana-color-action-primary-default` |
| Semantic, points to | `--ana-theme-main-600` | `--ana-theme-main-400` |
| Theme, points to | `--ana-palette-cobalt-600` | `--ana-palette-cobalt-400` |
| Primitive, holds the value | `#1f3ee2` | `#93a8ff` |

So the token for the fill of the main button is `--ana-color-action-primary-default`. The other names are only the way to its value, and you never use them in a component.

A token only points to a layer above it in the first table, and never to its own layer. You see this with real components in [Token examples](https://sandersmeekes.github.io/anaconda-ds/?path=/story/foundations-token-examples--layers).

### Three things that are a bit different here

- **Space and font sizes have no semantic layer.** `--ana-space-4` is 16, and it has no job in its name. A component uses it straight away. A name like `--ana-space-card` would only be a second name for the same number.
- **Radius has the names of a scale, but it is semantic.** `--ana-radius-md` is not "the middle one", it is "buttons and fields". The description says the job. In the theme Bubble it is fully round, and in Fern almost square.
- **Red, green, yellow and the blue of a message skip the theme.** They go from semantic straight to the palette, because an error has to look like an error in every theme.

### Why no component tokens?

A component token is a name like `--ana-button-background`. It is useful if you want to change only the button and nothing else, for a brand or a team. Nobody needs that here, and each one is one more name to keep up to date. A button and a selected switch may change together, and that is what we want.

Two tokens come close: `--ana-size-avatar-lg` and `--ana-size-control-lg`. They were made for one place, but they are about a size and not about one component.

Make a component token only if one component has to be different in a theme, and the semantic one cannot do it. Then write down why in [Decisions](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/decisions.md). Sometimes a component has a variable that does not start with `--ana-`, like `--fill`. That is for the inside of the component, so it is not a token and you MUST NOT use it.

## Modes and themes

**A mode is light or dark.** The look stays the same, but it works in a bright or a dark place.

**A theme is a different look.** There are four: Glossy, Basic, Fern and Bubble. Glossy is the default. Change the theme in the toolbar of Storybook to see them.

Both work in the same way: **the name stays, the value changes.** A button does not know which mode or theme is on, so you never change a component to add one.

Set them on the page, or on a part of it. On a part, always set both:

```html
<div data-theme="fern" data-mode="dark">...</div>
```

This is what each theme chooses. **Layer:** Theme, between primitive and semantic.

<!-- table: theme -->

| Token | Glossy | Basic | Fern | Bubble |
| --- | --- | --- | --- | --- |
| `--ana-theme-neutral-0` | `#ffffff` mist 0 | `#ffffff` neutral 0 | `#fffdf7` sand 0 | `#fffbfd` mauve 0 |
| `--ana-theme-neutral-50` | `#f0f2f6` mist 50 | `#f7f7f8` neutral 50 | `#f8f5ec` sand 50 | `#fcf1f6` mauve 50 |
| `--ana-theme-neutral-100` | `#eceef2` mist 100 | `#efeff1` neutral 100 | `#efebde` sand 100 | `#f6e5ed` mauve 100 |
| `--ana-theme-neutral-200` | `#dadee6` mist 200 | `#e2e2e6` neutral 200 | `#dfd9c7` sand 200 | `#ebd0dd` mauve 200 |
| `--ana-theme-neutral-300` | `#c0c6d2` mist 300 | `#c6c6cd` neutral 300 | `#c8c0aa` sand 300 | `#d3b3c3` mauve 300 |
| `--ana-theme-neutral-500` | `#7a8396` mist 500 | `#7b7b86` neutral 500 | `#857d68` sand 500 | `#8e7080` mauve 500 |
| `--ana-theme-neutral-600` | `#3f4655` mist 600 | `#4d4d57` neutral 600 | `#524c3d` sand 600 | `#5c4552` mauve 600 |
| `--ana-theme-neutral-700` | `#353c4c` mist 700 | `#3f3f48` neutral 700 | `#464032` sand 700 | `#4b3542` mauve 700 |
| `--ana-theme-neutral-800` | `#2b3140` mist 800 | `#29292f` neutral 800 | `#332e23` sand 800 | `#37262f` mauve 800 |
| `--ana-theme-neutral-900` | `#181c26` mist 900 | `#17171b` neutral 900 | `#201d15` sand 900 | `#24181f` mauve 900 |
| `--ana-theme-neutral-950` | `#0f121a` mist 950 | `#0d0d10` neutral 950 | `#14120c` sand 950 | `#170e13` mauve 950 |
| `--ana-theme-main-300` | `#b3c2ff` cobalt 300 | `#e2e2e6` neutral 200 | `#a3d9b8` forest 300 | `#ffb0d3` pink 300 |
| `--ana-theme-main-400` | `#93a8ff` cobalt 400 | `#f7f7f8` neutral 50 | `#7cc39a` forest 400 | `#ff8dc0` pink 400 |
| `--ana-theme-main-600` | `#1f3ee2` cobalt 600 | `#17171b` neutral 900 | `#1c5f3d` forest 600 | `#9c1e5e` pink 600 |
| `--ana-theme-main-700` | `#1630b0` cobalt 700 | `#3f3f48` neutral 700 | `#164a2f` forest 700 | `#7a1749` pink 700 |
| `--ana-theme-accent-300` | `#b3c2ff` cobalt 300 | `#9db5ff` blue 300 | `#a3d9b8` forest 300 | `#ffb0d3` pink 300 |
| `--ana-theme-accent-400` | `#93a8ff` cobalt 400 | `#8199ff` blue 400 | `#7cc39a` forest 400 | `#ff8dc0` pink 400 |
| `--ana-theme-accent-600` | `#1f3ee2` cobalt 600 | `#2b4dff` blue 600 | `#1c5f3d` forest 600 | `#9c1e5e` pink 600 |
| `--ana-theme-accent-700` | `#1630b0` cobalt 700 | `#1835a0` blue 700 | `#164a2f` forest 700 | `#7a1749` pink 700 |
| `--ana-theme-radius-sm` | 6px | 4px | 2px | 8px |
| `--ana-theme-radius-md` | 12px | 8px | 2px | 999px |
| `--ana-theme-radius-lg` | 20px | 16px | 4px | 32px |
| `--ana-theme-radius-tall` | 12px | 8px | 2px | 18px |
| `--ana-theme-font-body` | Figtree Variable, Figtree, system-ui, sans-serif | Geist Variable, Geist, system-ui, sans-serif | Source Serif 4 Variable, Source Serif 4, Georgia, serif | Nunito Variable, Nunito, system-ui, sans-serif |
| `--ana-theme-press-scale` | 1 | 0.97 | 0.98 | 0.95 |
| `--ana-theme-gloss-shine-light` | 0.3 | 0 | 0 | 0 |
| `--ana-theme-gloss-shine-dark` | 0.4 | 0 | 0 | 0 |
| `--ana-theme-gloss-depth-light` | 0.16 | 0 | 0 | 0 |
| `--ana-theme-gloss-depth-dark` | 0.12 | 0 | 0 | 0 |
| `--ana-theme-gloss-glow-light` | 0.42 | 0 | 0 | 0 |
| `--ana-theme-gloss-glow-dark` | 0.42 | 0 | 0 | 0 |
| `--ana-theme-gloss-rim-light` | 0.75 | 0 | 0 | 0 |
| `--ana-theme-gloss-rim-dark` | 0.14 | 0 | 0 | 0 |
| `--ana-theme-gloss-clear-light` | 0.32 | 0 | 0 | 0 |
| `--ana-theme-gloss-clear-dark` | 0.24 | 0 | 0 | 0 |
| `--ana-theme-gloss-backdrop-light` | 0.2 | 0 | 0 | 0 |
| `--ana-theme-gloss-backdrop-dark` | 0.26 | 0 | 0 | 0 |

<!-- end -->

Text always has a contrast of at least 7:1, in every theme and mode. That is stricter than the usual 4.5:1. Only disabled text has less.

Red, green, yellow and the blue of a message are not part of a theme. An error has to look like an error everywhere.

### Add a theme

1. Copy `tokens/theme.fern.tokens.json` and change the values. Add colours to the primitives if you need new ones.
2. Add the theme to `scripts/build-tokens.mjs`, `scripts/build-token-docs.mjs`, `src/styles.css`, `.storybook/preview.js` and `tests/contrast.mjs`.
3. Run `npm run check`. It tests the contrast of the new theme in light and dark. If the theme has gloss, `npm run test:contrast` measures it with the light on top.

## How to pick one

1. **Look for the job, not the look.** For an error message, pick `--ana-color-text-critical`, not "red".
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

## The files

The values on this page come from these files. They follow the format of the [Design Tokens Community Group](https://www.designtokens.org) (DTCG), so a tool can read them.

| File | Layer | What is in it |
| --- | --- | --- |
| [primitives.tokens.json](https://sandersmeekes.github.io/anaconda-ds/docs/tokens/primitives.tokens.json) | Primitive | The palette |
| [structure.tokens.json](https://sandersmeekes.github.io/anaconda-ds/docs/tokens/structure.tokens.json) | Primitive for space and font sizes, semantic for the rest | Space, size, radius, font and motion |
| [color.light.tokens.json](https://sandersmeekes.github.io/anaconda-ds/docs/tokens/color.light.tokens.json) and [color.dark.tokens.json](https://sandersmeekes.github.io/anaconda-ds/docs/tokens/color.dark.tokens.json) | Semantic | The colours by purpose, for light and for dark |
| [theme.glossy.tokens.json](https://sandersmeekes.github.io/anaconda-ds/docs/tokens/theme.glossy.tokens.json), [basic](https://sandersmeekes.github.io/anaconda-ds/docs/tokens/theme.basic.tokens.json), [fern](https://sandersmeekes.github.io/anaconda-ds/docs/tokens/theme.fern.tokens.json) and [bubble](https://sandersmeekes.github.io/anaconda-ds/docs/tokens/theme.bubble.tokens.json) | Theme | What each theme chooses |

## Color

**Layer:** Semantic.

Each colour has a value for light and for dark. The name stays the same, so a component does not need to know which mode is on. The values here are from the theme Glossy.

<!-- table: color -->

| Token | Light | Dark | Use it for |
| --- | --- | --- | --- |
| `--ana-color-surface-default` | `#ffffff` neutral 0 | `#0f121a` neutral 950 | Background of a page without cards, and of a field. |
| `--ana-color-surface-subtle` | `#f0f2f6` neutral 50 | `#0f121a` neutral 950 | Background of a page with cards on it. |
| `--ana-color-surface-muted` | `#eceef2` neutral 100 | `#2b3140` neutral 800 | A grey part in a page, like the top row of a table or a piece of code. In dark mode it is lighter than the page, so you still see it. Only for normal text, not for an error. |
| `--ana-color-surface-backdrop` | `#0f121a` neutral 950 | `#0f121a` neutral 950 | The layer over the page behind a modal or a drawer. Always use it with `--ana-opacity-backdrop`. |
| `--ana-color-surface-raised` | `#ffffff` neutral 0 | `#181c26` neutral 900 | Cards that sit on top of the page. |
| `--ana-color-surface-inverse` | `#181c26` neutral 900 | `#eceef2` neutral 100 | Small parts that must stand out from the page, like a tooltip. |
| `--ana-color-text-default` | `#181c26` neutral 900 | `#f0f2f6` neutral 50 | Headings and body text. |
| `--ana-color-text-muted` | `#3f4655` neutral 600 | `#c0c6d2` neutral 300 | Help text and secondary information. |
| `--ana-color-text-critical` | `#992721` red 600 | `#ffa79f` red 300 | Error messages. |
| `--ana-color-text-inverse` | `#ffffff` neutral 0 | `#181c26` neutral 900 | Text on an inverse surface. |
| `--ana-color-border-default` | `#dadee6` neutral 200 | `#2b3140` neutral 800 | Decorative borders, like a card edge. |
| `--ana-color-border-strong` | `#7a8396` neutral 500 | `#7a8396` neutral 500 | Borders that show where a control is. |
| `--ana-color-border-focus` | `#1f3ee2` accent 600 | `#93a8ff` accent 400 | Focus ring on every interactive element. |
| `--ana-color-border-critical` | `#992721` red 600 | `#ffa79f` red 300 | Border of a field with an error. |
| `--ana-color-action-primary-default` | `#1f3ee2` main 600 | `#93a8ff` main 400 | Fill of the main action. |
| `--ana-color-action-primary-hover` | `#1630b0` main 700 | `#b3c2ff` main 300 |  |
| `--ana-color-action-primary-text` | `#ffffff` neutral 0 | `#0f121a` neutral 950 | Text and marks on a primary fill. |
| `--ana-color-action-secondary-default` | `#eceef2` neutral 100 | `#2b3140` neutral 800 | Fill of a supporting action. |
| `--ana-color-action-secondary-hover` | `#dadee6` neutral 200 | `#353c4c` neutral 700 |  |
| `--ana-color-action-secondary-text` | `#181c26` neutral 900 | `#f0f2f6` neutral 50 |  |
| `--ana-color-action-critical-default` | `#992721` red 600 | `#ffa79f` red 300 | Fill of an action that deletes something or cannot be undone. |
| `--ana-color-action-critical-hover` | `#87221d` red 700 | `#ffc6c0` red 200 |  |
| `--ana-color-action-critical-text` | `#ffffff` neutral 0 | `#0f121a` neutral 950 |  |
| `--ana-color-action-disabled-default` | `#eceef2` neutral 100 | `#2b3140` neutral 800 | Fill of any disabled control. |
| `--ana-color-action-disabled-text` | `#7a8396` neutral 500 | `#7a8396` neutral 500 |  |
| `--ana-color-selected-default` | `#1f3ee2` accent 600 | `#93a8ff` accent 400 | What is chosen, on or done, like a switch, a tab or a step. |
| `--ana-color-selected-mark` | `#ffffff` neutral 0 | `#0f121a` neutral 950 | A mark on that fill, like a check. Not for text. |
| `--ana-color-feedback-neutral-background` | `#eceef2` neutral 100 | `#2b3140` neutral 800 |  |
| `--ana-color-feedback-neutral-text` | `#353c4c` neutral 700 | `#dadee6` neutral 200 |  |
| `--ana-color-feedback-info-background` | `#edf2ff` blue 50 | `#172454` blue 900 |  |
| `--ana-color-feedback-info-text` | `#1835a0` blue 700 | `#9db5ff` blue 300 |  |
| `--ana-color-feedback-positive-background` | `#e9f7f0` green 50 | `#113d2c` green 900 |  |
| `--ana-color-feedback-positive-text` | `#145a3f` green 700 | `#7fd6ab` green 300 |  |
| `--ana-color-feedback-warning-background` | `#fff5d6` yellow 50 | `#422f05` yellow 900 |  |
| `--ana-color-feedback-warning-text` | `#664700` yellow 700 | `#f0cd6a` yellow 300 |  |
| `--ana-color-feedback-critical-background` | `#fdefee` red 50 | `#571a17` red 900 |  |
| `--ana-color-feedback-critical-text` | `#87221d` red 700 | `#ffa79f` red 300 |  |
| `--ana-color-gloss-shine` | `0.3` gloss shine.light | `0.4` gloss shine.dark | Light on something with a colour, like the main button. Zero is flat. |
| `--ana-color-gloss-depth` | `0.16` gloss depth.light | `0.12` gloss depth.dark | How much darker the bottom of it is. |
| `--ana-color-gloss-glow` | `0.42` gloss glow.light | `0.42` gloss glow.dark | The shadow below it, in its own colour. |
| `--ana-color-gloss-rim` | `0.75` gloss rim.light | `0.14` gloss rim.dark | Light along the edge of glass, like a card. |
| `--ana-color-gloss-clear` | `0.32` gloss clear.light | `0.24` gloss clear.dark | How much you see through glass. Zero is solid. |
| `--ana-color-gloss-backdrop` | `0.2` gloss backdrop.light | `0.26` gloss backdrop.dark | How much colour the page behind the glass has. |

<!-- end -->

## Space

**Layer:** Primitive, and components use it straight away.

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

**Layer:** Semantic.

Buttons, fields and avatars share these, so they line up next to each other.

<!-- table: size -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-size-control-sm` | 28px | Height of small controls. |
| `--ana-size-control-md` | 36px | Height of default controls. |
| `--ana-size-control-lg` | 44px | Height of the button that finishes a task, only on a phone. |
| `--ana-size-avatar-lg` | 64px | A large avatar, like at the top of a profile page. It is not the height of a control. |
| `--ana-size-page` | 1120px | The most a page and the header can be wide, without the space at the sides. |
| `--ana-size-page-text` | 640px | The most a text or a form can be wide. A longer line is hard to read. |
| `--ana-size-page-small` | 400px | One small card in the middle of a page, like logging in. |
| `--ana-size-focus-gap` | 2px | The space between something and its focus ring. The browser makes the corners of the ring rounder by itself, so both lines stay parallel. |
| `--ana-size-icon-sm` | 16px | Icon next to text of 14 or smaller, and in every button. |
| `--ana-size-icon-md` | 20px | Icon next to text of 16, or alone. |

<!-- end -->

## Radius

**Layer:** Semantic.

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

**Layer:** Semantic.

A shadow says that something lies on the page. A card has a soft one, together with its border.

<!-- table: shadow -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-shadow-floating` | 0px 2px 6px 0px #0d0d10 at 8% and 0px 20px 48px -16px #0d0d10 at 24% | Under something that floats over the page, like the results of a search. In dark mode, the line around it does the work. |
| `--ana-shadow-raised` | 0px 1px 2px 0px #0d0d10 at 5% and 0px 8px 24px -12px #0d0d10 at 12% | Under a card, so it lies on the page. In dark mode you do not see it, and the lighter surface does the work. |

<!-- end -->

## Opacity

**Layer:** Semantic.

Only for the dark layer over the page. Never use it to make text lighter, because then the contrast is not checked.

<!-- table: opacity -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-opacity-backdrop` | 0.6 | How much of the page behind a modal or a drawer gets dark. |

<!-- end -->

## Border width

**Layer:** Semantic.

<!-- table: border-width -->

| Token | Value |
| --- | --- |
| `--ana-border-width-default` | 1px |
| `--ana-border-width-focus` | 2px |

<!-- end -->

## Font

**Layer:** Primitive, except the font family, which is semantic.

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
| `--ana-font-size-2xl` | 22px | The title of a part of a page, or a heading in a long text. |
| `--ana-font-size-3xl` | 36px | The title of a page. |
| `--ana-font-size-4xl` | 72px | One big number, like in a tile of a bento. Never for a title or a sentence. |
| `--ana-font-line-height-xs` | 16px |  |
| `--ana-font-line-height-sm` | 20px |  |
| `--ana-font-line-height-md` | 24px |  |
| `--ana-font-line-height-lg` | 26px |  |
| `--ana-font-line-height-xl` | 28px |  |
| `--ana-font-line-height-2xl` | 30px |  |
| `--ana-font-line-height-3xl` | 40px |  |
| `--ana-font-line-height-4xl` | 72px |  |
| `--ana-font-letter-spacing-xs` | 0.1px |  |
| `--ana-font-letter-spacing-sm` | 0px |  |
| `--ana-font-letter-spacing-md` | 0px |  |
| `--ana-font-letter-spacing-lg` | -0.2px |  |
| `--ana-font-letter-spacing-xl` | -0.3px |  |
| `--ana-font-letter-spacing-2xl` | -0.5px |  |
| `--ana-font-letter-spacing-3xl` | -1.1px |  |
| `--ana-font-letter-spacing-4xl` | -2.8px |  |

<!-- end -->

## Motion

**Layer:** Semantic.

Movement answers what someone does, so it is short. Read the rules in [CLAUDE.md](https://github.com/SanderSmeekes/anaconda-ds/blob/main/CLAUDE.md#how-it-should-feel).

<!-- table: motion -->

| Token | Value | Use it for |
| --- | --- | --- |
| `--ana-motion-duration-press` | 120ms | Answer to a press. Must feel direct. |
| `--ana-motion-duration-enter` | 160ms | Something appears. |
| `--ana-motion-duration-exit` | 120ms | Something leaves. Shorter than enter. |
| `--ana-motion-duration-move` | 200ms | A part that moves from one place to another, or swaps with another part. |
| `--ana-motion-duration-spring` | 300ms | A movement that needs a bit more time: one with a bounce, or a larger part that opens or grows. |
| `--ana-motion-duration-spin` | 600ms | One turn of a spinner. A fast spinner makes waiting feel shorter. |
| `--ana-motion-delay-open` | 500ms | Wait before the first hint opens, so it does not pop up when the pointer passes by. |
| `--ana-motion-delay-close` | 150ms | Time to move the pointer to the hint or to the next control. |
| `--ana-motion-easing-out` | 0.23, 1, 0.32, 1 | Starts fast and slows down. Stronger than the ease-out in CSS. For everything except a spinner. |
| `--ana-motion-easing-spring` | 0.34, 1.45, 0.64, 1 | Goes a little too far and comes back. Only for one small thing at a time, like a number that goes up. |
| `--ana-motion-scale-press` | 1 | Size of a small control while it is pressed. |
| `--ana-motion-scale-enter` | 0.95 | Size at which something starts to appear. Never 0. |
| `--ana-motion-blur-swap` | 2px | Softens the moment when one part replaces another. |

<!-- end -->

## Palette

**Layer:** Primitive.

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
