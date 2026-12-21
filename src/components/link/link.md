```html
<a class="ana-link" href="/privacy">Read how we keep it safe</a>
```

## Link or button?

| It | Use |
| --- | --- |
| Goes somewhere, like "Forgot your password?" | `<a class="ana-link" href="…">` |
| Does something, like "Get 50% off" | `ana-button`. In a message, with `variant="text"` |

In a message they look the same, but a screen reader says which one it is. People can also open a link in a new tab, or copy it.

## Rules

- It **MUST** have an `href`. Without one, the keyboard skips it.
- It **MUST NOT** start an action. Use `ana-button` for that.
- The text **MUST** say where it goes, so never only "Click here". A screen reader can read all links in a list, without the text around them.
- It **SHOULD NOT** open a new tab. If it has to, say so in the text.

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves to the link. |
| Enter | Opens the link. |
