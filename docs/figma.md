# Working in Figma

Read this before you change anything in the [Figma file](https://www.figma.com/design/DmGQUQxDJgnOhqhzgy2rjn/Anaconda-DS). The rules in [CLAUDE.md](https://github.com/SanderSmeekes/anaconda-ds/blob/main/CLAUDE.md) count here too.

## The most important rules

- You MUST follow the code. If Figma and code are different, code is right, unless the difference is in the list at the end of this page.
- You MUST use the names from the code for variables, components and properties.
- You MUST keep the links between the layers. You MUST NOT copy a value that is a link in the token file.
- You MUST use a text style for text in a component. The exceptions are under Variables.
- You MUST change the native spec next to a component if you add or change a property. You MUST NOT draw a spec with frames and text layers.
- You MUST NOT make a block a component or a variant. It is an example to copy.
- You MUST NOT report a difference from the list at the end of this page as a mistake.

## How to work

Work in this order: variables, then components, then the Overview page, then the templates. Finish and check one component before you start the next.

## Variables

| File | Collection | Modes |
| --- | --- | --- |
| `tokens/primitives.tokens.json` | Primitives | Value |
| `tokens/theme.*.tokens.json` | Theme | Glossy, Basic, Fern, Bubble |
| `tokens/structure.tokens.json` | Structure | Value |
| `tokens/color.light.tokens.json`, `tokens/color.dark.tokens.json` | Color | Light, Dark |

- Keep the names, with a slash for each level: `color.action.primary.default` becomes `color/action/primary/default`.
- A Color variable points to a Theme or Primitives variable, a Theme colour points to a Primitives variable, and some Structure variables point to a Theme variable.
- Copy `$description` to the variable description.
- In a component description, use curly quotes. Figma changes straight quotes to `&quot;`.
- Set the code syntax for Web to the CSS name, like `var(--ana-color-action-primary-default)`.
- Hide the Primitives and Theme collections from publishing. People still switch the theme with the modes of the Theme collection, so check that this works before you go on.
- Motion tokens go in Figma too. A duration or a delay is a variable of the type timing, in seconds, so `120ms` becomes `0.12`. An easing is a variable of the type easing. A scale or a blur is a number.
- Every size has two text styles, like `text/md/regular` and `text/md/semibold`. The font, weight, size and line height of a style are all variables. If you add a size, add both styles.
- Text in a component uses a text style. The label of `ana-button` and the initials of `ana-avatar` do not: they need the vertical trim to be in the middle, and a text style would switch that off. Connect those to the four font variables.
- When you clone a component or a layer with the Plugin API, the copy loses its links to component properties. Link them again, and check in an instance that changing the property changes the layer.
- Centre short text on its capitals: set the vertical trim of the text to cap height.
- Use the names of the fonts without "Variable", because Figma does not know those.

## Components

| Component | Variant properties | Boolean | Text | Slots |
| --- | --- | --- | --- | --- |
| `ana-app-header` | `breakpoint` | `show logo`, `show search`, `show context`, `show action`, `show account` | `brand`, `context` | |
| `ana-button` | `variant` (also `text`), `size`, `state` | `show icon` | `label` | |
| `ana-button icon-only` | `variant`, `size`, `state` | | | |
| `ana-checkbox` | `checked`, `state` | `show help` | `label`, `help`, `error` | |
| `ana-radio` | `checked`, `state` | `show help` | `label`, `help` | |
| `ana-radio-group` | | `show help`, `show error` | `label`, `help`, `error` | `options` |
| `ana-button-group` | `orientation` | | | `buttons` |
| `ana-avatar` | `size`, `type` | | `initials` | |
| `ana-badge` | `tone` | | `label` | |
| `ana-text-field` | `state` | `show help`, `show password button` | `label`, `help`, `error`, `value` | |
| `ana-switch` | `checked`, `state`, `placement` | `show help` | `label`, `help` | |
| `ana-card` | `variant`, `width` | `show media`, `show end`, `show actions` | `heading` | `end`, `content`, `actions` |
| `ana-tooltip` | `placement` | | `text` | |
| `ana-toggletip` | `open`, `state`, `placement` | | `text` | |
| `ana-banner` | `tone` | `show actions` | `message` | `actions` |
| `ana-select` | `state` | `show help` | `label`, `help`, `error`, `value` | |
| `ana-text-area` | `state` | `show help` | `label`, `help`, `error`, `value` | |
| `ana-modal` | | `show actions` | `heading` | `content`, `actions` |
| `ana-drawer` | `screen`, `placement` | `show actions` | `heading` | `content`, `actions` |
| `ana-list` | | | | `rows` |
| `ana-list-item` | | `show help`, `show line`, `show start`, `show end` | `label`, `help` | `start`, `end` |
| `ana-divider` | | | | |
| `ana-accordion` | `variant` | | | `items` |
| `ana-accordion-item` | `variant`, `open`, `state` | `show help`, `show line` | `heading`, `help` | `content` |
| `ana-tabs` | `more` | | | `tabs`, `content` |
| `ana-tab` | `open`, `state` | | `label` | |
| `ana-stepper` | `orientation`, `width` | | `count`, `name` | `steps` |
| `ana-step` | `orientation`, `status` | `show help`, `show line before`, `show line after` | `label`, `help`, `number` | |
| `ana-search` | `state` | `show focus` | `label`, `value` | |
| `ana-search-result` | `state` | `show help`, `show image` | `label`, `help` | |
| `ana-radio card` | `checked`, `state` | `show help`, `show end` | `label`, `help`, `end` | |
| `ana-breadcrumb` | `width` | | `above` | `items` |
| `ana-breadcrumb-item` | `type`, `state` | | `label` | |
| `ana-menu` | `open` | `show heading`, `show help` | `heading`, `help` | `rows` |
| `ana-menu-item` | `state` | `show icon`, `show line` | `label` | |
| `ana-filter` | | `show all` | | `options` |
| `ana-filter-option` | `checked`, `state` | `show count` | `label`, `count` | |
| `ana-table` | `width` | | | `rows` |
| `ana-table-sort` | `direction`, `state` | | `label` | |
| `ana-toast` | | `show action` | `message` | |
| `ana-timeline` | | | | `items` |
| `ana-timeline-item` | `state` | `show line` | `time`, `heading` | |
| `ana-media` | | `show caption`, `show credit` | `caption`, `credit` | |

Next to every component is a native Figma spec, called `ana-button spec` for the button, with its properties, events and keys, and where each one exists: in Figma, in code or in both. The text comes from the comments in the component file. Edit it with `figma.spec`.

The page `Blocks` has the same blocks as `src/blocks/` in Storybook, in the same folders, as filled instances. If you add, rename or change a block, change it in both places, and keep the Figma link in the description of the story correct.

Only in code for now: `ana-bento`, `ana-carousel`, `ana-checkbox-group`, `ana-chip`, `ana-embed`, `ana-fact`, `ana-facts`, `ana-file-upload`, `ana-meter`, `ana-nav-icon`, `ana-nav-item`, `ana-prompt`, `ana-quantity`, `ana-sidebar`, `ana-sidebar-group`, `ana-sidebar-item`, `ana-skeleton`, `ana-slider`, `ana-spinner`. If you add a component in code, put it in the table above, or in this line.

These differences between Figma and code are on purpose:

- A property that starts with `show`, like `show help`, exists only in Figma. In code, a part disappears when it is empty.
- `breakpoint` on `ana-app-header` exists only in Figma. In code, the header changes with its own width. The button, the search and the logo are slots in code. In Figma, swap the logo with the property `logo`.
- `state` exists only in Figma. It covers hover, focus, disabled and loading. In code, hover and focus come from the browser, and `disabled` and `loading` are properties.
- Each icon is a component in Figma, like `ana-icon/add`. The button has an instance swap `icon`, and the text field `password icon`. An icon is one filled shape there, so it keeps its colour when you swap it and it scales well.
- `ana-button icon-only` is one component with `ana-button` in code. There, the property `icon-only` does this.
- An option with `variant="card"` on `ana-radio-group` is a separate component in Figma, `ana-radio card`. Put 8 between the options.
- The narrow `ana-breadcrumb` is a variant in Figma. In code it goes by itself.
- `open` on `ana-menu` exists only in Figma, to show the list. In code, its `placement` decides on which side the list lines up. `show line` on `ana-menu-item` is `separate` in code.
- The glow of Glossy has a lower number in Figma than in code, 0.24 and not 0.42. Figma draws a stronger shadow, so this looks the same.
- The text below the heading of `ana-timeline-item` is only in code for now. In code, the last item has no line by itself.
- In code, you put a normal HTML `table` in `ana-table`. Figma has no table, so there it is made of `ana-table row` and `ana-table cell`, and on a phone of `ana-table block` and `ana-table fact`.
- `ana-toast` has one button in Figma, `show action`. In code that is the slot `actions`.
- The slots `start` and `end` on `ana-accordion-item` are only in code for now, and so are the icons `bank`, `bills`, `card`, `dark`, `entertainment`, `food`, `light`, `menu`, `security`, `send`, `stop` and `travel`.
- The templates Project detail, Shop, Product, Money, Parcels, Appointments, Repairs and Portfolio, and the slot `links` of `ana-app-header`, are only in code for now. The header, Article overview and Project overview look different in code (issue 40). The cart is white in Figma, and has the same background as the other steps in code.
- `ana-filter` looks different in code: a first option "All", no icons, and a dark option if it is on. `show all` in Figma was the button that this replaces.
- A checkbox with `variant="card"` is only in code for now.
- An empty text area has room for three lines in code, and for five in Figma.
- In the theme Bubble, a checkbox is a bit rounder in Figma. In code the corners stop at 5 pixels, so it never looks like a radio.
- The type `amount` of `ana-text-field`, with the sign of the currency, is only in code for now.
- `ana-text-field` also has the `error` state in Figma. In code, the error state starts when `error` has text.
- `label` on the button and badge is the default slot in code. The default text of the button in Figma is "Button".
- A field has no placeholder on both sides, only `ana-search` and `ana-prompt` show their `label` in the field. The type `password` exists only in code. In Figma, type dots in `value`.
- The label of a loading button has no fill in Figma. It only keeps the width of the button.
- The heading of `ana-card` is a text property in Figma, so it is easy to change. In code it is a slot.
- `width` on `ana-card` exists only in Figma. Use `narrow` only on a phone. In code this goes by itself. Cards in one row MUST have the same `width`.
- In the block Person, the avatar is next to the heading in code. In Figma it is in the content, because the heading is a text property.
- `ana-search-panel` is a component in Figma, to put below the search. In code it is a part of `ana-search`.
- The class `ana-link-card` is only in code. In Figma, nothing shows that you can press all of a card.
- In Figma, a step gets its `status`, `number` and lines by hand. In code they come from `current` on `ana-stepper`. The width `narrow` goes by itself in code, and so does `more` on `ana-tabs`.
- In Figma, the content of the open tab is a slot of `ana-tabs`. In code it is inside `ana-tab`.
- An inline `ana-accordion` sticks out 12 above and below in code, so the first title lines up. Figma cannot do that.
- The credit of `ana-media` is on its own line in Figma. In code it comes right after the caption.
- In Figma, the light of Glossy is a group of colours, `color/gloss`, with effect styles in `gloss/`. In code it is calculated from a few numbers. In the other themes these colours are see-through. If you change a number or a colour of Glossy in code, change them in Figma too.
- Figma only counts a negative spread of a shadow if the frame clips its content. So a button clips, except with a focus ring. With a ring, the look of the part is on its own layer, `surface`, so the light does not fall on the ring.
- `radius/focus/sm`, `md` and `tall` exist only in Figma. They are the radius plus 2, for the focus ring. In code the browser adds that by itself. If you change a radius, change this one too.
- `gloss/focus` is a bit simpler in Figma: only the glow around the ring.
- The shadows are effect styles in Figma, `shadow/raised` and `shadow/floating`, because a variable cannot hold a shadow.
- The image of `ana-card` is a slot in code. In Figma, change the fill of the layer `image`. The slot `media-end`, for a drawing at the bottom, is only in code for now.
- `type` on `ana-avatar` exists only in Figma, with the options `initials`, `photo` and `empty`. In code this depends on `src` and `label`, and the initials come from `label`.
- `label` on `ana-button-group` exists only in code, for screen readers.
- On a phone, the buttons in `ana-button-group` and in the actions of a modal or drawer fill the line. That is only in code for now.
- The size `4xl`, for one big number, is only in code for now.
- The class `ana-prose` is only in code. The template Article shows how it looks in Figma.
- The class `ana-link` is only in code. A link is text, not a component.
- `screen` on `ana-drawer` exists only in Figma. In code the drawer comes from the bottom below 600 pixels.
- `open` on `ana-toggletip` exists only in Figma, to show the text. Its `label` is only in code, for screen readers.
- `ana-modal` and `ana-drawer` are only the panel in Figma. The page `ana-modal` has a frame with the dark layer behind it.
- The options of `ana-select` are only in code. In Figma you see the chosen one in `value`.
- The button in `ana-banner` is the variant `text` with the colour of the message as an override. In code it takes that colour by itself.
- `ana-divider` is a component in Figma and a class on `<hr>` in code.
- In code, `ana-list` draws the lines between rows. In Figma, turn the line off on the first row, and put an `ana-divider` between rows that are not an `ana-list-item`, like switches.
- In Figma the last `ana-list-item` has 12 pixels of space below it. In code the list takes it away from the last row. A Figma component cannot know which row is last.
- The pressed state is not a variant in Figma. It is movement, not a new look.
- `ana-tooltip` in Figma is only the hint. In code it also holds the control.
- `type`, `name`, `autocomplete` and `description` on the button and the text field exist only in code. They do not change how anything looks.
