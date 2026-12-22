# Themes

A theme is a different look. It changes the colours, the corners, the font and how much a surface shines. The components stay the same. Change the theme in the toolbar of Storybook.

<!-- preview -->

| Theme | What it is like | Good for | Status |
| --- | --- | --- | --- |
| **Glossy** | Blue, with a soft round font, light on every part and a header of glass | Most things. This is the default | New |
| **Basic** | The same system without the shine: calm greys, a black button and soft corners | When you want it plain | Ready |
| **Fern** | Warm paper, a font with serifs and sharp corners | Reading | Ready |
| **Bubble** | Pink and very round | Something playful | Ready |

Every theme has a light and a dark mode. In all of them, text has a contrast of at least 7:1.

## Known issues

### Glossy

- **It is new, and small things can still change.** If something has to stay the same, use Basic.
- **Only the header is glass.** You see it when a page moves below it. Cards are solid on purpose, because glass is for navigation and not for content.
- **Blur costs a phone some work.** We did not test it on a slow phone yet. If someone turns off see-through parts on their device, the glass is solid.
- **In Figma, the light has its own colours.** Code calculates them, and Figma cannot do that. So if you change a colour of Glossy, also change it in `theme/gloss` in Figma.

What we still have to do is in [the issue about Glossy](https://github.com/SanderSmeekes/anaconda-ds/issues/31).

### Bubble

- **A checkbox is a bit rounder in Figma than in code.** In code it stops at 5 pixels, so it never looks like a radio.

### All themes

- **The tests only run in Chrome.** Look at Safari and Firefox yourself before you use a theme for something real.

## Make your own

[Tokens](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/tokens.md) shows every value that a theme chooses, and how to add one.
