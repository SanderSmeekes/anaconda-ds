# How it works

This is a sandbox for one person. It has just enough structure to learn from, and no more.

## Where does it go?

| It is | When | Where | Rules |
| --- | --- | --- | --- |
| A component | One part with one job, useful in many places | `src/components` | All of them |
| A block | Components filled in for one job, like comparing plans | A story in `src/blocks` | Only uses components and text classes, and only sets the layout |
| A template | A whole page, built from components and blocks | A story in `src/templates`, in a folder with the same names as the blocks | Only uses components and text classes, and only sets the layout |
| An experiment | You want to find something out | A story in `src/experiments` | None. It may be ugly and it may break rules |

Start with an experiment if you are not sure. Blocks and templates are examples to look at and copy, so they are never components that you import. The blocks are also on the page Blocks in the Figma file, to copy. They are not components there either. If a block or a template needs something that does not exist, add it to a component first.

## Which folder is a component in?

These are the folders in Storybook. In the code, every component has its own folder in `src/components`, so an address or an import never changes if a component moves.

Ask the questions from top to bottom, and stop at the first yes.

| Folder | The question | Components |
| --- | --- | --- |
| Actions | Do you press it to do something or to go somewhere? | Button, button group, link, menu |
| Forms | Do you fill it in, and does it get saved or sent? | Checkbox, file upload, quantity, radio group, select, slider, switch, text area, text field |
| Navigation | Does it help you find your way on the site? | App header, breadcrumb, search, stepper, tabs |
| Data | Does it show or change a set of things or numbers? | Filter, list, meter, table, timeline |
| Content | Is it a part of what you read or look at? | Accordion, avatar, badge, card, carousel, chip, embed, icon, media, prose |
| Feedback | Does the site tell you how it is going? | Banner, skeleton, spinner, toast |
| Overlays | Does it open on top of the page? | Drawer, modal, toggletip, tooltip |

## Which folder is a block in?

| Folder | For |
| --- | --- |
| Commerce | Choosing, buying and paying |
| Content | Reading and following |
| People | Who someone is, and who works together |
| Settings | Choices that someone makes once and changes later |
| Projects | The things people work on |
| Feedback | The moments that are easy to forget: the first time, nothing found, something went wrong, and it worked |

A block MUST show a real situation, with content that only fits there (decision 50). A block has the name of its job, like "Pricing", and not of its look, like "Three cards". If it fits in two folders, choose the one where someone would look first.

## Switch, checkbox or radio?

| Someone | Use |
| --- | --- |
| Turns one thing on or off, and it works right away | `ana-switch` |
| Says yes or no to one thing, and then saves the form | `ana-checkbox` |
| Chooses as many things as they want from a list | A few times `ana-checkbox` |
| Chooses one thing from 2 to 6 options | `ana-radio-group` |

## Slider, quantity or text field?

| Someone chooses | Use |
| --- | --- |
| A number that has to be about right, like a limit | `ana-slider` |
| How many of something, like two notebooks | `ana-quantity` |
| A number that has to be exact, like an amount to pay | `ana-text-field`, with `type="amount"` if it is money |

## Link or button?

| It | Use |
| --- | --- |
| Goes to another page or place | `<a class="ana-link" href="…">` |
| Does something | `ana-button`. In a message, with `variant="text"` |

## Raised or plain card?

| The card | Use |
| --- | --- |
| Holds something to do or to change, like a form, a price or a setting | `ana-card` |
| Is one of a row to look through, like stories or products | `ana-card`, with `ana-link-card` on the link in the title |

## List or table?

| People | Use |
| --- | --- |
| See a few things of the same kind, each with a line of text and one button | `ana-list` |
| Compare or look up the same facts about each thing, like a role, a date or a price | `ana-table` |

## Toast, banner or error?

| Someone needs to know | Use |
| --- | --- |
| That something small worked, and they can go on | `ana-toast` |
| Something about the whole page, and it stays true | `ana-banner` |
| What went wrong in a field | `error` on that field |

## List, accordion or toggletip?

| People | Use |
| --- | --- |
| Need all of it, so nothing is hidden | `ana-list`, or text on the page |
| Need the details of one or two items from a longer list | `ana-accordion`. In a card with `variant="inline"`, straight on the page with `variant="card"` if an item has more than text |
| Want to know one small extra thing | `ana-toggletip` |

