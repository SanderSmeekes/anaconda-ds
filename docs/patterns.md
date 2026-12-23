# Patterns

A pattern is how a few components work together, so someone can finish something. A page can look right and still work wrong. That is what this page is for.

Every pattern says when to use it, what happens step by step, and what goes wrong most of the time. The rules are the same ones as in `CLAUDE.md` and in the components, together in one place.

## A task in steps

**When:** someone has to answer three to six groups of questions in one order, like paying or booking. With one or two short groups, use one page.

**Look at:** [checkout](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-checkout--delivery), [booking a hairdresser](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-appointments--day-and-time) and [splitting a bill](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-money--split-people).

| Part | What it is | Rule |
| --- | --- | --- |
| Where you are | `ana-stepper` above the title, with `can-go-back` | It starts on the same line as the title. It is never in the middle |
| The question | One `h1`, like "When do you want to come?" | A step has one question. The title gets the focus when the step opens |
| What you chose before | One line of text below the title | More than one line goes in a card next to the form. On a phone that card is one line that opens |
| The answer | One column of fields, not wider than `--ana-size-page-text` | The look for a choice is in [Which component?](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/which-component.md) |
| Go on | A primary `ana-button` with `type="submit"` in an `ana-button-group` | It says what comes next, like "Choose delivery", and not "Next" |
| Go back | A `ghost` button next to it | It says where to, like "Back to address" |

What happens:

1. Someone presses the button to go on. It is never `disabled` because something is missing.
2. If something is missing, the error is below that field, and the focus goes to the first one.
3. If all is right, the next step opens at the top, and its title gets the focus.
4. If they go back, everything they filled in is still there, also in the steps after it.
5. The last button says what really happens, like "Pay €59.45". After that there is a page that says it worked.

What goes wrong:

- The header still has all its links, so people leave by accident. In a task, it only has the logo and the account.
- People only see a price or a last day after they sent it. Everything that helps them decide is on the page before the button.
- While the page sends something, "Change" still works, and it stops without a message. Nothing else works until it is done.
- An answer in step 1 makes an answer in step 3 impossible, and the page keeps both. Take away what does not count anymore, and say so.

## Choose something, and change it later

**When:** someone made a choice, and can come back to it, like an appointment, an address or a plan.

**Look at:** [your appointment](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-appointments--appointment) and [account settings](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-account--account-settings).

| It is | Use |
| --- | --- |
| A few things about one choice, that people can each change | One card with an `ana-list`. Every row has the name, the choice and "Change". It is a link if it opens a page, and a button if it opens a modal or a drawer |
| Things that nobody can change here | `ana-facts` in a card |
| One to three fields to change | An `ana-modal` or `ana-drawer` |
| More fields, or a list to choose from | Its own page, with only that one question |
| On or off, and it works right away | An `ana-switch` in the row |

What happens:

1. The link says what it changes to a screen reader too, like `aria-label="Change day and time"`.
2. What someone has now is already chosen. It stays like that until they save.
3. There is a button to save, and one that keeps the old choice, like "Do not change it".
4. They come back to the same place, and a message says what changed.

What goes wrong:

- Three small cards below each other for one choice. That is one card with three rows.
- If someone chooses more than one thing from a list, the chosen ones move to the top. Everything stays in its place, and the control shows a check.

## Choose a few things, and say something about each

**When:** someone chooses one or more things from a short list, and you need to know something about each one. Like what goes back to a shop, and why.

**Look at:** [the example of the checkbox group](https://sandersmeekes.github.io/anaconda-ds/?path=/story/components-checkbox-group--with-a-question-for-each).

| Part | What it is | Rule |
| --- | --- | --- |
| The things | `ana-checkbox-group` with `variant="card"` | They stay together and in the same order. Nothing opens between them |
| The questions | One `ana-select` for each thing, below the group | Only for what is chosen. The label names the thing, like "Why do you send back the print?" |
| What it means | One line above the button, like "You get €24.00 back" | It has `role="status"`, so a screen reader hears it when it changes |

What happens:

1. Someone chooses a thing. Its question comes below the group, in the order of the list. The focus stays on the checkbox.
2. If they take the thing away, its question goes away, and the answer does not count anymore.
3. If something is missing, the error is below that field.

What goes wrong:

- The question opens inside the list. Then all things after it move down, and people do not see that there is more to choose.
- The question says "Why?" three times. With a screen reader, nobody knows which one it is about.

## What happens after you save

**When:** always, after someone changed, sent or deleted something.

Take the first row that fits.

| After it | Use | Like |
| --- | --- | --- |
| Something went wrong | An error below the field. If it is not about a field, an `ana-banner` with `tone="critical"` | "Your card was not accepted" |
| People stay on the page, and see the form | `done` on the button | "Saved" |
| People go to a page that is about it | The title of that page | "You are booked for Wednesday 20 January, 16:00" |
| People go back to a list or an overview | An `ana-toast` | "Changed to Friday 22 January, 16:30" |
| Something is gone, and it can come back | An `ana-toast` with "Undo" | "Sam is not in the team anymore" |

What happens:

1. The button shows `loading` while it works. It does not do the same thing twice if someone presses again.
2. Deleting or ending something asks first, in an `ana-modal`. The button in it says what it does, like "Delete photo".
3. A screen reader hears the same message. A toast, a banner and `done` do that by themselves.
4. If the control is gone, the focus goes to the title, or to the next row.

What goes wrong:

- Two messages about the same thing, like a toast and a new title. One is enough.
- "Success!" does not say what changed.
- A toast about something that went wrong. It goes away before people read it.

## When do you make a new pattern or component?

| You see the same thing | Do this |
| --- | --- |
| On one page | Leave it on that page |
| On two pages | Use the same words and the same order. Do not make anything yet |
| On three pages or more | Make a component if it is one part, or write a pattern here if it is a few parts together |
