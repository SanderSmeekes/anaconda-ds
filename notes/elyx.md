# Elyx: something to try later

A note for later, from 23 December 2026. It is not a part of the design system, so it is not in Storybook. We read the documentation, and did not try the tool yet. It is new and changes fast, so read the pages again before you start.

## What it is

[Elyx](https://elyx.design/docs/get-started/what-is-elyx.md) is a design editor. Its files are plain text and can be next to the code, so Git keeps the history and an AI can read and change them.

## Why it is interesting for us

We stopped building in Figma for now ([issue 40](https://github.com/SanderSmeekes/anaconda-ds/issues/40)), because the code goes faster than the drawings. Elyx could be a place to draw that stays close to the code.

## What we know

| Question | Answer |
| --- | --- |
| Can our real components be on the canvas? | No. [Code components](https://elyx.design/docs/design-system/code-components.md) only work with React, and ours are web components |
| Can Claude work with it? | Yes, with [their skills](https://elyx.design/docs/ai/elyx-skills-plugin.md) and a [command-line tool](https://elyx.design/docs/ai/elyx-cli.md). The editor does not have to be open |
| Can it use our token files? | We do not know. The page about the command-line tool only says how to get tokens out, and does not name the DTCG format |
| Can it open our Figma file? | It converts a `.fig` file that you saved on your computer |
| Does it cost money? | The command-line tool is free. Sharing and comments need the Pro plan |

## What to try

1. **Draw from our rules.** Rebuild a few tokens and three components (button, text field and card), and make one page with them. Put it next to the same page in Storybook. How close is it, and how much work is it to keep the two the same?
2. **Bring in the Figma file.** Save it as a `.fig` file and convert it. Do the variables, the variants and the auto layout stay?

Do this outside this repo first. Only if it is better than Figma for us, we decide where the files go.

## When is it worth it?

- A change in a token in the code gets to the drawing without copying it by hand.
- Claude can make a page in it that follows our rules, and you can change it by hand after that.
- It is not one more place that we have to keep up to date.
