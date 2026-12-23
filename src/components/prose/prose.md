## When to use it

Use it for long text that people read from top to bottom, like an article or the conditions. For a few lines in a card or a form, use the text classes.

It is a class on a normal element: `<div class="ana-prose">`. There is no element called `ana-prose`.

```html
<div class="ana-prose">
  <h2>The form asked too much</h2>
  <p>We looked at 20 people who bought a ticket.</p>
  <blockquote>I only wanted to see a painting.</blockquote>
</div>
```

It styles `p`, `h2`, `h3`, `ul`, `ol`, `strong` and `blockquote`. A link in it still needs the class `ana-link`.

## Rules

- It **MUST** only be for text that people read from top to bottom. Text in a card or a form uses the text classes.
- The first title in it **MUST** be an `h2`, because the page already has an `h1`.
- A `blockquote` **MUST** be something a person really said or wrote. Say who, in a `footer`.
- An image or a video goes between two parts, in an `ana-media`.

## Keyboard

The keyboard skips text. It only stops at the links in it.
