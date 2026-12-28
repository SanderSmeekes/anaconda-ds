# What you really get

**When:** someone chooses between two to six options, and each one ends with another amount, because something is added or taken off. Like money back or shop credit, a way to pay with a fee, or a trip that you cancel. If the price is only the price, `end` on the option is enough.

| Part | What it is | Rule |
| --- | --- | --- |
| The options | `ana-radio-group` with `variant="card"` | The question says what it is about, like "How do you want your money back?" |
| The amount | `end` on the `ana-radio` | It is what someone gets or pays in the end, after everything that is added or taken off |
| Why it is that amount | `help` on the same option | It has the full amount and what is taken off, like "€24.00, minus €4.50 for sending it back" |
| What comes with it | The same `help` | How long it takes, or until when it works, like "Use it before 1 January 2028" |
| Go on | A primary `ana-button` with `type="submit"` | It says the amount of the option that is chosen, like "Get €19.50 back" |

What happens:

1. Nothing is chosen when the page opens, so nobody gets the option that is best for the shop by accident. If they chose one before, that one is chosen.
2. Someone chooses an option. The button says what they get, with the same amount as the option.
3. If nothing is chosen, the error is below the options, and the focus goes to the first one.
4. While it is sent, the options do not work.
5. After that, the title says the same amount again, and the text below it says when it comes.

What goes wrong:

- The option says €24.00, and the €4.50 that is taken off is only on the next page or in the small print. People feel tricked, also when it is only a little.
- The option says €19.50, and not why. People think that it is a mistake, and send a message to ask.
- People have to do the sum themselves, because one option says what is taken off and the other one says what is left. All options show the same kind of amount.
- The page calls one option the best, and it is only the best for the shop. Say what is different, and let people choose.
