# What happens after you save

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
