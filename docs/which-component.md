# Which component?

For when two components both look right. The parts have the same names as the folders of the components.

## Actions

### Link or button?

| It | Use |
| --- | --- |
| Goes to another page or place | `<a class="ana-link" href="…">` |
| Does something | `ana-button`. In a message, with `variant="text"` |
| Says "Change", and opens a page where people change it | `<a class="ana-link" href="…">`. It only goes to that page. Nothing changes until people save |
| Says "Change", and opens a modal, a drawer or a menu | `ana-button` |

### Menu, select or buttons?

| People | Use |
| --- | --- |
| Go to their settings or log out, from the header | `ana-menu`, in the slot `account` of `ana-app-header` |
| Do one of a few small things with one row or card, like rename or delete | `ana-menu` with the three dots |
| Do the most important thing on the page | `ana-button`. Never only in a menu |
| Choose a value that you save or send | `ana-select` |

## Forms

### Switch, checkbox or radio?

| Someone | Use |
| --- | --- |
| Turns one thing on or off, and it works right away | `ana-switch` |
| Says yes or no to one thing, and then saves the form | `ana-checkbox` |
| Chooses as many things as they want from a list | `ana-checkbox-group`, or an `ana-list` with a button that says Add and then Added |
| Chooses one thing from 2 to 6 options | `ana-radio-group` |

### Which look for one choice?

Start at the top, and take the first one that fits.

| The options | Use | Example |
| --- | --- | --- |
| Are short, and people compare them: one or two words, up to 20 | `ana-radio-group` with `variant="tile"` | A day, a time, a size |
| Are the main thing on the page, and need a line of help or a price: 2 to 6 | `ana-radio-group` with `variant="card"` | An address, a treatment, a way to pay |
| Are the same for a few things below each other, like a reason for each thing that goes back: 3 or more | `ana-select`, so the page stays short | Why do you send back the print? |
| Are only a few words, next to other fields: 2 to 6 | `ana-radio-group` | A role, a reason |
| Are 7 or more, and people already know which one they want | `ana-select` | A country, a language |
| Are only yes and no | `ana-checkbox`, or `ana-switch` if it works right away | Save this address |

The number of options can change, like the free times on a day. Choose the look for the longest list, so it does not change while someone uses it.

### Which look for more than one choice?

| The options | Use | Example |
| --- | --- | --- |
| Are the main thing on the page, and have a picture, a price or a line of help | `ana-checkbox-group` with `variant="card"` | Things that go back to a shop |
| Are only a few words | `ana-checkbox-group` | Topics that you like |
| Are in a long list that people look through, and it works right away | `ana-list` with a button that says Add and then Added | People to share a bill with |

### Slider, quantity or text field?

| Someone chooses | Use |
| --- | --- |
| A number that has to be about right, like a limit | `ana-slider` |
| How many of something, like two notebooks | `ana-quantity` |
| A number that has to be exact, like an amount to pay | `ana-text-field`, with `type="amount"` if it is money |

### Text field, text area or prompt?

| Someone types | Use |
| --- | --- |
| One line, like a name, an email or a password | `ana-text-field` |
| A few lines, like a reason or a description | `ana-text-area` |
| A message that they send right away, like a question for an assistant or a comment | `ana-prompt` |

### Which file upload?

| Someone adds | Use |
| --- | --- |
| Photos or documents that go along with a form | `ana-file-upload`, with an area to drop them |
| One photo that the page shows itself, like a profile photo | `ana-file-upload` with `variant="button"`, next to the photo |

## Navigation

### Tabs, accordion, stepper, timeline or links?

| People | Use |
| --- | --- |
| Look at one of a few views of the same thing, and rarely need two at once | `ana-tabs` |
| Read a few titles and open one or more | `ana-accordion` |
| Go through three to six steps with an order | `ana-stepper` above the step, with your own buttons to go on and back |
| See what happened, and when | `ana-timeline` |
| See what they still have to do outside the site, and the site knows how far it is | A vertical `ana-stepper` in a card |
| See what they still have to do, and the site cannot know what is done | A list with numbers in `ana-prose` |
| Go to one of more than five pages, or pages in groups, like all projects in a portfolio | `ana-sidebar`, and no `ana-app-header` |
| Go to one of the main parts of the site | `ana-nav-item`, in the slot `links` of `ana-app-header` |
| Go to their cart or new messages, and see how many there are | `ana-nav-icon`, in the slot `actions` of `ana-app-header` |
| Go to another page | Links |
| Want to see where a page is in the site, and go back up | `ana-breadcrumb` above the title |

