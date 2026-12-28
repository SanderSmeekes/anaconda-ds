# Changelog

## 0.99.0

*28 December 2026, 17:46*

- **What you really get** is a new pattern, for options that each end with another amount, like money back or shop credit. The option shows what is left after a fee, and says why (decision 108).
- **Radio group** has a rule about it: `end` is the amount after everything that is added or taken off, and `help` says why.

## 0.98.0

*24 December 2026, 16:28*

- **Prototypes** are their own part of the menu, between Templates and Experiments. Commonroom as one site, Doormat, Money, Noor Mends and The Good Cut are there now. The case of Doormat is next to its pages (decision 107).
- **How it works** says how to choose between a template, a prototype and an experiment.
- **Home** is a new folder in Templates, with the two pages from the experiment with a bento. The page for a service is its own site now, Loose Threads, so nobody mixes it up with Noor Mends. The quotes have a normal text size.
- **Hiss or Kiss** is in About, because it is a tool and not an experiment. Its code is in `src/hiss-or-kiss`.
- Every page keeps its address, so old links still work. Only the text about Doormat has a new one.
- `npm run check` looks if everything is in the right part of the menu, and if a template does not use a prototype. It also checks the code of the prototypes.

## 0.97.0

*24 December 2026, 14:37*

- **The Good Cut:** the day and the time are in one card, the same as the first step at Noor Mends.

## 0.96.0

*24 December 2026, 13:58*

- **Noor Mends:** the two questions of the first step are in one card, so you see where the column starts and ends.

## 0.95.0

*24 December 2026, 13:54*

- **A task is in the middle of the page** and not at the left side: booking at Noor Mends and The Good Cut, splitting a bill, cancelling a subscription and asking Noor something. The checkout stays the same, because what you pay is next to it (decision 106).
- **Splitting a bill** shows the bill in one line below the title, and not in a card next to it.
- **New rule:** the column of a task is in the middle of the page. It is in `CLAUDE.md`.

## 0.94.0

*24 December 2026, 13:28*

- **Bento** is a new component, `ana-bento`: a grid of cards in different sizes, for the first look at a site. You choose where the large card is with `layout`, and add three to eight cards. The grid gives each one its size, so there is never a hole (decision 104).
- **Card** has the slot `media-end`, for a drawing at the bottom that fills the space that is left.
- **Text** has a new size, `4xl` of 72, for one big number. Its classes are `ana-text-4xl-semibold` and `ana-text-4xl-regular` (decision 105).
- **The two sites in the experiment** use the component now. The drawings stay in the experiment.
- **Fixed:** in Glossy, a card that is one link had a glow around its title when it had the focus. Now the glow is around the card.
- `npm run check` also looks for holes in every layout of the bento.

## 0.93.0

*24 December 2026, 13:14*

- **Bento** is a new experiment: a grid of tiles in four sizes, where every tile shows its own subject. You see it on two sites with another job, one to read and one for a service. It is not a component. It is there to find out if the system needs it.

## 0.92.0

*24 December 2026, 13:11*

- **New rule:** something only goes in Anaconda if a completely different site would need it too. If only one project needs it, it stays in that project or is left out. The rule is in `CLAUDE.md`.

## 0.91.0

*24 December 2026, 12:58*

- **Sidebar** is a new component, `ana-sidebar`, for a site with more pages than fit in the header. It stays next to the page, and its links can be in groups. On a small screen it is a bar with a menu (decision 103). The parts are `ana-sidebar-group` and `ana-sidebar-item`.
- **Portfolio** is a new site in the templates: Sam Bakker, an illustrator who shows their work. It has a page with all work, a page for each project, and a page about Sam. A button with a moon or a sun in the sidebar changes between light and dark.
- **Icons:** `dark`, `light` and `menu`.
- **Fixed:** a project that installs Anaconda could not build, because `morphicons`, which `ana-icon` uses, was only installed for working on Anaconda itself.

## 0.90.0

*24 December 2026, 11:56*

