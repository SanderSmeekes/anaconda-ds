# Decisions

Choices that are easy to forget, with the reason. Newest first. If you change your mind, add a new one and say which one it replaces.

## 108. An option shows what is left, and says why

Sometimes every option ends with another amount, like €19.50 on your card or €24.00 as shop credit. The return example only said how much you paid, and nothing said where a fee belongs. Now it is a pattern, What you really get.

- **The amount is what you get in the end.** The sum is in the help of the same option. So people compare what they get, and they never find a fee on the next page.
- **It is a pattern and not a property.** `ana-radio` has `end` and `help` already, and that is enough.
- **No "Recommended" on an option.** It is easy to use it for what is best for the shop. If a page really needs it, we try it as an experiment first.
- **Nothing is chosen for you.** This is only for options with different amounts because of a fee or a discount. The delivery in the checkout still starts with the normal one.

## 107. A template is to copy, a prototype is to walk through

Templates had 58 pages, and 28 of them were from four sites with their own story: Money, Doormat, The Good Cut and Noor Mends. The rule was that every new site got a folder in Templates. So someone who looked for a page to copy found a hairdresser and a parcel. This replaces decision 99, and the part of decision 85 about the folder.

- **A template** is one page to copy. Change the words and the pictures, and it is still useful.
- **A prototype** is a whole made-up site, to see if an idea works for people. It follows all the rules, and an experiment does not. That is why it is not in Experiments anymore.
- **An experiment** is an open question about the system. When it has an answer, it becomes a part of the system or it goes away. The bento has its answer (decision 104), so its two pages are templates now.
- **Portfolio stays a template.** It is a small site, but it is the only example of a page with a sidebar.
- **Hiss or Kiss is a tool,** so it is in About. Its cards are still not to copy.

The addresses of the pages have the old names in them, like `templates-parcels`. That looks strange, but every link still works.

## 106. A task is in the middle of the page

A form or a step is 640 pixels wide, and it started at the left side of a page of 1120. So if you went from a normal page to the first step, everything seemed to move to the left, with nothing next to it. Now the whole column is in the middle, also the stepper and the title. The text in it still starts on one line (decision 88).

- **It is one rule in `commonroom.css`,** for every page with the class `task`. So a new page gets it too.
- **The checkout stays the same.** What you pay is next to the step, so the two columns already fill the page.
- **Splitting a bill has no card next to it anymore.** Its first step had no card and the others did, so the page would jump. What was in the card is short, so it is one line below the title, the same as when you book.

## 105. One size for a big number

A tile with one number needs a number that you see first. The largest size was 36, the title of a page, so both example sites with a bento made up their own size of 72. Now that is `4xl`. It is twice the title of a page, with nothing in between, so there is no doubt about which one to use. It is only for a number of a few characters, and never for a title. This adds one size to decision 13.

## 104. A bento gives the cards their size

The experiment had a grid where every tile said its own size, like wide or tall. It looked good, but you had to do the sums yourself, and with one tile more there was a hole. So `ana-bento` has layouts. You choose where the large tile is, you add the cards, and the grid does the rest.

- **There is no `ana-bento-card`.** A tile is a normal `ana-card`. It already has the title, the link over the whole card, the focus and the look of every theme. A second card would have to follow every change of the first one.
- **The card has a slot for a drawing at the bottom.** That is what a tile missed. It is `media-end`, because `start` and `end` are the words for before and after the text.
- **The order decides which tile is large.** So the keyboard, a screen reader and a phone all have the order that you see. You cannot make one tile larger without moving it, and that is the price for never having a hole.
- **It looks at its own width.** Next to an `ana-sidebar` there is less space than the screen says.
- **`layout` is a new name.** `placement` is the side where something is itself, and this is about what is in it.

It is on two example sites and not on three. We make it anyway, because the layouts have to fit with every number of tiles, and nobody should have to do that again.

## 103. A sidebar for more pages than fit in the header

The header has room for two to five parts. A site with more pages, like a portfolio with all its projects, needs them below each other and in groups. `ana-sidebar` does that. It has the name of the site too, so a page has a sidebar or a header, and never both.

- **On a phone it is a bar with a menu.** The parts in the header are always in view there, so nobody has to look for them. That does not work for ten links, because the content would start halfway down the screen. The menu is an `ana-drawer`, so it comes from the bottom and has the same keys as every drawer.
- **It changes at 960 pixels,** and it looks at the screen and not at its own width. It is always narrow, so its own width says nothing. At 960 there is still room for two cards next to each other.
- **The page that you are on is bold with a dot,** the same as in the header. It also has a background, because in a long list a small dot is easy to miss.
- **`ana-sidebar-item` is not `ana-nav-item`.** It can have an icon and a short text at the end, and its name can be a few words.
- **The groups do not close.** If you can see everything, you do not have to remember where something was. If a list gets too long for that, a page can show the deeper links.
- **Light and dark is a button with an icon,** and not an `ana-switch`. A switch with a word looks like a setting, and this is one small thing at the bottom. The icon and the name say what you get, like the eye in a password field: a moon while it is light, and a sun while it is dark. It is a ghost `ana-button` in an `ana-tooltip`, so it is not a new component.
- **The page has more space at the sides,** 48 pixels, and 64 on a large screen. With the 24 or 32 of the other pages, the links and the page look like one thing.
- **It does not fold to only icons.** No page needs it, and an icon without a word is hard to understand.

It is on one site now, and not on three. We make it anyway, because the menu, the focus and the scrolling have to be right every time.

## 102. A prompt sends right away, and can stop