## Show more, pages or a carousel?

| There is more than fits | Use |
| --- | --- |
| A list to look through, like stories | An `ana-button variant="secondary"` below it, like "Show 4 more". The focus goes to the first new one, and a text says how many you see of how many. No pages: nobody remembers what was on page 3 |
| A table with hundreds of rows | A search or an `ana-filter` above it first. We do not have pages in a table |
| A few pictures that belong together, and it is fine to miss one | `ana-carousel` |

## Filter, tabs or checkboxes?

| People | Use |
| --- | --- |
| Want to see fewer things in a list, with one or more choices | `ana-filter` |
| Look at one of a few views, and each one is something else | `ana-tabs` |
| Choose something that you save or send | `ana-checkbox` |

## Chip, badge or filter?

| It is | Use |
| --- | --- |
| Something that someone chose, and can take out again | `ana-chip` |
| A short status that nobody can press | `ana-badge` |
| A choice to see fewer things in a list | `ana-filter` |

## Skeleton, spinner, loading or meter?

| Someone needs to know | Use |
| --- | --- |
| That a list, a text or a card is on its way | `ana-skeleton`, in the place of it, with the same `variant` |
| That something without a known shape is on its way, like a file that opens | `ana-spinner` |
| That their action is running | `loading` on the button |
| How big a part is of a whole | `ana-meter`. Never for loading |

## Tabs, accordion, stepper, timeline or links?

| People | Use |
| --- | --- |
| Look at one of a few views of the same thing, and rarely need two at once | `ana-tabs` |
| Read a few titles and open one or more | `ana-accordion` |
| Go through three to six steps with an order | `ana-stepper` above the step, with your own buttons to go on and back |
| See what happened, and when | `ana-timeline` |
| Go to one of the main parts of the site | `ana-nav-item`, in the slot `links` of `ana-app-header` |
| Go to their cart or new messages, and see how many there are | `ana-nav-icon`, in the slot `actions` of `ana-app-header` |
| Go to another page | Links |
| Want to see where a page is in the site, and go back up | `ana-breadcrumb` above the title |

## Menu, select or buttons?

| People | Use |
| --- | --- |
| Go to their settings or log out, from the header | `ana-menu`, in the slot `account` of `ana-app-header` |
| Do one of a few small things with one row or card, like rename or delete | `ana-menu` with the three dots |
| Do the most important thing on the page | `ana-button`. Never only in a menu |
| Choose a value that you save or send | `ana-select` |

## Radio group or select?

| There are | Use |
| --- | --- |
| 2 to 6 options, and people should see them all | `ana-radio-group` |
| 2 to 6 options that are the main thing on the page, and need a line of help or a price, like an address | `ana-radio-group` with `variant="card"` |
| 7 or more options, like a language or a time zone | `ana-select` |

## Search or text field?

| People | Use |
| --- | --- |
| Look for something on the site, and go to it | `ana-search`, in the slot `search` of `ana-app-header` or at the top of a page |
| Fill in a word that you save or send with other fields | `ana-text-field` |

## Which file upload?

| Someone adds | Use |
| --- | --- |
| Photos or documents that go along with a form | `ana-file-upload`, with an area to drop them |
| One photo that the page shows itself, like a profile photo | `ana-file-upload` with `variant="button"`, next to the photo |

## Text field or text area?

| Someone types | Use |
| --- | --- |
| One line, like a name, an email or a password | `ana-text-field` |
| A few lines, like a reason or a description | `ana-text-area` |

## Help text, tooltip or toggletip?

| The text is | Use |
| --- | --- |
| Something people need to do it right | `help` on the field, or text on the page |
| An extra that only some people want to know | `ana-toggletip` |
| The name of a button with only an icon, or a short hint about a control | `ana-tooltip` |

## Modal, drawer or page?

| Someone | Use |
| --- | --- |
| Has to answer one question or do one short task before going on | `ana-modal` |
| Looks at details or does a task that belongs to the page behind it | `ana-drawer` |
| Does something with many steps, or needs to share the link | A page |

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
