# A task in steps

**When:** someone has to answer three to six groups of questions in one order, like paying or booking. With one or two short groups, use one page.

**Look at:** [checkout](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-checkout--delivery), [booking a hairdresser](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-appointments--day-and-time) and [splitting a bill](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-money--split-people).

| Part | What it is | Rule |
| --- | --- | --- |
| Where you are | `ana-stepper` above the title, with `can-go-back` | It starts on the same line as the title, and is not centred above it |
| The question | One `h1`, like "When do you want to come?" | A step has one question. The title gets the focus when the step opens |
| What you chose before | One line of text below the title | More than one line goes in a card next to the form. On a phone that card is one line that opens |
| The answer | One column of fields in the middle of the page, not wider than `--ana-size-page-text` | The look for a choice is in [Which component?](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/which-component.md) |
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