### Search or text field?

| People | Use |
| --- | --- |
| Look for something on the site, and go to it | `ana-search`, in the slot `search` of `ana-app-header` or at the top of a page |
| Fill in a word that you save or send with other fields | `ana-text-field` |

## Data

### List or table?

| People | Use |
| --- | --- |
| See a few things of the same kind, each with a line of text and one button | `ana-list` |
| Compare or look up the same facts about each thing, like a role, a date or a price | `ana-table` |

### Filter, tabs or checkboxes?

| People | Use |
| --- | --- |
| Want to see fewer things in a list, with one or more choices | `ana-filter` |
| Look at one of a few views, and each one is something else | `ana-tabs` |
| Choose something that you save or send | `ana-checkbox` |

### Show more, pages or a carousel?

| There is more than fits | Use |
| --- | --- |
| A list to look through, like stories | An `ana-button variant="secondary"` below it, like "Show 4 more". The focus goes to the first new one, and a text says how many you see of how many. No pages: nobody remembers what was on page 3 |
| A table with hundreds of rows | A search or an `ana-filter` above it first. We do not have pages in a table |
| A few pictures that belong together, and it is fine to miss one | `ana-carousel` |

## Content

### Which button is wide on a phone?

| The button | Use |
| --- | --- |
| Finishes what someone is doing, like "Add to cart", "Pay" or "Send" | `ana-button-group`. On a phone, the button in it fills the line |
| Finishes something in a modal or a drawer | The slot `actions`, or a group in the form. It does the same |
| Starts something, like "Create project" or "Invite" | Only `ana-button`. It stays small |

### One card or more cards?

| The parts | Use |
| --- | --- |
| Are about the same thing, like the day, the treatment and the name of one appointment | One card, with rows in `ana-list` or `ana-facts` |
| Are about something else, or someone does something else with them | A card for each |
| Belong to one question in a form, and the second one depends on the first, like a day and then a time | No cards. Put them below each other in the form |
| Have only one or two lines | No card for each. Put them together |

### Which card?

| The card | Use |
| --- | --- |
| Holds something to do or to change, like a form, a price or a setting | `ana-card` |
| Is one of a row to look through, like stories or products | `ana-card`, with `ana-link-card` on the link in the title |
| Is one of a row like that, on a white surface | The same, with `variant="plain"` |

### Bento, cards or a list?

| The things | Use |
| --- | --- |
| Are a first look at a site or a subject, and each one shows something else, like a number, a quote or a drawing | `ana-bento` with an `ana-card` for each. Three to eight of them |
| Are of the same kind, and people look through them, like stories or products | An `ana-card` for each, all the same size |
| Are of the same kind, and people look for one of them | `ana-list` |

### List, accordion or toggletip?

| People | Use |
| --- | --- |
| Need all of it, so nothing is hidden | `ana-list`, or text on the page |
| Need the details of one or two items from a longer list | `ana-accordion`. In a card with `variant="inline"`, straight on the page with `variant="card"` if an item has more than text |
| Want to know one small extra thing | `ana-toggletip` |

### Chip or badge?

| It is | Use |
| --- | --- |
| Something that someone chose, and can take out again, where you do not see the list it came from | `ana-chip` |
| A short status that nobody can press | `ana-badge` |

## Feedback

### Toast, banner or error?

| Someone needs to know | Use |
| --- | --- |
| That something small worked, and they can go on | `ana-toast` |
| Something about the whole page, and it stays true | `ana-banner` |
| What went wrong in a field | `error` on that field |

### Skeleton, spinner, loading or meter?

| Someone needs to know | Use |
| --- | --- |
| That a list, a text or a card is on its way | `ana-skeleton`, in the place of it, with the same `variant` |
| That something without a known shape is on its way, like a file that opens | `ana-spinner` |
| That their action is running | `loading` on the button |
| How big a part is of a whole | `ana-meter`. Never for loading |

## Overlays

### Modal, drawer or page?

| Someone | Use |
| --- | --- |
| Has to answer one question or do one short task before going on | `ana-modal` |
| Looks at details or does a task that belongs to the page behind it | `ana-drawer` |
| Does something with many steps, or needs to share the link | A page |

### Help text, tooltip or toggletip?

| The text is | Use |
| --- | --- |
| Something people need to do it right | `help` on the field, or text on the page |
| An extra that only some people want to know | `ana-toggletip` |
| The name of a button with only an icon, or a short hint about a control | `ana-tooltip` |
