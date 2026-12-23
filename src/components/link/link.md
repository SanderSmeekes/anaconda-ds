## When to use it

Use a link when someone goes to another page or another place on the page, like "Forgot your password?". To start an action, use `ana-button`.

It is the normal link of the browser with a class: `<a class="ana-link">`. There is no element called `ana-link`.

```html
<a class="ana-link" href="/privacy">Read how we keep it safe</a>
```

## Link or button?

| It | Use |
| --- | --- |
| Goes somewhere, like "Forgot your password?" | `<a class="ana-link" href="…">` |
| Does something, like "Get 50% off" | `ana-button`. In a message, with `variant="text"` |

A link "Change" is fine, if it opens a page where people change something. It only goes there, and nothing changes until they save. If "Change" opens a modal, a drawer or a menu, it is an `ana-button`.

In a message they look the same, but a screen reader says which one it is. People can also open a link in a new tab, or copy it.

## A card that goes somewhere

```html
<ana-card variant="plain">
  <img slot="media" src="museum.svg" alt="" />
  <h2 slot="heading"><a class="ana-link ana-link-card" href="/museum">A museum ticket in two steps</a></h2>
  <p>We took three steps out of the form.</p>
</ana-card>
```

With `ana-link-card`, the link in the title lies over the whole card. You can press all of it, but it is still one normal link: one stop with the keyboard, and a screen reader only reads the title.

There is no line below the title, also not when you point at it. The picture moves a little and gets darker. A card without a picture gets a stronger edge.

## Rules

- It **MUST** have an `href`. Without one, the keyboard skips it.
- It **MUST NOT** start an action. Use `ana-button` for that.
- The text **MUST** say where it goes, so never only "Click here". A screen reader can read all links in a list, without the text around them.
- `ana-link-card` **MUST** be on the link in the `heading` of an `ana-card`, and nowhere else. The text of that card **MUST NOT** have other links, because they are below it.
- It **SHOULD NOT** open a new tab. If it has to, say so in the text.

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves to the link. |
| Enter | Opens the link. |