- **Prompt** is a new component, `ana-prompt`: where someone types a message and sends it right away, like a question for an assistant or a comment. It grows with the text, sends with Enter, and its button is Stop while something is running (decision 102). It is the first part of [#70](https://github.com/SanderSmeekes/anaconda-ds/issues/70) in the system.
- **Icons:** `send` and `stop`.

## 0.89.0

*24 December 2026, 11:35*

- **The words inside the components are in English and Dutch.** They follow the `lang` of the page, also when it changes while the page is open. Dates, amounts and lists do the same (decision 101).
- **You can add a language** with `addLanguage`.
- **Storybook** has the language in the toolbar.
- `npm run check` finds a fixed word in a component.
- **Fixed:** the keyboard test of the file upload failed about half of the time, because the test listened too late. The component was fine.
- **Changed:** `label` of `ana-breadcrumb`, `all` of `ana-filter` and `action` of `ana-embed` are empty by default. You see the same words as before.
- Noor Mends is all in Dutch now, if you choose Dutch.

## 0.88.0

*24 December 2026, 11:23*

- **Noor Mends** is a new site in the templates: someone who repairs sweaters, socks and other knitted things. You see the prices, book a repair in four steps, and get a report. It is in English and Dutch.
- **Fixed:** a page can take away an `ana-file-upload` again. It had its own `remove`, in the place of the one from the browser, so the page stopped with an error.
- The words inside the components are only in English. You see that now on a page in Dutch (decision 100).

## 0.87.0

*24 December 2026, 11:04*

- **Meet Blep,** the snake in the experiment with an agent. A snake smells with its tongue, so when Blep looks for something, its tongue goes in and out.
- The assistant is a panel next to the page, and every few words fade in. The proposal says so now.

## 0.86.0

*24 December 2026, 10:51*

- **Patterns** have their own place in the menu, with an example that works for each one. The question for each thing that you choose is a pattern now, and not an example of the checkbox group.
- **Prototypes** are a folder in Experiments. Their address stays the same.
- **An experiment: a talk with an agent.** You can try it, look at every part on its own, and read the proposal. Nothing of it is in the system yet ([#70](https://github.com/SanderSmeekes/anaconda-ds/issues/70)).

## 0.85.0

*24 December 2026, 00:23*

A new Claude built a page to send something back, with only our docs. This is what it could not find, or found in two ways ([#71](https://github.com/SanderSmeekes/anaconda-ds/issues/71)).

- **Checkbox and checkbox group** have `variant="card"`, with a picture and a price.
- **While a page sends something, nothing else on it works.** In the checkout you could press "Change" while it was paying, and then the payment stopped without a message.
- **Making a page** is a new page in the docs: what the example pages share, which header to use, the layout classes, and which day it is.
- **Patterns** has a new one: choose a few things, and say something about each.
- The docs say when "Change" is a link and when it is a button, how to call a step, and how to show what someone still has to do.
- In a high row of a list, the picture stays next to the first two lines.
- A text area starts with three lines and not five. It still grows.

## 0.84.5

*23 December 2026, 23:16*

- Every token has one name in the docs, the one from the CSS, like `--ana-color-action-primary-default`. The page Tokens used two ways to write it, and an AI gave three different answers to the same question.
- On the plain pages, a component is always called by its own name, like `ana-badge`.

## 0.84.4

*23 December 2026, 22:26*

- On the plain pages, "use this one instead", "do not combine" and "how it is checked" are sentences and not tables. An AI can quote a sentence by itself. In Storybook the tables stay, because people scan those faster.

## 0.84.3

*23 December 2026, 22:05*

- Tokens says which ones are primitive and which ones are semantic, that the theme is in between, and why there are no component tokens. Every table says its layer.
- New example: [From primitive to component](https://sandersmeekes.github.io/anaconda-ds/?path=/story/foundations-token-examples--layers), with four real rows that change with the theme and the mode.

## 0.84.2

*23 December 2026, 21:23*

- The files that Storybook writes for an AI have the whole text now. Before, a guide like Tokens was only three lines of code in there, and a component had no rules and no keys.
- Component pages say what you cannot combine, like `required` and `optional` on one field.
- The page Tokens links to the token files, and every component page to the same facts as data.
- The plain pages say for each kind of rule how it is checked: by a script, or by hand.

## 0.84.1

*23 December 2026, 20:25*

- Every component page starts with "When to use it" and "When to use another one", before how it works. A test with an AI could not find this quickly.
- Link and Prose say that they are a class and not an element. In that test, the AI gave the link three different names.
- The plain pages of Link and Prose have a title.

## 0.84.0

*23 December 2026, 20:11*

**For AI**

- All docs are also plain pages now, on [docs](https://sandersmeekes.github.io/anaconda-ds/docs/). They work without JavaScript, so an AI or a search engine can read them. The list for an AI is `llms.txt`.
- New page: Patterns. How components work together in a task with steps, when someone changes a choice, and after they save.
- Components that look like each other name each other, with one sentence about when to use the other one. `npm run check` looks if both sides say it.
- Every component page shows on which pages and blocks it is used. A script finds that in the code.
- The app header, avatar, badge and checkbox have rules now.

**Components and pages**

- `ana-stepper` has `can-go-back`: people can press a step that is done. The checkout, booking a hairdresser and splitting a bill use it.
- Someone who is logged in does not see the step Contact in the checkout anymore, because they never had it.
- The page All components has all of them, in the same folders as the menu.
- The select, the toggletip and the tooltip are on real pages now: the time zone in the settings, the limits of a card, and the buttons with only an icon.
- `ana-tooltip` does not repeat the name of a button to a screen reader.
- In the prototype: Change plan works, someone with a new account is in the team, and the back button of the browser moves the focus to the title.
- The name of the button with your account starts with your initials if you see those, for people who talk to their computer.

**Tests**

- New test: `npm run test:accessibility` looks at every example with axe, in light and dark, before every publish.

## 0.83.0

*23 December 2026, 19:00*

- Hiss or Kiss shows one page in two versions now, next to each other. You swipe to the one you like: that one gets the Kiss, and the other one gets the Hiss. On a phone you tap to see the other one.
- 15 new cards about choices that almost every site has to make, on real pages. The old open cards are gone, because they were too small and too vague.
- Three new rules from the answers: what you choose from a list stays in its place, filters stay on one line on a phone, and a row of pictures shows a part of the next one.
- `ana-filter` stays on one line on a phone. You push it aside, and it fades out where there is more.
- A long email address in an `ana-list-item` breaks, so the row never gets wider than its card.
- In Money, the people you add to a bill stay in the list, and the button says Added.

## 0.82.0

*23 December 2026, 18:29*

- New component: `ana-facts`, a few facts about one thing, with the name on the left and the fact on the right. Eight pages made these rows by themselves. Now they all use this one.
- New component: `ana-checkbox-group`, one question where people can choose more than one answer. With `required`, one is enough.
- The radio group has a third look, `tile`: small cards next to each other, for a day, a time or a size.
- The stepper starts on the same line as the title below it. The name is next to its circle, and all lines are as long as each other.
- New example site: The Good Cut, where you book a hairdresser. A new AI built the first version with only our docs, as a test. After that we changed the layout.
- All cards on a page have the same space between them.
- New in the docs: which look to use for one choice, when to use one card or more cards, and everything that a new page needs. These answer what was not clear in the AI test.
- `npm run check` also looks if the folders in Storybook are the same as in the docs.

## 0.81.0

*23 December 2026, 16:48*

- On a phone, the button that finishes what you are doing fills the line and is 44 high, like "Add to cart". A button that starts something stays small.
- `ana-button-group`, `ana-modal` and `ana-drawer` do this by themselves. A group can also hold an `ana-quantity`.
- New token: `size.control-lg`.
- All forms use the group, so on a large screen their buttons have the same width too.

## 0.80.0

*23 December 2026, 16:35*

- New prototype: Doormat, all your parcels in one place. You see what you have to do today, show the code, ask a friend, change the delivery, and solve it when you are too late.
- A page about the case: the problem, the idea, the words, what we do not know yet, and tasks for a test.

## 0.79.7

*23 December 2026, 15:49*

- Mia, Sam, Robin and Noor have a photo on the example pages and in the blocks: drawings, in one style. Other people still show their initials.

## 0.79.6

*23 December 2026, 13:55*

- The avatar has a nicer example photo: a drawing of a person with a face, and not only a shape.

## 0.79.5

*23 December 2026, 13:41*

- Fixed: the search in the header opened with a missing edge, a broken focus ring, and the cross on top of the icon. Now the bar grows out of the icon.
- The type scale looks like the other token examples.

## 0.79.4

*23 December 2026, 13:29*

- The token examples show what a token does now, and not a list of small squares: text as text, a border as a border, a button as a button, in light and dark next to each other.
- On the page Motion, one button plays everything at the same time.

## 0.79.3

*23 December 2026, 13:17*

- Hiss or Kiss has one mode now. The table had the opposite mode of the cards, and that looked like two pages. The table is grey, and the card has an edge all around, like a playing card.
- The dots above the cards are gone. You see what the card is about, and "Card 1 of 5".
- The question is "Is this right for the design system?".

## 0.79.2

*23 December 2026, 13:07*

- Start here: "What is where" and "Things to try" are tables now, and the steps that we already did are gone.
- The docs say fewer things twice. Fixed: which card to use, and what the text size `2xl` is for.
- A decision that was replaced later says so in its title.

## 0.79.1

*23 December 2026, 12:22*

- The columns of the tables in the texts are in the same place in every table, so you can look straight down the page.
- Fixed: in dark mode, a piece of code and the top row of a table had the colour of the page. They use the new token `color.surface.muted`.

## 0.79.0

*23 December 2026, 12:12*

- Every table has the same look now, with lines between the columns. `ana-table` MUST NOT be in a card anymore. Decision 84.
- `ana-carousel` has `variant="gallery"`: one large picture with small ones below it. The page of a product uses it.
- In a row, the picture that is cut off fades out.
- The stories have a better order and clearer names. The addresses are the same.
- A project has photos, people and comments. Approving and publishing are gone.
- New experiment: hold to delete, inside a window that says what you lose.

## 0.78.0

*23 December 2026, 11:55*

- The menu in Storybook is tidied up. Blocks and templates have the same folders now: Log in, Content, Shop, Projects, People, Account, Money and Feedback. Decision 83.
- "Which component?" is a page by itself.
- The explanation of Hiss or Kiss is next to the game, and All components is on top of the components.
- Removed: the pages to review something in a project. You approve something on its card again.

## 0.77.1

*22 December 2026, 22:53*

- Fixed: in the high contrast mode of Windows you can see again what is on, chosen or done. Buttons and everything that floats have a line around them. Decision 82.
- Fixed: `<fieldset disabled>` now turns off all our fields and buttons in it.
- Fixed: from right to left, the switch stays in its track, arrows point the right way, and the tabs and the search open to the right side.
- The toolbar in Storybook has a button to look at a component from right to left.
- New test: `npm run test:high-contrast`.

## 0.77.0

*22 December 2026, 21:39*

- New template: review something in a project. You see the old and the new version next to each other, and you approve it or ask for a change. Decision 81.
- In a text you see what went out and what came in.
- The cards in a project open that page. They do not have an Approve button anymore.

## 0.76.0

*22 December 2026, 20:43*

- New templates: make an account, three short questions, and the first page of someone new. Decision 80.
- New templates: all notifications, and "Forgot your password?".
- In the prototype you can make your own account. Your name and photo are then in the header, in projects and in comments.
- A new name in the account settings also changes in the header.
- When a page in the prototype opens, the title in a card gets the focus too.
- Two experiments: hold to confirm, and a link with a line like a string.

## 0.75.0

*22 December 2026, 20:28*

- New: `ana-carousel`, a row of pictures with dots that move like a worm. The page of a product uses it. Decision 79.
- New: `ana-embed`, for a map, a video or a post from another site. It only loads after someone presses the button.
- `ana-text-field` has the type `date`, with `min` and `max`.
- "Create project" works. A new project starts empty, and you can drop photos in it.
- The overview of stories has a button to show more, and the story about the boat is written.
- An arrow in a button moves a bit to where it takes you.
- Hiss or Kiss has two new rounds, about the checkout and about pictures.

## 0.74.0

*22 December 2026, 20:21*

- New: `ana-quantity`, for how many of something. The cart and the page of a product use it. Decision 78.
- `ana-text-field` checks if an `email` is complete, and has `min-length` for a password. Pages do not need their own check anymore.
- On a phone, the checkout has your order at the top, with the total always in view.

## 0.73.0

*22 December 2026, 19:36*

- New: `ana-file-upload`, to add photos and documents to a form. It opens for a file, swallows it, and gives back a file it cannot use. Decision 77.
- "Change photo" in the account settings works. After Save, the photo is in the header too.
- A new photo in `ana-avatar` grows out of the middle of the old one.
- New icon: `file`.

## 0.72.0

*22 December 2026, 19:14*

- A limit is a slider that counts right away, and bars below each other keep their order. Both are rules from Hiss or Kiss, and the money app follows them. Decision 76.
- Every card of Hiss or Kiss says where you are and what you want.

## 0.71.0

*22 December 2026, 19:05*

- `optional` on `ana-text-field`, `ana-text-area` and `ana-select`: it says "Optional" above a field that people can skip. Decision 73.
- `done` and `done-label` on `ana-button`: it says "Saved" for three seconds, without a jump. The account settings use it. Decision 74.
- Hiss or Kiss: the answers of two rounds are rules now. The game shows the questions of a round, explains itself, has a page with all rules, and says which questions are clear. The cards are smaller, and there are five new rounds.
- New tokens for the width of a page: `size.page`, `size.page-text` and `size.page-small`. Decision 75.
- The round part of `ana-switch` gets longer while you hold it.
- The changelog has a time.

## 0.70.0

*22 December 2026, 18:49*

- Fixed: you could not take the round part of `ana-slider` and move it. Pressing on the line did work.
- `ana-slider` looks like a long `ana-switch`. Decision 70.
- New: `ana-spinner`, for a wait without a shape. The button uses the same ring. Decision 71.
- `ana-amount-field` is gone. Use `ana-text-field` with `type="amount"` and `currency`. Decision 72.
- The folders in Storybook are better: Actions, Forms, Navigation, Data, Content, Feedback and Overlays. Every folder has one question that decides what is in it. Decision 69.

## 0.69.0

*22 December 2026, 16:58*

- The parts of the site are in the middle of `ana-app-header`, and the icons have more space. The search is an icon, and its field opens over the header, so nothing moves. Decision 65.
- Every page of the templates has the same background. Stories, products, the cart and the results of a search are in cards. Decision 66.
- `ana-filter` is calmer: a first option "All", no icons, and a dark option if it is on. New property: `all`. Decision 67.
- `ana-slider` slides to where you press, shows that you have it, and has the same label as other fields. A form that you reset brings back the number it started with.
- `ana-meter` grows when you see it for the first time.
- `ana-skeleton` has a soft light, and can look like a list, a text or a card. New property: `variant`. Decision 68.
- `ana-chip` is flat, because the chip itself is not a button.
- Components have six folders in Storybook. All links still work. Decision 69.
- Fixed: the pages with text in Storybook stayed light in dark mode, so tables and code were hard to read. They follow the theme and the mode now.

## 0.68.0

*22 December 2026, 16:01*

- The money app has the bell with a number in its header too, in place of a button with text.
- New component: `ana-nav-icon`, an icon in the header that can have a number. The templates use it for the cart and the notifications. New icon: `cart`. Decision 63.
- In the header, the search is in the middle on a large screen. The part you are in has a line below it, like an open tab, and not a grey shape.
- A card that is a link has no line below its title anymore. The picture moves a little. Decision 64.
- Shop looks like a shop: the drawings are prints, cards and notebooks now, and every product has its own page.
- Project overview has pictures and starts with what waits for you. Project detail shows a picture of everything you review.
- Fixed: pressing an option of `ana-radio-group` did nothing if the first option was behind the header.
- Article overview has no big first story anymore. The news is next to the stories.

## 0.67.0

*22 December 2026, 15:48*

- New template: Money, an app for your own money and for bills you share. You split a bill in three steps, manage your cards, and read your notifications in a drawer.
- New component: `ana-meter`, a bar that shows how big a part is of a whole. Decision 59.
- New component: `ana-slider`, to choose a number that has to be about right, like a limit. Decision 60.
- New component: `ana-chip`, something you chose with a cross to take it out. Decision 61.
- New component: `ana-skeleton`, grey shapes in the place of a list that is on its way. Decision 62.
- `ana-accordion-item` has the slots `start` and `end`, for an icon, an amount or a badge.
- Hiss or Kiss has two new rounds, about loading, choosing people, limits and the order of bars.
- New icons: `bank`, `bills`, `card`, `entertainment`, `food`, `security` and `travel`.

## 0.66.0

*22 December 2026, 15:45*

- New component: `ana-amount-field`, for an amount of money, with the sign of the currency and the number keys on a phone. Decision 58.

## 0.65.0

*22 December 2026, 15:32*

- **Prototype:** all templates as one site that you can walk through, with tasks for a test with people. Decision 57.
- `ana-app-header` has a slot `links` for the main parts of the site, with the new `ana-nav-item`. On a phone they are on their own row.
- New template: Shop. You add something, and see it in the cart.
- The project templates are called Project overview and Project detail.
- The cart has the same background as the rest of the checkout.
- The login card is closer to the header on a high screen, and logging in takes you to the stories.

## 0.64.0

*22 December 2026, 15:00*

- New component: `ana-filter`, small buttons that you turn on and off to see fewer things in a list. Decision 56.
- Article overview and the search results use it. On the article overview, it takes the place of the tabs.
- New template: Project. You review pages, publish, and see every step in a timeline. The buttons on the page Projects open it.

## 0.63.0

*22 December 2026, 14:41*

- New component: `ana-toast`, a short message that something worked, with room for "Undo". Decision 54.
- New component: `ana-table`, with `ana-table-sort` for a column you can sort by. On a phone, every row is a small block. Decision 55.
- New template: People and roles. It uses the table, the menu, the modal and the toast.
- New icon: `sort`.

## 0.62.0

*22 December 2026, 14:22*

- New component: `ana-timeline`, for things that happened one after the other. Decision 53.
- The page with all stories is called Article overview in the templates, and Short news is a timeline there.

## 0.61.0

*22 December 2026, 14:15*

- New component: `ana-menu`, a button that opens a short list of links and buttons. Decision 52.
- `ana-app-header` has a slot `account` for it. In the templates, the avatar opens your settings and a way to log out.
- New icons: `more` and `leave`.
- The rows of a list have more space between them.
- In Figma, the glow of Glossy is softer.

## 0.60.0

*22 December 2026, 14:00*

- The focus ring is written once now, in `focus-styles.js`, with a token for the space around a part. Decision 51.
- In Figma, the corners of the focus ring run parallel to the part inside it. The light of the button does not fall on the ring anymore.
- The light on a button is only at the top and the bottom, so the sides are sharp.

## 0.59.0

*22 December 2026, 13:55*

- The theme Glossy is in Figma, with all the light and the glass.
- The docs are easier to read. Tables are as wide as the page and scroll on a phone, and text has a good length.
- The blocks for feedback show a real situation: First time, Nothing found, Not saved and Invite sent. Decision 50.
- New blocks: Team, Comments, Delete account, Cart and Choose an address. Project shows more.
- Checkout: the steps are in cards again, with shorter fields, and without a breadcrumb. You change your order in a drawer.
- The line around an option card does not slide anymore. In an accordion, the text comes down with the panel.

## 0.58.0

*22 December 2026, 13:31*

- **Glossy is the default theme.** The first theme is now called Basic, so `data-theme="anaconda"` is `data-theme="basic"`. Decision 49.
- New component: `ana-breadcrumb`. It is also on Cancel subscription and Article. Decision 47.
- The line below a tab and the line around an option slide to the next one. Decision 48.
- The checkout has fewer cards, starts with only your email address, and you change your order in a modal.
- The stepper is flat again, without shadows.
- The icon in a small button with only an icon is in the middle now. It was almost 3 pixels too far to the right.

## 0.57.0

*22 December 2026, 13:16*

- New templates: [Checkout](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-checkout--cart). One flow with a cart, an account or guest, an address, the delivery, the payment and a thank you page.
- `ana-radio-group` has a `variant="card"`, and `ana-radio` has `end`, for a short text like a price. Decision 46.
- New icon: `less`.

## 0.56.0

*22 December 2026, 12:46*

- The search looks like a field in a form, only round. The results are a panel below it, with the same width. Decision 44.
- The line of a link fades when you hover. It does not jump to a thicker line anymore.
- Glossy has its own font, Figtree, and only the header is glass. Cards are solid. Decision 45.
- A button in Glossy does not get smaller when you press it, because the text moved a little. The light goes away instead.
- In Glossy, steps to come are a small dent, and a focus ring has soft light around it.
- New page [Themes](https://sandersmeekes.github.io/anaconda-ds/?path=/docs/foundations-themes--docs), with the known issues of each theme.

## 0.55.0

*22 December 2026, 12:11*

- The pages in Glossy have a plain background again. Only the log in page has a soft colour. Decision 43.
- The header stays at the top in the example pages, so in Glossy you see the page move below the glass.
- The header is simpler: only the avatar and not the name next to it, and the example pages do not show where you are.
- The search bar answers when you hover, gets the colour of a field when you type, and is now one shape with its results.
- More parts have light in Glossy: the banner, badge, avatar, tooltip, tabs and stepper.
- The examples of the card, media and search have a neutral picture.

## 0.54.1

*22 December 2026, 11:57*

- Figma has the pages Log in and Cancel subscription, and the card Your plan in the account settings.
- The docs of the button show `icon-only` once.

## 0.54.0

*22 December 2026, 11:56*

- New theme Glossy, with glass, light and a soft shadow in the colour of a button. Choose it in the toolbar. Decision 41.
- New tokens `color.gloss`, and the class `ana-backdrop` for the background of a page.
- New `npm run test:contrast`. It measures the contrast of text on the real pixels, in every theme and mode.
- Cancelling a subscription is a part of the account settings, with a new card Your plan. Decision 42.
- The log in page has the header of Commonroom.
- The experiment Gloss is gone, because it is a theme now.

## 0.53.0

*22 December 2026, 11:36*

- The examples of components and blocks are in the middle, on their own page and in the docs.
- Everything is in Figma now: the look, the accordion, tabs, stepper, search and media, and the templates Stories, Article and Search results.
- The first example of `ana-icon` was empty, and shows an icon again.
- New experiment: Gloss.

## 0.52.0

*22 December 2026, 11:17*

- Templates have folders: Account, Content and Projects. Decision 40.
- New template Search results. Type in the header of any page of Commonroom and press Enter.
- `ana-app-header` has an `href`, so the logo and the name go to the start page.
- Every control in Storybook works now, like `variant` on the card. The new `npm run test:controls` checks this.
- The logo of Commonroom is sharp at a small size.
- The token tables have columns of the same width, and show the colours.
- The page Foundations, Themes is gone. Change the theme in the toolbar.

## 0.51.0

*22 December 2026, 11:07*

- `ana-card` has a `variant`. Use `plain` for a card without a frame, like a story. Decision 39.
- New class `ana-link-card`, for the link in the title of a card. You can then press the whole card.
- `ana-app-header` has a slot `logo`. The example pages have a placeholder logo from [Logoipsum](https://logoipsum.com/).
- The story cards in the blocks and in the template Stories have no frame.
- On a phone, the icon and the text of the search move together when it opens.

## 0.50.0

*22 December 2026, 11:03*

- New components `ana-search` and `ana-search-result`, to find something while you type. They are only in code for now. Decision 38.
- `ana-app-header` has a slot `search`. On a phone the search is an icon, and it opens over the header.
- The template Stories has a search in the header.
- New tokens `shadow.floating`, `motion.easing.spring` and `motion.duration.spring`.
- Muted text is a bit darker in Fern and Bubble.

## 0.49.1

*22 December 2026, 10:56*

- A card has less space inside only on a phone, and not in a row on a large screen. Decision 37.
- More space above the buttons of a card, between the parts of the block Pricing, and between cards in a row.

## 0.49.0

*22 December 2026, 10:53*

- New template Stories, with an overview of stories and one article to read.
- New component `ana-media`, for an image or a video with a caption. It is only in code for now. Decision 36.
- New class `ana-prose`, for long text.
- Four new drawings and a short video, for the examples.

## 0.48.0

*22 December 2026, 10:51*

- **The theme Anaconda has a new look:** black for the main button, blue only for what is chosen, softer greys, a bigger title, and a soft shadow under a card. Decision 35. Figma still has the old look.
- New tokens `color.selected`, `theme.main`, `font.letter-spacing` and `shadow.raised`.
- Text has finer settings: better pairs of letters, no fake bold, titles with lines of the same length, and no lonely word at the end.
- The parts of `ana-stepper` are connected now, with the names in the middle below the circles.
- The experiment "Anaconda looks" is gone, because the choice is made.

## 0.47.0

*22 December 2026, 10:40*

- New components `ana-stepper` and `ana-step`, for a task with a few steps. Horizontal or vertical, and on a phone it becomes a short line. They are only in code for now. Decision 34.
- New experiment "Anaconda looks": the theme as it is now, next to three other looks. Nothing in the theme changed.

## 0.46.0

*22 December 2026, 10:26*

- New components `ana-tabs` and `ana-tab`. If the tabs do not fit, the row fades out and gets a button to scroll. They are only in code for now, and a first proposal. Decision 33.
- New icons `back`, `next` and `collapse`. They are only in code for now.
- The arrow of `ana-accordion` is a morphing icon now, `open` and `collapse`.
- "How it works" explains when to use tabs.

## 0.45.0

*22 December 2026, 10:16*

- New components `ana-accordion` and `ana-accordion-item`, for titles that open to show more. The variant is `inline` or `card`, and more than one item can be open. They are only in code for now. Decision 32.
- "How it works" explains when to use a list, an accordion or a toggletip.

## 0.44.0

*22 December 2026, 10:07*

- **Changed:** `ana-icon` uses `icon` instead of `name`, and `ana-avatar` uses `label` instead of `name`. `name` is only for forms now. Decision 30.
- New slot `end` on `ana-card`, for one badge or one small button next to the title. The Projects template and the block Pricing use it.
- A card under 360 pixels has 16 pixels of space inside instead of 24. In Figma it is the variant `width`. Decision 31.
- "Still open" on the page Component API is empty: every point has an answer.
- The warning sign next to the code of blocks and links is gone. It only said that they are not a component.

## 0.43.0

*22 December 2026, 07:00*

- Every component is in Figma now. New in Figma: `ana-list`, `ana-list-item`, `ana-divider`, `ana-banner`, `ana-select`, `ana-text-area`, `ana-tooltip`, `ana-toggletip`, `ana-button-group`, `ana-modal`, `ana-drawer`, and the variant `text` of `ana-button`. Each has a page, a review in every theme and mode, and a spec.
- The Figma templates Account settings use `ana-list-item`, `ana-list` and `ana-divider` instead of loose rectangles.
- New block Order summary, in the folder Commerce, in Storybook and in Figma.
- New size `lg` on `ana-avatar`, with the token `size-avatar-lg`. Decision 28.
- An `ana-list-item` without something at the start or the end has no gap there anymore.
- New token `radius-tall`, for a banner and a text area. They used a `min()` before, which Figma cannot copy. Decision 29.

## 0.42.0

*21 December 2026, 22:59*

- New components `ana-list` and `ana-list-item`, for rows with a line between them. They are only in code for now.
- New class `ana-divider`, for a loose line.
- The template Commonroom uses them, and has no lines of its own anymore. Decision 27 has the reasons.

## 0.41.0

*21 December 2026, 22:50*

- New component `ana-select`, for one option from a long list. It is the select of the browser with our look, and has the same label, help, error and `required` as `ana-text-field`. It is only in code for now.
- "How it works" explains when to use a radio group or a select.

## 0.40.0

*21 December 2026, 22:45*

- `required` on `ana-text-field`, `ana-text-area`, `ana-checkbox` and `ana-radio-group`. An empty field stops the form, the error shows below it, and the first wrong field gets the focus. Decision 26 has the details.
- A new round in "Hiss or Kiss": which fields you must fill in, and how you know it worked.

## 0.39.0

*21 December 2026, 21:55*

- Rules from the second round of Hiss or Kiss: ending something asks first too, Undo MAY come after that, and a form in a modal or a drawer SHOULD have at most three fields. Decision 25 has the reasons.
- The template "Cancel subscription" asks first now.
- All cards of Hiss or Kiss have a rule now, so there is no new round yet.

## 0.38.0

*21 December 2026, 20:30*

- New blocks in Feedback: Problem, Success and No results. In Figma too.

## 0.37.1

*21 December 2026, 20:19*

- "Copy code" on a block gives only the HTML, so you can paste it right away. There was some JavaScript around it.

## 0.37.0

*21 December 2026, 20:16*

- New: blocks. Components filled in for one job, in six folders: Commerce, Content, People, Settings, Projects and Feedback. They replace the recipes, which are all in these folders now. In Figma too.
- New blocks: Pricing, Article and Articles.
- `ana-card` can have an image at the top, in the slot `media`. In a row of cards, the buttons are on one line.
- `npm run check` finds a block without a link to Figma, or in a folder that does not exist.

## 0.36.0

*21 December 2026, 19:26*

- After you swipe in "Hiss or Kiss", it shows if your answer fits a rule you made before, or goes against it.
- You can always skip the reason.

## 0.35.0

*21 December 2026, 17:07*

- Five rules from the first answers in "Hiss or Kiss": about deleting, errors, disabled buttons, primary buttons and messages. Decision 23 has the reasons.
- "Hiss or Kiss" has a new round of five cards. You can play the settled cards again, and it shows what you answer differently.
- You can skip the reason for a Kiss.
- `npm run exam` tests if an agent makes the same choices.
- New page "Hiss or Kiss" under About, that explains how answers become rules.

## 0.34.1

*21 December 2026, 16:58*

- "Hiss or Kiss" has 3 rounds of 5 cards. A round has two whole questions, so you can save it and make rules of it right away.

## 0.34.0

*21 December 2026, 16:53*

- "Hiss or Kiss" always asks why, after you swipe. An answer without a reason does not count.
- Its answers can go to GitHub, as an issue that is already filled in.
- The cards stand out more, because the background has the opposite mode. It gets darker while you drag.
- Scrolling in a card is smooth.

## 0.33.1

*21 December 2026, 16:41*

- "Hiss or Kiss" has a field on every card to say why, and one at the end for what is missing.

## 0.33.0

*21 December 2026, 16:33*

- New experiment "Hiss or Kiss". You swipe through 15 situations with real components, and copy your answers to make rules of them.
- Fixed in `ana-modal` and `ana-drawer`: a long form no longer disappears behind the buttons, and there is no black ring if it is open from the start.

## 0.32.0

*21 December 2026, 16:23*

- New class `ana-link` for links, with its own page in Storybook.
- Renamed: the variant `link` of `ana-button` is now `text`, because it does something and does not go anywhere.
- "Forgot your password?" on the log-in page is now a link. It was a button.
- `npm run check` finds a link without the class or without an `href`.

## 0.31.0

*21 December 2026, 16:17*

- `ana-button` has the variant `link`, for an action that belongs to a message. It takes the colour of the text around it.
- A button in `ana-banner` is now a `link`. On a phone, it goes below the text.

## 0.30.0

*21 December 2026, 16:12*

- New component `ana-text-area`, for a few lines of text. It grows with the text. It replaces `multiline` on `ana-text-field`, which is gone.
- The template "Cancel subscription" shows only what is true. If you take the offer, you cannot cancel anymore on the same page. The focus goes to the new title.
- `ana-banner` is less round in the theme Bubble, so the text fits when it takes a few lines.
- `CLAUDE.md` has new rules: say what you leave out, keep the focus in a logical place, and never let a page contradict itself.
- `npm run check` finds a wrong number of components or themes in `README.md`, and a component that is missing in `docs/figma.md`.
- `custom-elements.json` always has the same order, so a change is easier to read.

## 0.29.0

*21 December 2026, 16:00*

- New component `ana-banner`, with `tone` and a slot for buttons. It is a `draft`.
- `ana-text-field` has `multiline`, for a long answer. Enter then starts a new line.
- New template "Cancel subscription", with the plan, a choice about emails, a question why someone leaves, and an offer.

## 0.28.0

*21 December 2026, 15:51*

- `CLAUDE.md` starts with the 10 most important rules, and says MUST, MUST NOT or SHOULD.
- A component can have its own rules, with `@rule` in its comment. You see them under Rules on its page in Storybook.
- The instructions for Figma are now in `docs/figma.md`.
- The icon in the browser tab is now the head of the new snake.

## 0.27.1

*21 December 2026, 15:45*

- On a screen smaller than 600 pixels, `ana-drawer` comes from the bottom. It is as high as its content, and the page stays visible above it.
- The pictures of the logo have a new file name, so browsers do not show the old one.

## 0.27.0

*21 December 2026, 15:42*

- New page "Component API" in Storybook, with the choices about properties, slots and events, and what is still open.
- `npm run check` finds a mistake in the table of property names on that page.

## 0.26.1

*21 December 2026, 15:38*

- The logo is no longer on the "Start here" page. You still see it in the sidebar and on GitHub.
- The logo is now a snake with its mouth open, without a background. The blue version stays in the browser tab, because it is easier to see when it is small.

## 0.26.0

*21 December 2026, 15:35*

- Added `ana-modal` and `ana-drawer`. They are only in code for now.
- Added the tokens `color.surface.backdrop` and `opacity.backdrop`, for the dark layer over the page.
- Anaconda has a logo. You see it in Storybook, in the browser tab and on GitHub.
- "How it works" explains when to use a modal, a drawer or a page.

## 0.25.0

*21 December 2026, 15:27*

- `ana-toggletip` has the property `icon`, with `add` or `info`.

## 0.24.1

*21 December 2026, 15:23*

- Decision 19 explains why the toggletip has a plus, and what to test before you use it in a real product.

## 0.24.0

*21 December 2026, 15:16*

- Added `ana-toggletip`. The plus opens a short text and changes into a cross. It is only in code for now.
- "How it works" explains when to use help text, a tooltip or a toggletip.

## 0.23.0

*21 December 2026, 15:12*

- `ana-icon` changes shape between `show` and `hide`, and between `add` and `close`. The password field and every button with an icon use it by themselves.

## 0.22.0

*21 December 2026, 15:04*

- The icons, `ana-checkbox`, `ana-radio-group`, the icon in a button and the show password button are in Figma, with specs.
- Added an experiment with [Morphicons](https://www.morphicons.com), where one icon changes into another.

## 0.21.0

*21 December 2026, 14:59*

- Added `ana-icon`, with 15 icons from Lucide.
- `ana-button` can show an icon, with `icon` and `icon-only`.
- A password field has a button to show what you typed.
- `npm run check` finds icons that do not exist.

## 0.20.0

*21 December 2026, 14:54*

- Added `ana-checkbox` and `ana-radio-group`. They are only in code for now.
- "How it works" explains when to use a switch, a checkbox or a radio.

## 0.19.0

*21 December 2026, 14:48*

- `ana-button` has the variant `critical`, for deleting something.
- `ana-badge` has the tone `warning`.
- The App header in Figma is now called `ana-app-header`, with the property names from the code. It has its own page and a spec.
- Added the spaces `12` and `16`, 48 and 64 pixels, for the space between parts of a page.

## 0.18.0

*21 December 2026, 14:44*

- Added `ana-app-header`, made after the App header in Figma. The Commonroom pages use it.

## 0.17.1

*21 December 2026, 14:42*

- The pages about the system are in one group in Storybook, called About.

## 0.17.0

*21 December 2026, 14:35*

- Changed: controls are smaller. A button and a field are 36 pixels high instead of 44, and a small button is 28. The text of a button is 14.
- `ana-switch` has the property `placement`. With `end`, the switch is on the right side of the row.
- The Commonroom pages moved from Experiments to Templates. They replace the simple Projects page.

## 0.16.0

*21 December 2026, 14:29*

- Changed the Commonroom experiment: the save button is in the Profile card, the text that said nothing new is gone, and the project cards show who works on it and when it changed.
- Removed version 2 of the experiment.

## 0.15.1

*21 December 2026, 14:25*

- Each experiment has one story per page. Choose Mobile, Tablet or Desktop in the toolbar.

## 0.15.0

*21 December 2026, 14:23*

- Added a second version of the Commonroom experiment, without cards. Each page has one loud part, and the rest is quiet.

## 0.14.0

*21 December 2026, 14:16*

- Added the first experiment: two pages of an app called Commonroom, for desktop, tablet and mobile. They are not finished, so do not copy them.

## 0.13.0

*21 December 2026, 13:58*

- `ana-switch` has a `help` text.
- Added the size `3xl`, 28 pixels, for the title of a page. `2xl` is now for the title of a part of a page.
- Added the page Projects to Templates. It shows a page title, the background behind cards, and a list of cards.

## 0.12.0

*21 December 2026, 13:50*

- Changed: `--ana-color-surface-subtle` is now the background behind cards. In dark mode it is darker, because it had the same colour as a card.
- Added a class for every text style, like `ana-text-2xl-semibold`.
- `ana-avatar` shows a drawing of a person when there is no name.
- The log-in page hides its message when you change a field.
- `npm run check` finds text that is styled by hand, cards that do not stand out from the page, and versions that are not the same.

## 0.10.0

*21 December 2026, 12:13*

- The type scale now has six sizes: 12, 14, 16, 18, 20 and 22. There is a page for it in Foundations.
- Changed: the size of 20 is now called `xl`. `lg` is 18. If you used `lg`, change it to `xl` to keep the same look.
- Figma has a text style for every size, in regular and semibold.

## 0.9.1

*21 December 2026, 12:03*

- Every component in Figma has a native Figma spec next to it, with its properties, events and keys.

## 0.9.0

*21 December 2026, 12:02*

- `ana-badge`, `ana-avatar`, `ana-switch` and `ana-text-field` are in Figma.
- The 6 card recipes are in Figma too, on the page Recipes, as filled cards to copy. Each recipe in Storybook links to the same one in Figma.

## 0.8.0

*21 December 2026, 11:53*

- Added a Recipes section, with 6 ways to fill `ana-card`.
- `ana-card` is in Figma, with a slot for the content and a slot for the actions.

## 0.7.0

*21 December 2026, 11:43*

- Every component page has a table with its keys.
- `npm run check` fails if a component does not say how it works with a keyboard.
- `npm run test:keyboard` presses the keys in a real browser. This also runs before the site is updated.

## 0.6.0

*21 December 2026, 11:39*

- All text now has a contrast of at least 7:1, except disabled text. The blue, pink, green, red and some greys are darker. `npm run check` tests this.
- The label of `ana-button` and the initials of `ana-avatar` are in the real middle.

## 0.5.1

*21 December 2026, 11:30*

- The rules for Figma now include the motion tokens.

## 0.5.0

*21 December 2026, 11:21*

- Added three themes: Anaconda, Fern and Bubble. Each one works in light and dark.
- Added a switch for the theme in the toolbar, and a page with all themes.
- `npm run check` tests the contrast in every theme and mode.
- `ana-avatar` no longer uses the colour of an info message, so it follows the theme.

## 0.4.0

*21 December 2026, 11:11*

- Light and dark are now called modes, so `data-theme` is `data-mode`. A theme is a different look.
- The tokens page explains how the tokens, modes and themes work.
- Removed the steps for adding a component.
- The sidebar of the online Storybook is up to date right after a push.

## 0.3.0

*21 December 2026, 11:02*

- Added `ana-button-group` and `ana-avatar`.
- Added a Templates section with a log-in page.
- The font is now [Geist](https://vercel.com/font). It was Figtree.
- Added a page about the tokens.
- Added `autocomplete` to `ana-text-field`, so a browser can fill in an email address and a password.

## 0.2.0

*21 December 2026, 10:56*

**Changed**

- The prefix is now `ana-`, so `pb-button` is `ana-button` and `--pb-space-4` is `--ana-space-4`.
- The token files follow the Design Tokens format. `core.json` is split into `primitives.tokens.json` and `structure.tokens.json`.

**Added**

- `ana-tooltip`.
- `loading` on `ana-button`.
- Motion tokens for time, easing, scale and blur.
- A page with all tokens, a way of working, a list of decisions and a place for experiments.

## 0.1.0

*21 December 2026, 10:44*

- First version, with a button, badge, text field, switch and card in light and dark.
