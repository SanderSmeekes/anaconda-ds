# How it works

This is a sandbox for one person. It has just enough structure to learn from, and no more.

## Where does it go?

| It is | When | Where | Rules |
| --- | --- | --- | --- |
| A component | One part with one job, useful in many places | `src/components` | All of them |
| A pattern | How a few components work together, so someone can finish something | A story in `src/patterns`, with its text in `docs/patterns` | Only uses components and text classes, and only sets the layout |
| A block | Components filled in for one job, like comparing plans | A story in `src/blocks` | Only uses components and text classes, and only sets the layout |
| A template | One page to copy as a start for your own | A story in `src/templates`, in one of the same folders as the blocks | Only uses components and text classes, and only sets the layout |
| A prototype | A whole made-up site to walk through, to see if an idea works for people | A story in `src/prototypes`, in a folder with the name of the site | The same as a template |
| An experiment | An open question about the system | A story in `src/experiments` | None. It may be ugly and it may break rules |

Start with an experiment if you are not sure. Blocks and templates are examples to look at and copy, so they are never components that you import. The blocks are also on the page Blocks in the Figma file, to copy. They are not components there either. If a block or a template needs something that does not exist, add it to a component first.

### A template, a prototype or an experiment?

Ask the questions from top to bottom, and stop at the first yes.

1. Are you trying something that the system does not have, or may never get? It is an **experiment**. When it has an answer, it becomes a part of the system or it goes away.
2. Is it a site with its own story, where you go from page to page? It is a **prototype**. Change the words and the pictures, and the idea is gone.
3. Is it a page that another site can use too? It is a **template**. Change the words and the pictures, and it is still useful.

A prototype can use a template, like Commonroom, which is made of the templates. A template MUST NOT use something from a prototype or an experiment.

Not sure which component to use? Look in [Which component?](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/which-component.md)

## Which folder is a component in?

These are the folders in Storybook. In the code, every component has its own folder in `src/components`, so an address or an import never changes if a component moves.

Ask the questions from top to bottom, and stop at the first yes.

| Folder | The question | Components |
| --- | --- | --- |
| Actions | Do you press it to do something or to go somewhere? | Button, button group, link, menu |
| Forms | Do you fill it in, and does it get saved or sent? | Checkbox, checkbox group, file upload, prompt, quantity, radio group, select, slider, switch, text area, text field |
| Navigation | Does it help you find your way on the site? | App header, breadcrumb, search, sidebar, stepper, tabs |
| Data | Does it show or change a set of things or numbers? | Facts, filter, list, meter, table, timeline |
| Content | Is it a part of what you read or look at? | Accordion, avatar, badge, bento, card, carousel, chip, embed, icon, media, prose |
| Feedback | Does the site tell you how it is going? | Banner, skeleton, spinner, toast |
| Overlays | Does it open on top of the page? | Drawer, modal, toggletip, tooltip |

## The order of the stories

| Place | What | Like |
| --- | --- | --- |
| 1 | The normal one, with all the controls | Default, Primary, Off |
| 2 | The other looks and sizes | Secondary, Critical, Small |
| 3 | Something extra in it | With an icon, With help |
| 4 | A state | Optional, Required, Error, Loading, Disabled |
| 5 | Another place | On a phone, In a card |

A name is in plain words and says what you see. A story for one option of a property has the name of that option. The name of the export stays the same, because that is the address.

## Which folder is a block or a page in?

Blocks and templates share these folders, so a block is next to the page that it is for. They are in the order in which someone meets them.

| Folder | For | Blocks | Templates |
| --- | --- | --- | --- |
| Home | The first page of a site | | Yes |
| Log in | Getting in, and the first time | | Yes |
| Content | Reading, following and finding | Yes | Yes |
| Shop | Choosing, buying and paying, from the first look to the thank you | Yes | Yes |
| Projects | The things people work on | Yes | Yes |
| People | Who someone is, and who works together | Yes | Yes |
| Account | Your own settings, messages and plan | Yes | Yes |
| Portfolio | Showing your work, on a page with a sidebar | | Yes |
| Feedback | The moments that are easy to forget: the first time, nothing found, something went wrong, and it worked | Yes | |

A block MUST show a real situation, with content that only fits there (decision 50). A block has the name of its job, like "Pricing", and not of its look, like "Three cards". If it fits in two folders, choose the one where someone would look first.

A folder is for one kind of page, and never for one site. A new site with its own name and its own people goes in Prototypes.

## Status

| Tag | What it means |
| --- | --- |
| `draft` | It works in code, but it can still change |
| `stable` | It is in code and in Figma, and they match |
| `experiment` | A test. Do not build on it |

You can filter on these tags in the sidebar of Storybook.

## Tokens

Read [Tokens](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/tokens.md) to see how they fit together, and how to pick or change one.

## Versions

The number in `package.json` has three parts, like 0.2.0. Below version 1.0, anything can change.

- **Last number:** you fixed something.
- **Middle number:** you added something, or renamed or removed something.
- **1.0:** all components are `stable`.
