# Choose something, and change it later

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
