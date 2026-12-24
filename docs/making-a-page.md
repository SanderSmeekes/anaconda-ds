# Making a page

How the example pages in `src/templates` and `src/prototypes` work, so you can make a new one without reading all the others first. The rules for what is on a page are in [CLAUDE.md](https://github.com/SanderSmeekes/anaconda-ds/blob/main/CLAUDE.md), and [Patterns](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/patterns.md) says how it works.

## The short version

1. A page is a function that gives back `html`. It gets one object with everything that someone filled in, and draws that.
2. There is no server. The page changes the object, and draws itself again.
3. To go to another page, use `goTo`. To send something, use `send`. You MUST NOT write your own.
4. Every page has one story, in the file of its folder.

```js
import { html } from 'lit';
import { goTo, page, send } from './commonroom.js';

export const namePage = (state) => {
  const save = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(await send(form.querySelector('[type="submit"]')))) return;
    goTo(form, () => donePage(state));
  };
  return page(html`
    <div class="task">
      <div class="title"><h1 class="ana-text-3xl-semibold" tabindex="-1">What is your name?</h1></div>
      <form @submit=${save}>
        <ana-text-field label="Name" name="name" required .value=${state.name} @input=${({ currentTarget }) => (state.name = currentTarget.value)}></ana-text-field>
        <ana-button-group label="Name"><ana-button type="submit">Save</ana-button></ana-button-group>
      </form>
    </div>
  `);
};
```

## What the pages share

These are in `src/templates/commonroom.js`.

| Name | What it does |
| --- | --- |
| `page(content, asked, part)` | A normal page, with the whole header. `part` is the link in the header that is on, like `'shop'` |
| `taskPage(content)` | A page in a task. The header only has the logo and the account |
| `goTo(element, draw, address)` | Goes to another page. It scrolls to the top, gives the title the focus, and lets the back button of the browser work in the prototype. Give it a function, so someone who comes back sees the newest version |
| `send(button, ms)` | Shows that the button is busy. Until it is done, nothing else on the page works. It gives back `false` if you have to stop |
| `me`, `myName()` | Who is logged in. That is Mia Chen, or someone who just made an account |
| `places` | The pages that a link like `#shop` can go to. Add a page here if people have to find it in the prototype |

## Which header?

| The page | Use |
| --- | --- |
| Is a step in a task, or the page that says it worked, like "Thank you, Mia" | `taskPage` |
| Changes one part of something that is already made | `taskPage` |
| Is one that people come back to, like their appointment or a project | `page` |
| Is for someone who is not logged in yet | `simpleHeader` |

Another site, like The Good Cut, has its own header with its own name. It goes in `src/prototypes`.

## Layout classes

These are in `src/templates/commonroom.css`. A page MUST use them before it makes its own.

| Class | What it does |
| --- | --- |
| `commonroom` | Around every page, also of another site. It has the background and the space at the sides |
| `task` | One column that is easy to read, for a form or one step. Put it straight in `main`, and then everything in `main` is in the middle of the page |
| `with-sidebar` | Next to `commonroom`, on a page with an `ana-sidebar`. From 960 pixels, the sidebar and `main` are next to each other |
| `title` | The title with the line below it |
| `project` | Two columns on a large screen, a wide one and a small one. Put a `part` in each |
| `part` | One column with cards below each other. Without it, a card gets as high as the column next to it |
| `muted` | Text that is less important |
| `small-image` | A small picture in a row |

## Changing something that is already sent

Keep two versions: what is saved, and what someone changes now. In `src/prototypes/appointments.js` these are `visit.booked` and `visit`.

1. When someone presses Change, start from what is saved.
2. While they change it, do not touch what is saved.
3. When they press Save, put the new one in its place, and say what changed.
4. If they go back or press "Do not change it", throw the new one away.

## Example data

- Use names and photos from `src/blocks/images/people.js`. You MUST NOT use a real person, a real address or a real brand.
- An email address ends in `example.com`.
- Time stands still, so every date is right. On Commonroom it is 23 December 2026, in Money 22 December 2026, at The Good Cut 14 January 2027, at Noor Mends 11 January 2027, and in the portfolio of Sam Bakker 11 January 2027. The two home pages say it in their story. A new site picks one day, and says so at the top of its data.
- An amount is in cents. `money()` writes it as €24.00.