`ana-prompt` is the first part of a talk with an agent that is in the system ([issue #70](https://github.com/SanderSmeekes/anaconda-ds/issues/70)). It is not only for AI, so it has no `ai` in its name. It is not on three pages yet. We make it anyway, because the keys and the button have to be right every time.

- **The form sends it.** Enter and the button both start the `submit` of the form around it, the same as with the search. So there is no new event for sending.
- **The page makes it empty.** The component does not know if sending worked, and it must never throw away what someone wrote.
- **Send and Stop are one button.** It is always in the same place, and it keeps the focus. `loading` turns it into Stop. The event is `cancel`, a name that the browser has too. The second press of a double click does not count, or you would stop what you just sent.
- **The icon changes at once.** The proposal had an arrow that fades into a square. But an icon only moves if the two look alike, and these do not.
- **The label is in the field.** There is no text above it, so this is an exception for the same reason as the search (decision 38).
- **On a phone, Enter starts a new line.** The keyboard of a phone has no Shift and Enter together, so people could not make a new line at all. The button sends it.

Adding a file is not in it yet. No page needs it, and `ana-file-upload` is made for a form.

## 101. The words of a component follow the language of the page

A component says a few things by itself, like "Optional", "Choose a file" and "Step 2 of 4". Now it takes the language from the nearest `lang` in the HTML. A page needs that anyway, because a screen reader uses it to choose the right voice. So there is no property for it, and nothing to forget on each component. If the language changes while the page is open, the words change too. A date, an amount and a list follow the same language.

All words are in one file, `src/components/words.js`, in English and Dutch. So you can read a whole language at once, and see if it is one voice. This is different from a page, where both languages are on the same line (decision 100). A page is made once, but a component can get a third language later. You add one with `addLanguage`. Without a `lang`, or with a language that we do not have, it is English.

The texts that a page gives, like a `label`, stay the job of the page. Three of them had a default in English: `label` of the breadcrumb, `all` of the filter and `action` of the embed. They are empty now, and then the component uses its own word. This replaces the last part of decision 100.

## 100. A site in two languages has the words next to each other

Noor Mends is in English and Dutch. Every text has both, on the same line in the code, like `t('Prices', 'Prijzen')`. A list of names in another file is normal for a big site, but here you would have to look in two places to read one page, and it is easy to forget one.

You choose the language in an `ana-menu` in the header. A select is for a value that you save or send, and here the page changes right away. The button shows the language of now, like EN.

The words inside our components are still only in English, like "Optional", "Choose files" and "Step 2 of 4". So a page in Dutch has a few English words. That is something for the components, and not for a page. (Decision 101 changes this.)

## 99. Prototypes are experiments

A prototype is there to find something out, and not to copy. So in the menu it is in the folder Prototypes, inside Experiments. Its code and its address stay the same.

## 98. A pattern has its own page, with an example

The question below each thing that you choose was an example of the checkbox group. But the checkbox group does not know that question: it needs a few selects too. Take the other components away. If it is still the same thing, it is a component. If nothing is left, it is a pattern.

So the patterns have their own place in the menu now, between the components and the blocks. Each one has a small example that works, because nobody understands a pattern from only a table.

## 97. A step is called by what it is about

The rule said that the name of a step is what someone does, but all our own pages say "Address" and "Payment". Those are shorter, and the title of the step already asks the question. So the rule changes, and not the pages.

A vertical stepper can also show what someone still has to do outside the site, but only if the site knows how far it is. Otherwise it stays on step 1 forever, and that is not true.

## 96. Nothing else works while a page sends something

You could press "Change" while the checkout was paying. Then the payment stopped, and nothing told you. Now nothing else on the page works until it is done, with `send` in `src/templates/commonroom.js`. The back button of the browser and Escape still work, because nobody can take those away.

## 95. A question about one thing in a list is below the list

If you send back three things, we want to know why for each one. A new Claude put that question inside the row, between the things. It worked, but the list moved every time, and it did not look calm. Now the things are cards that stay in their place, and the questions are below them. Each one names its thing, and it is a select, so three questions fit on a phone.

## 94. A checkbox can be a card

A radio could already be a card with a price, and a checkbox could not. So everyone who wanted to choose more than one thing with a picture had to build it. It has the same look as the radio, and it can have a small picture too, because there it is mostly about things and not about words.

## 93. A step that is done is a button, with a line below it

You can press a step that is done, to repair something. It has a line below its name all the time, and not only when you point at it, because on a touch screen you cannot point. It is a button and not a link, because all steps are one task. The page listens to `back`.

On a phone the stepper is only a short bar, so you cannot press it there. The button to go back is still on the page.

## 92. The spinner stays a component

No page uses it by itself. It is inside a busy button and the embed. We keep it, because a file that opens or a payment that is checked needs it, and its rules say when not to use it. A component that no page uses says so on its own page now.

## 91. The docs are also plain pages

A tool that checks if AI can read a design system found nothing on our site: 0 letters of text. Storybook makes every page with JavaScript, and an AI that only asks for the address does not run that.

So after every build, a script makes the same docs as plain HTML and as Markdown, from the files that we already have. Nobody writes them by hand, so they are never old. We did not choose another tool for docs, because Storybook is still the best place to see and try a component.

## 90. Hiss or Kiss is this or that

The cards had one picture, and you said if it was right. Many answers were "it depends", "weird example" or "I do not understand", in the issues [61](https://github.com/SanderSmeekes/anaconda-ds/issues/61), [66](https://github.com/SanderSmeekes/anaconda-ds/issues/66) and [67](https://github.com/SanderSmeekes/anaconda-ds/issues/67). It is hard to say if something is right when you do not see what else it could be. And a small part without a page does not say where you are.

Now a card is one page in two versions, and only one thing is different. You choose, and that is easier than to judge. The swipe stays, and so do the names: the one you choose gets the Kiss, and the other one gets the Hiss. The questions about an address and the button to go on come back in this form. The others are gone.

## 89. What you choose from a list stays there

These three rules come from Hiss or Kiss, in the issues [66](https://github.com/SanderSmeekes/anaconda-ds/issues/66) and [67](https://github.com/SanderSmeekes/anaconda-ds/issues/67).

**A row does not move when you choose it.** Money put the people you added above the list, and everything below it moved. Now they stay, and the button says Added with a check.

**Filters on a phone stay on one line,** and it fades out where there is more. With more than six filters there is one button that opens them from the bottom. No page has that many yet, so that is only a rule.

**A row of pictures shows a part of the next one.** It did that already, and now it is a rule. One at a time is only for the gallery.

## 88. Things that belong together are in one card, and all cards have the same space

The page of an appointment had three small cards below each other: the day, the treatment and your details. They had less space between them than the card next to it, to show that they belong together. It looked like a mistake. Now it is one card with three rows, and all cards on a page have the same space between them.

The stepper had its names below the circles, so the first circle was somewhere above the title and not on its line. Now the name is next to the circle, and the stepper, the title and the fields all start on the same line.

## 87. You see the free days first, and the calendar second

Someone who books a hairdresser wants the first day that works. So the page shows the five first free days, and a calendar only behind "Another day". The calendar is the one of the browser.

A day and a time are small cards next to each other, a new look of the radio group called `tile`. Before, the times were a radio group, or a select from seven times on. So it changed while you used it, only because one day has more free times than another. You choose the look for the longest list now.

## 86. On a phone, the button that finishes fills the line

"Add to cart" looked small on a phone, and "Create project" did not. The difference: the first one finishes what you came for, and the second one is an option on a page that you look at. So a button that finishes fills the line, and a button that starts something stays small.

Full width with the same height looked like a bar. So it is also higher, 44 with a text of 16. For that there is one new token, `size.control-lg`. On a large screen nothing changes.

It is in `ana-button-group` and in the actions of a modal and a drawer, and not a property of the button. The place of the button already says what it is for. `npm run check` looks if every submit button is in a group. We try this for a while, and see if it stays.

## 85. Doormat sorts by what you have to do

Doormat is a prototype for all your parcels. It could have had one list per delivery company, or one long list by date. It has groups for what someone has to do: something today, something this week, or nothing. The company only shows in the details, because it does not change what you do.

It is a second site next to Commonroom, like Money, so it has its own folder with templates. [The case](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/parcels.md) has the problem, the choices and what we do not know yet. It uses only components that we had, and no new ones.

## 84. One table, one large picture, and projects without approving

*23 December 2026*

**One look for every table.** There were three: `ana-table`, the tables in the texts, and the one with controls. Now they all have a line around them, a grey row with the names, and lines between the rows and the columns. The texts use `ana-table` itself. The table with controls is from Storybook, so that one only gets the same look. A table has its own line, so it is not in a card anymore.

**The columns are in the same place** in every table in the texts with the same number of columns. Before, every table chose its own width, and a page with many tables was hard to scan. The grey of the top row and of code is a new token, `color.surface.muted`, because `subtle` is the colour of the page itself in dark mode.

**A gallery** is a variant of `ana-carousel`: one large picture, with small ones below it. On a phone you swipe. A press on a small one does not slide, because you chose that one. In a row, the picture that is cut off fades out now. This answers issue [60](https://github.com/SanderSmeekes/anaconda-ds/issues/60).

**Projects** have photos, people and comments. Approving and publishing are gone, because they were about one way of working, and not about Commonroom.

**The order of the stories** is the same everywhere: the normal one, the other looks, a size, something extra in it, a state, and then a place where it is used. A name says what you see. If a story shows one option of a property, it has the name of that option.

## 83. The same folders for blocks and pages, and no page to review

*23 December 2026*

The menu in Storybook had grown page by page, so the same thing had two names or was in two places.

- **Blocks and templates share their folders now.** Commerce and Checkout were about the same thing, and so were Settings and Account. The order is the one in which someone meets them: log in, read, shop, work together, and your own settings.
- **Account was a drawer for everything.** It is now Log in, People and Account.
- **Which component?** has its own page. It was the largest part of How it works, and you need it at another moment.
- **Hiss or Kiss** has its explanation next to the game, and **All components** is on top of the components.

Pages that only got another folder keep their address. The pages of Log in and People have a new one.

**The pages to review something are gone.** They replace nothing that we need, and they felt strange: Commonroom is a place to read, buy and work together, and that page was a tool for checking work. It had its own way of working that nothing else used. You approve something on its card in the project again. This takes back decision 81. The code is in version 0.77.0, if we ever need it.

## 82. High contrast, a disabled fieldset, and from right to left

*22 December 2026*

Three things that were broken, and that nobody sees on a normal screen. They are issues [46](https://github.com/SanderSmeekes/anaconda-ds/issues/46), [47](https://github.com/SanderSmeekes/anaconda-ds/issues/47) and [55](https://github.com/SanderSmeekes/anaconda-ds/issues/55).

**In high contrast mode** the browser takes our backgrounds away. What is on now gets `Highlight`, the colour that someone chose for this in Windows. We do not choose our own colours there, because that is the whole point of the mode. Buttons, badges and everything that floats get a line. `npm run test:high-contrast` checks that something that is on looks different from something that is off.

**A fieldset that is disabled** now turns off every part of a form in it. They all share `FormControl`. In the styles we use `:disabled` and not the attribute, because that is true for both ways.

**From right to left,** the switch goes to the other side, an arrow for next or back turns around, and the row of tabs scrolls the right way.

## 81. Review something, and what changed (taken back in 83)

*22 December 2026*

On the project page you could only approve something, and you could do it without looking at it. Now everything you review has its own page.

**What changed** is the largest thing on that page. The old and the new version are next to each other, and not in tabs, because people need to compare them. In a text, what went out has a line through it and what came in is bold, so it is not only a colour. If something is new, there is nothing to compare, and the page says so.

**The answer is Approve or Ask for a change.** There is no Reject, because that does not say what to do next. Asking for a change needs a text for the same reason. The answer stays on the page, with a way to take it back, so nobody has to be faster than a toast.

**Something you asked to change** does not wait for you anymore, but the project cannot go online yet.

Both are a part of the template for now. A block has a link to Figma, so they become blocks when we go back to Figma ([#40](https://github.com/SanderSmeekes/anaconda-ds/issues/40)).

## 80. The first time, notifications, and small movements

*22 December 2026*

This answers issues [33](https://github.com/SanderSmeekes/anaconda-ds/issues/33) and [35](https://github.com/SanderSmeekes/anaconda-ds/issues/35).

**The first time** is an account with only an email address and a password, and then three short questions on their own page. The name is needed. The other two you can skip, and each says what it is for. The first page is almost empty, so it says what you can do, and it uses the topics you chose.

**Forgot your password** never says if an address has an account. If it did, anyone could find out who is a member.

**Notifications** has what is new in its own card at the top. New is a badge and not only bold text, because not everyone sees the difference.

**Hold to confirm** stays an experiment. A modal can say what you lose, and a button cannot. Hiss or Kiss also says that a modal MUST ask first.

**The plucked underline** stays an experiment too. It is nice for one large link, and too much for a text.

**Not now:** drag to select, drag to change the order, a handle to make something larger, a tooltip on a slider and a tick rail. No page asks for them, and everything with dragging also needs a way without it.

## 79. A carousel, something from another site, and a date

*22 December 2026*

This answers issues [28](https://github.com/SanderSmeekes/anaconda-ds/issues/28) and [37](https://github.com/SanderSmeekes/anaconda-ds/issues/37).

**`ana-carousel`** has a page that needs it: the pictures of a product. Most people never go past the first slide, so it is only for things that are fine to miss. The browser does the scrolling, so swiping feels like on every other site. The blue dot is a worm: its head goes to the next dot first, and then it pulls its tail along. It follows your finger, so it also works slowly and halfway. It does not share the scrolling with the tabs, because tabs fade out at the sides and slides stop at a place.

**`ana-embed`** asks before it loads something from another site. Without that, a map or a video sees everyone who only reads the text.

**A date** is `type="date"` on the text field. We looked at the one of the browser first, and it is good enough: it speaks the language of the person and it works on every phone. We only add the check for the first and the last date, with our own words. Our own calendar would be a lot of work, and worse for people who use a screen reader.

**Show more, and no pages.** A button below the list adds the next stories, and the focus goes to the first new one. That is not a component, because it is only a button.

## 78. The checkout gave us three things

*22 December 2026*

This answers [issue 34](https://github.com/SanderSmeekes/anaconda-ds/issues/34).

**`ana-quantity`.** Decision 46 said to wait for a second page. The page of a product is that page. The number rolls like in an old counter, so you see if it went up or down.

**A field checks more than if it is empty.** Five pages had their own check for an email address. Now `type="email"` and `min-length` do it, with the same words everywhere. An error only shows when the form is sent, never while someone is still typing.

**Your order on a phone** is one line below the header, with the total always in view. It was below the form, so people paid without seeing what for.

Two questions about the checkout are cards in Hiss or Kiss now: if an address is already chosen, and where the button to go on is.

## 77. A file goes along with the form, and the area is a mouth

*22 December 2026*

`ana-file-upload` is a field like the others: it keeps the files, and the form sends them. So it has no progress of its own. The button of the form already says that it is busy, with `loading`. If a page ever has to send large videos right away, we can look at progress again.

There are two looks. `area` has a place to drop a file. `button` is for a page that shows the file itself, because an area next to a small profile photo is too much. On a phone there is never an area, because nobody drops a file there.

It moves in its own way, and that way comes from the name of the system. The area opens when you hold a file above it, closes around it and lets it go down to its row. A file that it cannot use comes back out, and the error says why. A light follows the file, so you know that the page sees it. Every movement answers something that a person does, and takes at most 300ms. A new photo in `ana-avatar` grows out of the middle of the old one, like an eye that opens.

A file that you drop next to the area does nothing. Without that, the browser opens the file and leaves the page, and everything in the form is gone.

## 76. Bars keep their order, and a limit is a slider

*22 December 2026*

From [Hiss or Kiss](https://github.com/SanderSmeekes/anaconda-ds/issues/45). Bars that change places every month are hard to compare with last month, so the order stays the same. Biggest first can be right if people choose it themselves. How they choose that is in three new cards.

A limit for yourself is a slider, and it counts right away. The two other ways, typing it or choosing from four amounts, were not clear on the cards, so those are open again. Every card now says where someone is.

## 75. The width of a page is a token, and the grid is not

*22 December 2026*

1120, 640 and 400 were in seven files. They are tokens now: `size.page`, `size.page-text` and `size.page-small`. The columns of the grid stay a style in Figma, because in code a page uses `grid` and `gap` and never counts columns. The heights of the header and the size of the switch stay in their own component, because nothing else uses them. This answers [issue 12](https://github.com/SanderSmeekes/anaconda-ds/issues/12).

## 74. A button says that it worked

*22 December 2026*

From [Hiss or Kiss](https://github.com/SanderSmeekes/anaconda-ds/issues/43): after Save, the button says "Saved" for a few seconds. That is where people already look. A message at the top is only right in some cases, like when something changed in another card.

`ana-button` has `done` and `done-label` for this. The text goes away by itself after three seconds. The button has room for both texts from the start, so it never changes width while someone looks at it.

## 73. A field that you can skip says so

*22 December 2026*

From [Hiss or Kiss](https://github.com/SanderSmeekes/anaconda-ds/issues/43): people should know it before they press Save, and a star says it about the wrong fields. Most fields in a good form are needed, or they should not be there. So only the others get a mark.

"Phone (optional)" as a label was not right either, because it looks like a part of the name. Now fields have `optional`, and the word is at the end of the line, in a softer colour. There are three new cards about that place.

[The second round](https://github.com/SanderSmeekes/anaconda-ds/issues/44) says that a list on its way gets a skeleton, and never one line of text or only a title. That is a rule of `ana-skeleton` now. What people chose from a list was not clear, because the cards were not clear. They show two moments now, before and after, and they are open again.

## 72. An amount is a type of the text field

*22 December 2026*

This replaces decision 58. An amount had its own component, but for people it is the same field: one line, with the same label, help and error. Someone who looks for a field should find one, not two. `password` also is a `type` with a small extra part. There is a small price: `type` can now be something that HTML does not have, and `currency` only counts for an amount. One component less is worth that.

How it reads an amount is the same as before, and that part of decision 58 still counts. The text area stays its own component (decision 21): Enter does something else there, and it grows.

## 71. There is a spinner, for a wait without a shape

*22 December 2026*

The ring in a busy button is a component now too: `ana-spinner`. A skeleton is still the first choice, because it keeps the place of what is coming. A spinner is for when nobody knows what that looks like, like a file that opens. Both draw the ring with the same code.

## 70. A slider looks like a long switch

*22 December 2026*

The first two sliders had a thin line and a ball, like in every other library. A switch and a slider do the same thing: you move a round part to say how much. So they look the same: the same track, the same light and the same round part. You can take it everywhere, also on the round part itself.

## 69. Components have folders in Storybook

*22 December 2026*

37 names in one row is too long to look through. There are seven folders: Actions, Forms, Navigation, Data, Content, Feedback and Overlays. Every folder has one question, and the first yes decides. The questions are in [How it works](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/how-it-works.md).

The first try had "Messages" with a skeleton in it, that says nothing, and "Forms" with a filter in it, that nobody sends. So now Forms is only for what gets saved or sent. A filter is with the table and the list that it changes, a search is with what helps you find your way, and a chip is with the badge. The names are the ones that most systems use, so people already know them.

The address of every page stays the same if a component moves, so old links work. In the code there are no folders for this, because an import should not change if we change our mind.

## 68. A skeleton has a light, and it looks like what is coming

*22 December 2026*

This replaces decision 62. Shapes that stand still look like a page that is broken. A skeleton and a spinner say the same thing, "wait, I am working", so both may go on. The light is calm: one takes three turns of a spinner. With reduced motion, there is no light.

It was only a list. Now it can also be a text or a card, because a page may not jump to another shape when the content comes.

## 67. A filter has "All", and what is on is dark

*22 December 2026*

This changes how the filter of decision 56 looks. The plus and the shadow made every option look like a button that adds something. Now they are words with a thin line around them, and an option that is on is dark. The first one is "All". It is on as long as nothing else is, so people always see what they are looking at, and there is no extra button that comes and goes.

## 66. Every page has the same background, and things lie in cards

*22 December 2026*

This replaces the part of decision 39 about cards without a frame. Stories had a white page and the rest a soft one, so the page flashed when you went from one part to another. Now all of them are soft. What you look through, choose or change lies in a card. Only titles, the filter and a long text lie straight on the page. `plain` is still there, for a row on a white surface.

## 65. The parts of the site are in the middle, and nothing in the header moves

*22 December 2026*

This replaces the parts of decision 63 about the search and the line, and decision 38 about the bar that gets wider. A line below the open part looks like tabs, but these are pages. Now the word is bold, with a small blue dot below it. The word itself is not blue, because over the glass that is too weak to read. The parts of the site are in the exact middle, because they are what people use most.

The search is an icon next to the other icons. Its field opens over the header, so nothing in it moves. The icons have more space between them.

## 64. A card that is a link has no line below its title

*22 December 2026*

The line below a title is for a link in a text, where you have to see which words you can press. On a card, all of it is the link, so a line below a few words says the wrong thing. Now the picture gets a bit larger and darker. A card without a picture gets a stronger edge. In a timeline, the dot gets a colour. With reduced motion, only the colours change.

## 63. A number in the header is about something that waits (partly replaced by 65)

*22 December 2026*

`ana-nav-icon` can have a number, like 2 new messages or 3 products in the cart. It is a number and not only a dot, because "how many" is the first thing people want to know. It has the colour of the main button and not red, because a full cart is not a problem. A screen reader reads it after the name, so "Cart, 3".

The search is in the exact middle on a large screen, with the parts of the site on the left and what is yours on the right. Every side has one kind of thing. The open part has the same line as an open tab, so there is one sign for "you are here".

## 62. A skeleton stands still (replaced by 68)

*22 December 2026*

`ana-skeleton` has the height of the list that is on its way, so the page does not jump. Most skeletons have a light that moves over them for a second or more. Our rule is that nothing takes longer than 300ms, and only a spinner may go on. So the shapes stand still. A screen reader hears what is loading, in words.

## 61. A chip is something you chose, and it asks nothing

*22 December 2026*

`ana-chip` has a name and a cross. An option of `ana-filter` looks almost the same, but it stays in its place when you turn it off. A chip goes away. You can choose the same thing again right away, so it does not ask first. Its event is `close`, because that is a name the browser already has.

## 60. A slider shows its number in words

*22 December 2026*

`ana-slider` is the `range` input of the browser, so all keys already work. The number next to the label is `end`, the same name as the price on an `ana-radio`. The page writes it, because only the page knows if 1500 is money, metres or minutes. A screen reader says the same words.

Your finger is not exact, so a slider is only for a number that has to be about right. An amount to pay is something you type.

## 59. A meter has one colour

*22 December 2026*

`ana-meter` shows how big a part is of a whole. All bars have the colour of what is chosen, `color.selected.default`. The name, the icon and the amount tell which bar is which, so there are no colours for kinds of things, like food or travel. We compared it with other options, and this one needs no new tokens. Red stays free for going over a budget: then a warning and a text say so, and the bar keeps its colour. No page needs that yet.

It is not a progress bar. For something that is loading, it does not say how long it takes.

## 58. An amount field is its own component (replaced by 72)

*22 December 2026*

It could be a `type` on `ana-text-field`, like `password`. But `type` means the same as in HTML, and HTML has no type for money. It would also need a `currency` that does nothing for every other type. And the `value` works in another way: in a text field it is what someone typed, and in `ana-amount-field` it is always an amount like "12.50". It is the same choice as for the text area in decision 21. The look comes from `field-styles.js`, so the fields stay the same.

Inside is a normal text field with the number keys of a phone, and not `type="number"`. That one changes the amount when you scroll, and it does not accept a comma in every browser.

A comma and a dot can both be the decimal sign, because the keys on a phone follow the language of the phone. "1.250" can be a lot of money or a little, so the field does not guess. It asks to write it in another way. That error shows when the form is sent, like the error of `required`.

The page decides which amounts are allowed, like not more than the bill, and says so with `error`.

## 57. The prototype is made of the real templates

*22 December 2026*

We want to test with people, so all templates now work as one site. It is not a separate copy: a link in a template has the name of a page, and the template opens that page. So the prototype never falls behind, and a story and the prototype show the same thing.

For that, the header needed a way to go to the main parts of the site. On a phone, those links are on their own row and not behind a button with three lines. Three short words fit, and people use what they see. With more than five parts we have to look at this again.

## 56. A filter is a group of checkboxes that look like buttons

*22 December 2026*

With tabs you can only see one topic at a time. In `ana-filter` you can turn on more than one, and you see everything that fits one of them. If people only saw what fits all of them, the list would be empty very fast.

An option has a plus, and a check when it is on. So you do not only see it by the colour, and the button keeps its width, so nothing moves below your finger. The line around it is the same as around an option card that is chosen.

The options go over more lines if there is no room, and do not scroll sideways like tabs. You have to see all of them to choose more than one.

## 55. A table is a normal table, and a row is a block on a phone

*22 December 2026*

You put a normal HTML `table` in `ana-table`. The browser and screen readers already know what that is, and AI writes it without mistakes. The component adds the look, the names of the columns on a phone, and the place to scroll.

Without room for columns, every row is a small block with the name of the column in front of each fact. Scrolling sideways hides half of the facts, and nobody sees that there is more. For numbers that people compare from row to row, a block does not work, so there is `narrow="scroll"`.

The page sorts the rows and not the component, because only the page knows if "Yesterday" comes before "17 December".

## 54. A toast only says that something worked

*22 December 2026*

A toast goes away by itself, so it is only for good news. An error has to stay until someone solved it, so it is a banner or a text at the field. "Undo" in a toast is nice to have: it makes a question like "Are you sure?" unnecessary for something small. But someone can miss it, so there is always another way.

It stays for 6 seconds, or 10 with a button. It waits while you point at it or while you are in it. The focus does not move to it, because that takes you away from what you were doing. A screen reader reads the text.

## 53. A timeline only shows what happened

*22 December 2026*

`ana-timeline` looks a bit like a vertical `ana-stepper`, but it answers another question. A stepper says where you are in a task. A timeline says what happened, and when. So it has no numbers and no check marks, and all dots are the same.

An item with `href` is one link, and you can press all of it. There is no line below the title until you point at it. A list where every row is underlined is hard to read, and the place in the list already shows that you can open it. In a normal text, a link always keeps its line.

## 52. The menu of an account is a list of links

*22 December 2026*

The avatar in the header is now a button that opens `ana-menu`. Inside is a normal list with links and buttons, and not a list with the ARIA role `menu`. That role is made for a program like a text editor: the Tab key stops working in it, and a screen reader does not say that a row is a link. Here, Tab works as people expect, and the arrow keys are an extra.

The name and the email address are at the top, because two initials do not tell you which account you use. On a phone it is the same menu, because a few rows close to your thumb are easier to follow than a drawer.

## 51. The corners of a focus ring are rounder than the part inside it

*22 December 2026*

A ring with the same radius as the button looks wrong in the corners, because the space between them gets wider there. The radius of the ring has to be the radius of the part plus the space between them. In code the browser does that by itself with `outline`, so the only token is that space, `size.focus-gap`. Figma cannot add two numbers, so there we have the extra variables `radius/focus/sm`, `md` and `tall`. They are 2 more than the normal radius, in every theme. Round parts stay round.

## 50. A block shows a real situation

*22 December 2026*

The blocks for feedback were a card with a title, a sentence and a button. They all looked the same, and you could not see where they belong. Now every block has the things around it that make it clear, like the field that was not saved, or the projects you opened last. A block for a question on its own is gone: Delete account shows the button and the modal together.

If a block could be about anything, it does not help anyone. So a block MUST have content that only fits that one situation.

## 49. Glossy is the default, and the old look is Basic

*22 December 2026*

This replaces the part about the default in decision 41. The owner used Glossy for a while and likes it best. The first theme had the name of the whole system, and that was confusing with another default. So it is called `basic` now: the same system, without the shine.

Without `data-theme`, you get Glossy.

## 48. A choice slides to its new place

*22 December 2026*

The line below the open tab slides to the next one. You see what changed, and where you came from. The idea is from [Microinteractions](https://microinteractions.dev/) by Juan Di Nella. We made our own, with the time and the easing of our tokens.

The mark is only decoration that moves. The choice itself changes at once, and with less motion the mark is just there.

We also tried it on options that are cards, and took it out again. A line around a large card goes over the text of the other cards, and that looks strange.

## 47. A breadcrumb shows where you are, a stepper shows how far

*22 December 2026*

`ana-breadcrumb` is for the place in the site, like Shop, Cart and Checkout. `ana-stepper` is for the order of a task. We first had both in the checkout, and that was confusing: two rows of names that both say where you are. So the cart has a breadcrumb, and the steps after it only have the stepper, with a button to go back below every step. On a phone, only the way back to the page above stays.

The cart is a list straight on the page, with one card for what you pay. The steps after it are a few small cards, one for each thing you fill in or chose. We also tried them without cards, but then the fields got very long and everything looked the same. Someone changes the order in a drawer, because it belongs to the page behind it.

## 46. An option can be a card

*22 December 2026*

In the checkout, someone chooses an address and a way to get the order. An option there has a name, a line of help and a price, and it is the main thing on the page. So `ana-radio-group` has a second look, `variant="card"`, and `ana-radio` can have a short text at the end.

- **It is not a new component.** The question, the keys and the form are the same. Only the look is different, like on `ana-accordion`.
- **It is not an `ana-card` that you can press.** A card is a place for content, and a rule says that it is not a control.
- **The dot stays.** Without it, you only see from a colour which one is chosen.

The way to change how many you buy is made from two buttons and a number. If a second page needs it, it becomes a component.

## 45. Glass is for navigation, and Glossy has its own font

*22 December 2026*

Apple has [a guide for Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass). Two of its ideas also work here.

- **Glass is a layer above the content.** So in Glossy only the header is glass. Cards were a bit see-through, with nothing behind them. Now they are solid, and the blur costs a phone less.
- **Do not use it too often.** The light on buttons, badges and messages stays, because that is not glass.

**A button in Glossy goes in, and does not get smaller.** The browser draws the text again at the end of the movement, and you could see it jump. Now the light goes away, like pressing something soft.

We did not take over the very round buttons. Bubble already has those, and the corners of 12 pixels work well.

Glossy now uses Figtree. We compared six fonts on the settings page. Figtree is rounder than Geist, so it fits the soft light, and small text is still easy to read. With the same font as Anaconda, Glossy looked like the same theme with a shine on it.

## 44. The search is a field, and the line of a link fades

*22 December 2026*

This replaces the part about one shape in decision 43. The bar and the results as one shape felt heavy, with a thick line around half of the page.

- **The search looks like a field in a form:** the background of a field, with the same line and the same ring around it. Only the corners are rounder, because it is not part of a form.
- **The results are a panel again,** a bit below the bar. They keep the same width as the bar, also while the bar gets wider. That was the real problem before.
- **The line below a link is a bit lighter, and gets the full colour on hover.** It fades in 200 ms. Before, the line jumped from 1 to 2 pixels, and that felt hard. This changes decision 4 for lines and small icons. A button still answers at once.

## 43. Glass needs something that moves behind it (partly replaced by 44)

*22 December 2026*

This replaces the part about the background in decision 41. Every page in Glossy had soft colours behind it, only to give the glass something to show. It looked random, and a banner on top of it looked dirty.

- **The pages are plain again.** Only the log in page keeps a soft colour, because there is almost nothing else on it.
- **The header is the glass.** It stays at the top, and the page moves below it. That is a real reason to see through something.
- **The search bar and its results are one shape.** They have the same width, and one line goes around both. Before, the results were a loose panel that was wider than the bar.
- **The header is simple.** It has the logo, the search and the avatar. The name of the account is only for screen readers, and the example pages do not repeat the title of the page.
- **Examples of a component have a neutral picture,** so you look at the component. The drawings are for blocks and templates.

## 42. Cancelling is a part of the settings

*22 December 2026*

The page to cancel a subscription stood on its own, without a header. Now the account settings have a card Your plan, and cancelling is one page deeper, with a link back above the title. After cancelling or taking the offer, someone goes back to the settings, and the card shows what changed. So there is no separate page to say that it worked.

"Cancel subscription" is a ghost button in the settings, because there it only opens a page. It is a critical button on the page itself, because there it really ends something.

## 41. Glossy is a theme, and gloss is a few numbers (partly replaced by 43 and 49)

*22 December 2026, the background is replaced by decision 43*

An experiment with glass and shine worked well, so it is a theme now. Anaconda stays the default until we have used Glossy for a while.

- **Every theme has the same gloss tokens:** `shine`, `depth`, `glow`, `rim`, `clear` and `backdrop`. In the other themes they are all zero, and zero is flat. So a component does not know that Glossy exists, and a new theme can also shine a little.
- **The light and the shadow are calculated** from the colour that a part already has, in `src/components/gloss-styles.js`. So there are no extra colours to choose.
- **Glass needs something behind it.** The class `ana-backdrop` gives a page some colour. In the other themes it does nothing.
- **Something that floats over text is not see-through,** like the results of a search or a modal. The text behind it would make it hard to read.
- **The contrast is measured on real pixels,** with `npm run test:contrast`. The colours in the tokens do not tell the whole story if there is light on top. The minimum is still 7.
- **The blur is not a token.** It costs a phone some work, also with a blur of zero, so only Glossy has it. If someone turns off see-through parts on their device, the glass is solid.

The wet look, like old Mac buttons, is left out. The shine was right behind the letters, so the contrast was too low.

## 40. Templates have folders, like the blocks

*22 December 2026*

Templates were grouped by the page we made first. Now you find them by what they are for: Account, Content and Projects. If a block has a folder with the same meaning, the name is the same too.

All pages of the made-up app Commonroom share one header, with a search that works. Enter opens a page with all results. The logo and the name go to the start page, because people expect that. That is the new property `href` on `ana-app-header`, and without it nothing changes.

The page with all themes next to each other is gone. The toolbar shows a theme on every page, so you see it on real content.

## 39. Stories have no frame, and you can press all of a card (partly replaced by 66)

*22 December 2026*

Every story was a card with a border, so a page with stories looked like a page with settings. And it looked like one thing to press, but only the title was a link.

- **`ana-card` has a `variant`.** `raised` is the card we had, for something to do or to change. `plain` has no frame, for things to look through. It is the same component, because the parts and their order are the same.
- **The class `ana-link-card` makes the whole card one link.** The link in the title gets bigger, instead of a card that listens to clicks. So opening it in a new tab works, the keyboard stops once, and a screen reader reads only the title. The price: you cannot select the text of the card.

## 38. Search is a bar, not a field (partly replaced by 65)

*22 December 2026*

A search does another job than a field in a form: you use it to go somewhere, and nothing is saved. So `ana-search` looks different, with a soft fill, round ends and no line around it.

- **The page finds the results.** The search listens and shows, but it does not know what a story or a person is. So it works for everything.
- **The focus stays in the bar.** The arrow keys go through the results, and you can go on typing at any moment.
- **The label is in the bar.** A field may not have a placeholder. Here it can, because the icon already says what the bar is for, and screen readers always get the label.
- **On a phone it is an icon in the header.** It opens over the header, so the bar has all the room.
- **It may bounce a little.** It is the first component with `motion.easing.spring`. It is for the bar that stretches and the results that drop out of it. All other movement keeps `motion.easing.out`. One shape slides from result to result, also with the mouse, and that is a movement and not a hover colour that fades.

Muted text had to be readable on the grey fill, so the grey `600` of Fern and Bubble is a bit darker.

## 37. Less space in a card only on a phone

*22 December 2026*

This replaces a part of decision 31. The space in a card followed only its own width. Three pricing cards next to each other on a large screen are as narrow as one card on a phone, so they got the space of a phone and looked tight.

Now a card has 16 inside only if the screen is a phone **and** the card is under 400. Everywhere else it has 24. The buttons at the bottom also have a bit more space above them.

## 36. Pages to read: media and prose

*22 December 2026*

All pages were about settings and forms. The template Stories has an overview and an article, and it showed what was missing:

- **`ana-media`** is an image or a video with a caption and a credit. It is always 16:9 for now, the same as in a card. Our own play button is not worth it, because the browser has one that works with the keyboard and with subtitles.
- **`ana-prose`** is a class for long text, because an article is normal HTML. The text is 18, with lines of about 70 letters.
- **The topic above the title is a link,** and not a badge, because a badge is a status.

Things from another site, like a post, are left out. They can follow people, so they first need a button that asks.

## 35. Anaconda is ink now, with blue for what is chosen

*22 December 2026*

The theme looked plain. Everything had the same weight, a hard grey line around it, and one blue for everything. From three looks, the owner chose "Ink".

- **The main button is black,** or almost white in dark mode. Blue is only for what is chosen, on or done, and for the focus ring. That needed new tokens: `theme.main` for the button and `color.selected` for the rest. In Fern and Bubble they are the same colour as before.
- **The greys have less blue** in them.
- **The title of a page is 36 instead of 28,** and big letters are closer together. Every size has its own `font.letter-spacing`.
- **A card has a soft shadow,** `shadow.raised`, with its border. It counts for all themes.
- **Text has small settings for how it is drawn,** in `src/typography.css`, like better pairs of letters and titles with lines of the same length.

The bold stays 600. In the test it was a bit lighter, but Figma has no such weight of Geist, so code and Figma would not match.

## 34. A stepper only shows where you are

*22 December 2026*

The line touches the circles and is as thick as their edge, and the name is in the middle below. With space between them, it looked like loose parts.

`ana-stepper` shows three states, and each one has its own shape, icon and text: done is a filled circle with a check mark, now is a circle in the colour of the theme with bold text, and still to come is a grey circle with muted text. So nobody has to see the colour.

Vertical is the same component with `orientation`, because it answers the same question. It has room for a line of help.

Under 480 pixels, a horizontal one becomes "Step 2 of 4" with the name of the step. The other names do not fit there, and people mostly want to know how much is left.

You cannot press a step. Going back can lose what someone filled in, so the page decides that with its own buttons.

## 33. Tabs that do not fit scroll, with a fade and a button

*22 December 2026*

On a phone, many tabs do not fit. The row then scrolls sideways. Where there is more, it fades out softly and has an arrow that brings the next tabs into view, like the row on [apple.com/mac](https://www.apple.com/mac/). A menu with the rest hides them, and a select looks like something else than on a large screen.

The button is only for a mouse or a finger. The arrow keys open the next tab and bring it into view, so the keyboard and a screen reader do not need it.

An arrow key opens a tab at once, because the content is already on the page.

## 32. One accordion with two looks

*22 December 2026*

`ana-accordion` is `inline`, with a line between the items like `ana-list`, or `card`, where every item is a card of its own. That is a `variant` and not a second component, because it works the same and people choose it for the same reason. `inline` is the default, because it fits everywhere, also in a card.

More than one item can be open. Closing the first when you open the second makes the page jump, and people cannot compare. So there is no property for it.

Inside is the HTML element `details`. The browser does the keyboard, and tells a screen reader if it is open.

The title is a slot, like on a card, so the page chooses the level of the heading. The arrow is a pair of icons that change into each other, `open` and `collapse`, like the other morphing icons.

## 31. One place next to the title of a card, and less space on a phone (partly replaced by 37)

*22 December 2026*

`ana-card` has the slot `end`, next to the title, for one badge or one small button. More than one thing there makes the title hard to find, so the rest goes in the content or in `actions`.

The space inside is 24, or 16 if the card is under 360 pixels. It follows the width of the card and not of the screen, so a card in a narrow column gets it too. Decision 37 changes this.

There is no red card for dangerous actions. The `critical` button and the question in a modal already say it, and a red card shouts before anyone does something.

## 30. Name is for forms, label is what something is called

*22 December 2026*

`name` meant three things. Now it is only the key in a form.

- **`ana-icon`** has `icon`, the same word as on `ana-button` and `ana-toggletip`.
- **`ana-avatar`** has `label` for the person. `label` is always the name of the part. Sometimes you see it, sometimes only a screen reader says it.
- **The text of a button and a badge stays in the element.** That is how HTML works, so people and AI write it right without reading the docs. In Figma it is the property `label`.

The old names do not work anymore. This is a sandbox, so nobody else uses them yet.

## 29. Radius tall for parts that can grow

*22 December 2026*

A banner and a text area can be a few lines high. With `radius-md` they became a pill in the theme Bubble, because there `md` is 999 pixels. A `min()` in the CSS fixed it in code, but Figma cannot do that. So there is a token `radius-tall`, with its own value per theme: 8 in Anaconda, 2 in Fern and 18 in Bubble. Now code and Figma use the same variable.

## 28. A large avatar, and no dot for online yet

*22 December 2026*

`ana-avatar` has the size `lg`, 64 pixels, for the top of a profile page. It has its own token `size-avatar-lg`, because it is not the height of a control like `sm` and `md`. The initials have the size `2xl`.

A dot for online or away is not added. No page here shows who is online, and a dot needs text for screen readers too. Add it when a page needs it.

## 27. A list for rows, and a class for a loose line

*21 December 2026*

The settings pages drew their own lines and rows, and the space between them started to differ. There are two jobs, so there are two answers:

- **`ana-list`** puts rows under each other, with the same space and a line between them. A row is an `ana-list-item`, with a place at the start, the text and a place at the end, or a control like `ana-switch`.
- **`<hr class="ana-divider">`** is a loose line between two parts. It is a class, like `ana-link`, because HTML already has the element and a screen reader knows it.

A list has no role for screen readers. Rows of switches are controls, not a list of things, and a list role would make a screen reader count them for nothing.

## 26. A required field stops the form by itself

*21 December 2026*

`ana-text-field`, `ana-text-area`, `ana-checkbox` and `ana-radio-group` have `required`. The browser stops the form, but its own bubble is hidden, because an error must be below the field. The first field that is wrong gets the focus, and the error goes away as soon as it is filled in. A screen reader says that a field is required.

What people see before they press Save, a star or "optional", is not decided yet. It is in a round of Hiss or Kiss.

## 25. Asking first, and short forms on top of the page

*21 December 2026*

From the second round of Hiss or Kiss ([issue #21](https://github.com/SanderSmeekes/anaconda-ds/issues/21)):

- **Ending something asks first too,** not only deleting. Cancelling a subscription is just as hard to take back.
- **Undo comes on top of asking first,** not in its place. The owner wants both.
- **A modal or a drawer has at most three fields.** Four was "difficult", so this is SHOULD and not MUST. A longer form gets its own page.

This rule found a mistake: the template Cancel subscription stopped the plan right away. It now asks first.

## 24. Blocks, and no recipes or patterns

*21 December 2026*

A recipe was one component, filled in. A pattern was a few components together, but there was never one. An article card would be a recipe and pricing cards a pattern, and for someone who is looking for them that is the same thing. So both are a block now, and there are three levels: a component, a block and a template.

Blocks are in folders by what they are for, like Commerce and Feedback. The component they are made of does not matter to the person who needs one.

The article card showed that `ana-card` could not hold an image. It now has the slot `media`.

## 23. The first rules from Hiss or Kiss

*21 December 2026*

The owner answered 15 cards ([issue #20](https://github.com/SanderSmeekes/anaconda-ds/issues/20)), and five topics were clear:

- **Deleting asks first,** also for something small, so people can correct a mistake.
- **An error is below the field that is wrong.** A message at the top can help, but only together with it.
- **A button is not disabled because a form is not complete.** "A disabled button is not a button."
- **A page has one primary button.** This was one for each section, but the owner wants a tier lower for the other cards.
- **A page can have more than one message.** This was at most one. A message about one card is in that card, because then you see what it is about.

A form on top of the page is not clear yet. Two fields are fine and five are too many, so three and four are in the next round.

## 22. A link is a class, and a button is never called a link

*21 December 2026*

A link is often in the middle of a sentence, and HTML already does everything it needs. So it only gets our look, with the class `ana-link`, like the text styles in decision 14. It takes the colour of the text around it, so it has enough contrast on every background.

The button that looks the same was first called `link`. That is confusing, because it does something and does not go anywhere. It is now `text`.

## 21. A text area is its own component

*21 December 2026*

The first version was a property on the text field, called `multiline`. That looked smaller, but a long field is different in many ways: Enter starts a new line and does not send the form, it grows, it has no `type`, and it cannot have the round ends of a small field. In the theme Bubble it became a large pill. HTML also has two elements for this.

## 20. A rule lives close to what it is about

*21 December 2026*

All rules were in `CLAUDE.md`, also the ones for Figma or for one component. An agent then reads a lot that it does not need, and the important rules do not stand out. Now `CLAUDE.md` has the rules for the whole system, a component has its own rules in its comment, and Figma has its own page. If a script can check a rule, it is also in `npm run check`, because an agent can miss a sentence but not a check that fails.

MUST and MUST NOT are only for real mistakes. SHOULD is for the rest.

## 19. The toggletip has a plus, for now

*21 December 2026*

Many products use an "i" for extra information. We use a plus, because it changes into a cross and that shows well that you can close the text. The risk is that people think the plus adds something. For this sandbox that is fine. Test it with people before you use it in a real product, and choose the "i" with `icon="info"` if they do not understand it.

There is no property to turn the change of shape on or off. A property is for meaning or content. Movement is something the system decides once, so it is the same everywhere.

## 18. Icons that belong together change shape

*21 December 2026*

An eye that changes into a crossed-out eye shows that it is the same button in another state. This is in `ana-icon` and not in the password field, so every component gets it without extra code. [Morphicons](https://www.morphicons.com) makes the shapes in between, but we do not use its springs. They take longer than 300ms, and our own duration and easing keep everything the same. Only pairs that look alike change shape.

## 17. Icons come from Lucide, and only a few

*21 December 2026*

The simple lines of Lucide fit with Geist, and it is free to use. Only the icons we use are in the system, so people and AI choose from a short list. The names say what an icon means, like `delete`, and not how it looks. This way we can change the drawing later without changing the pages.

## 16. Controls are 36 pixels high

*21 December 2026*

Buttons of 44 with a text of 16 took too much attention next to the content. A button is now 36 high with a text of 14, and a small one is 28. Fields and avatars have the same heights, so everything in one row lines up. The text in a field stays 16, because an iPhone zooms in on a field with smaller text. On a touch screen, the area you can tap is 4 pixels larger at the top and at the bottom, so it is still 44.

## 15. A larger size for the title of a page

*21 December 2026*

22 looked small on a wide page, and an AI made up its own size of 48 because of that. The scale of 1.125 goes on with 25 and 28. 28 is now `3xl`, with a line height of 36, and it is the title of a page. This adds one size to decision 13.

## 14. A text style is also a class

*21 December 2026*

Figma had text styles, but code only had loose sizes. So the title of a page had to be styled by hand, and that breaks the rule that a template only sets the layout. Now every text style in Figma has a class with the same name. It is not a component, because a class works on any element, like `h1` or `p`.

## 13. The type scale has six sizes

*21 December 2026*

The sizes are 12, 14, 16, 18, 20 and 22. They come from a scale of 1.125, with 14 as the start. 11 is left out, because it is hard to read and almost the same as 12. Text that people read is 16, because that is what browsers use too. The line heights are 16, 20, 24, 26, 28 and 30, because 120% is too tight for more than one line.

The sizes are named in order, from `xs` to `2xl`. So 20, the size of a card heading, was `lg` and is now `xl`.

## 12. Text has a contrast of 7:1

*21 December 2026*

The usual minimum is 4.5:1. White on the first blue reached 6:1, but it still looked weak on a button. So the rule is now 7:1 for all text, except disabled text.

## 11. The motion tokens go in Figma too

*21 December 2026*

This replaces decision 5. Figma has variable types for time and easing, and prototypes and animations can use them. So the same values now live in both places.

## 10. Themes are a real layer

*21 December 2026*

This replaces the part about themes in decision 6. Themes add a layer to the Figma variables, and that is easier to build in from the start. A theme holds a scale of greys and a scale of the main colour, not one colour for each job. This way light and dark are only written once, and not again for every theme.

## 9. No contribution model

*21 December 2026*

This is a sandbox for one person, so there is nobody to agree with. Steps and reviews would only slow down playing. This stays the way it is.

## 8. Light and dark are modes, a different look is a theme

*21 December 2026*

"Theme" first meant light and dark, but it fits a different look better than "brand" does. Figma also uses the word mode for light and dark.

## 7. Experiments have no rules

*21 December 2026*

Rules make a system steady, but they also stop you from finding new things. `src/experiments` is not checked, and nothing in it is exported. What works can become a component later.

## 6. No theme layer and no component tokens yet (partly replaced by 10)

*21 December 2026*

There is one theme, and no component needs a value of its own. An extra layer would only add steps. Look at the "Three themes" experiment first. Add a layer when a second theme is real.

## 5. The motion tokens stay in code (replaced by 11)

*21 December 2026, replaced by decision 11*

They describe time and movement, and the Figma components only show how something looks when it is still.

## 4. Hover is instant, press moves

*21 December 2026, changed for links by decision 44*

People hover all day, so a fade makes everything feel slow. A press happens once and needs an answer.

## 3. Tokens follow the Design Tokens format

*21 December 2026*

The files use version 2025.10, because that version is stable. The newer draft says not to build on it yet. Other tools can read the same files.

## 2. Plain JavaScript, no TypeScript

*21 December 2026*

It keeps the code short and easy to read. The comments in the code describe the properties, and Storybook and AI tools read those.

## 1. Code first, Figma follows

*21 December 2026*

The goal is to learn how AI takes a system from code to Figma. If the two differ, code is right, unless the difference is listed in `docs/figma.md`.
