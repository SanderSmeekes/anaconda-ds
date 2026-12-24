# Choose a few things, and say something about each

**When:** someone chooses one or more things from a short list, and you need to know something about each one. Like what goes back to a shop, and why.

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
