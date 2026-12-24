# Component API

The API of a component is everything you can set or listen to: its properties, slots and events. This page has the choices that count for all components. For one component, open its own page.

Some of these choices have a longer story. Those have a number, and you find them in [Decisions](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/decisions.md).

## The short version

1. A property is for meaning or content, never for a detail of the style.
2. The same thing has the same name in every component.
3. Text is a property. Anything that can hold other elements is a slot.
4. The default is the most common choice, and everything you turn on is off at first.
5. Events have the names that the browser already uses.
6. Figma uses the names from the code.

## Properties

| We decided | Why |
| --- | --- |
| A property is for meaning or content. There is no `morph`, `animated` or `color` | The system decides the style once, so it is the same everywhere (decision 19) |
| `variant` picks one of the looks of the same component, `tone` says what it means | They are two different questions. A button has a `variant` that asks for more or less attention, an accordion has one that fits its place, and a badge has a `tone` |
| Options are words, like `primary`, `sm` or `start` | You can read them, and the look can change without a new name |
| Sides are `start` and `end`, not left and right | They also work in a language that goes from right to left. If only a short text fits there, like the price of an `ana-radio` or the amount of an `ana-meter`, `end` is a property and not a slot |
| `name` is only for forms | One name had three meanings. A person on an avatar is its `label`, and the drawing on `ana-icon` is `icon`, like on a button (decision 30) |
| `label` is always the name of the part, also when you cannot see it | It is the same question: what is this called? Only the place differs, on the screen or in a screen reader (decision 30) |
| Only `sm` and `md` as sizes | Nothing needed more yet. They are the same heights in every component (decision 16) |
| Something you turn on is off by default, like `disabled` or `loading` | In HTML, you turn something on by writing its name. There is no way to write "off" |
| No property for hover, focus or pressed | The browser already knows these. In Figma they are the variant `state` |
| The error text and the error state are one property, `error` | If `error` has text, the field is in the error state. A red field without a reason cannot happen |
| An icon is chosen by what it means, like `delete` | The drawing can change later without changing the pages (decision 17) |
| `placement` on a drawer only counts on a larger screen | On a phone it always comes from the bottom, so nobody has to set that by hand |
| No placeholder on a field | It disappears when you type, and it looks like the field is already filled in. Use `help`. The search and the prompt are the exceptions: they have no text above them, so they show their `label` in the field (decisions 38 and 102) |

## Names we use again

Look here before you add a property. These names are in two or more components.

| Property | What it means | Components |
| --- | --- | --- |
| `label` | The name of the part. You see it, or screen readers say it if there is no text to see | `ana-avatar`, `ana-breadcrumb`, `ana-breadcrumb-item`, `ana-button-group`, `ana-carousel`, `ana-checkbox`, `ana-checkbox-group`, `ana-chip`, `ana-embed`, `ana-fact`, `ana-file-upload`, `ana-filter`, `ana-filter-option`, `ana-icon`, `ana-menu`, `ana-menu-item`, `ana-meter`, `ana-nav-icon`, `ana-nav-item`, `ana-prompt`, `ana-quantity`, `ana-radio`, `ana-radio-group`, `ana-search`, `ana-search-result`, `ana-select`, `ana-sidebar-group`, `ana-sidebar-item`, `ana-skeleton`, `ana-slider`, `ana-spinner`, `ana-step`, `ana-stepper`, `ana-switch`, `ana-tab`, `ana-table`, `ana-table-sort`, `ana-tabs`, `ana-text-area`, `ana-text-field`, `ana-timeline`, `ana-toggletip` |
| `help` | Extra help under the control or the title. It disappears when it is empty | `ana-accordion-item`, `ana-checkbox`, `ana-checkbox-group`, `ana-file-upload`, `ana-menu`, `ana-meter`, `ana-radio`, `ana-radio-group`, `ana-search-result`, `ana-select`, `ana-sidebar`, `ana-slider`, `ana-step`, `ana-switch`, `ana-text-area`, `ana-text-field` |
| `error` | What went wrong and how to fix it. Replaces the help | `ana-checkbox`, `ana-checkbox-group`, `ana-file-upload`, `ana-radio-group`, `ana-select`, `ana-text-area`, `ana-text-field` |
| `end` | A short text at the end of the row, like a price | `ana-checkbox`, `ana-meter`, `ana-radio`, `ana-sidebar-item`, `ana-slider` |
| `value` | What someone typed or chose, or what the form sends | `ana-checkbox`, `ana-filter-option`, `ana-prompt`, `ana-quantity`, `ana-radio`, `ana-radio-group`, `ana-search`, `ana-select`, `ana-slider`, `ana-text-area`, `ana-text-field` |
| `checked` | Whether it is on | `ana-checkbox`, `ana-switch` |
| `disabled` | Blocks it | `ana-button`, `ana-checkbox`, `ana-file-upload`, `ana-prompt`, `ana-quantity`, `ana-radio`, `ana-radio-group`, `ana-select`, `ana-slider`, `ana-switch`, `ana-text-area`, `ana-text-field` |
| `name` | The key when the form is sent, and nothing else | `ana-checkbox`, `ana-file-upload`, `ana-filter`, `ana-prompt`, `ana-quantity`, `ana-radio-group`, `ana-search`, `ana-select`, `ana-slider`, `ana-switch`, `ana-text-area`, `ana-text-field` |
| `min` | The lowest number, or the first date | `ana-quantity`, `ana-slider`, `ana-text-field` |
| `max` | The highest number, or the last date | `ana-quantity`, `ana-slider`, `ana-text-field` |
| `loading` | It is busy, so wait for the answer | `ana-button`, `ana-prompt`, `ana-search` |
| `src` | Address of an image | `ana-avatar`, `ana-embed`, `ana-search-result` |
| `href` | Where it goes | `ana-app-header`, `ana-breadcrumb-item`, `ana-menu-item`, `ana-nav-icon`, `ana-nav-item`, `ana-search-result`, `ana-sidebar`, `ana-sidebar-item`, `ana-timeline-item` |
| `brand` | Name of the site or the app | `ana-app-header`, `ana-sidebar` |
| `here` | Whether this is where someone is now | `ana-nav-item`, `ana-sidebar-item` |
| `type` | The same as `type` in HTML: what a button does in a form, or what kind of text a field takes. The text field also has `amount`, and its `date` is the one of the browser | `ana-button`, `ana-text-field` |
| `variant` | Which of its looks it has. The component works the same in all of them | `ana-accordion`, `ana-button`, `ana-card`, `ana-carousel`, `ana-checkbox`, `ana-checkbox-group`, `ana-file-upload`, `ana-radio-group`, `ana-skeleton` |
| `tone` | What a message or status means: `neutral`, `info`, `positive`, `warning` or `critical` | `ana-badge`, `ana-banner` |
| `required` | Someone must fill it in before the form is sent | `ana-checkbox`, `ana-checkbox-group`, `ana-file-upload`, `ana-radio-group`, `ana-select`, `ana-text-area`, `ana-text-field` |
| `optional` | People can skip it, and it says so | `ana-file-upload`, `ana-select`, `ana-text-area`, `ana-text-field` |
| `size` | `sm` or `md`. The avatar and the spinner also have `lg` | `ana-avatar`, `ana-button`, `ana-icon`, `ana-quantity`, `ana-spinner` |
| `icon` | Which icon you see | `ana-button`, `ana-icon`, `ana-menu-item`, `ana-meter`, `ana-nav-icon`, `ana-sidebar-item`, `ana-toggletip` |
| `count` | A number that belongs to it. Leave it empty to hide it | `ana-filter-option`, `ana-nav-icon` |
| `orientation` | Next to each other or below each other: `horizontal` or `vertical` | `ana-button-group`, `ana-stepper` |
| `placement` | The side where something is or opens | `ana-drawer`, `ana-menu`, `ana-switch`, `ana-toggletip`, `ana-tooltip` |
| `heading` | The title | `ana-drawer`, `ana-menu`, `ana-modal`, `ana-timeline-item` |
| `open` | Whether it is open | `ana-accordion-item`, `ana-drawer`, `ana-embed`, `ana-modal`, `ana-tab`, `ana-toast` |

## Slots

| We decided | Why |
| --- | --- |
| The main content has no name, so it goes straight in the element | It reads like normal HTML: `<ana-button>Save changes</ana-button>`. That is why a button and a badge have no `label` in code. Figma has no text without a name, so there it is `label` (decision 30) |
| `start` and `end` are the places before and after the text, in a row or next to a title | The same words as for sides, so you only learn them once |
| Buttons go in the slot `actions`, in every component that has them | You always know where they go, and the space around them is right |
| The most important button comes first | It is the first one you read and the first one you reach with the keyboard |
| A slot that is empty takes no space | You do not need a property to hide it |
| The heading of a card is a slot, the heading of a modal and a drawer is a property | A card can be anywhere, so the page picks the level, like `h2` or `h3`. A modal and a drawer always start with an `h2` |

## Events

| We decided | Why |
| --- | --- |
| We use names from the browser: `change`, `input`, `close`, `toggle` and `cancel` | People and AI already know them |
| `cancel` means that someone wants to stop what is running. The component does not stop it, because only the page knows how | The browser has the same name, for a dialog and for choosing a file (decision 102) |
| An event carries no data. Read it from the component, like `checked` or `value` | There is only one place that knows the answer |
| A button has no event of its own. Listen to `click` | The browser already has it |

## HTML and the keyboard

| We decided | Why |
| --- | --- |
| Inside is the real element, like `button`, `input` or `dialog` | The browser then does the keyboard and the screen reader for us |
| Fields and choices work in a normal form | You only need a `name`, no extra code |
| A button with only an icon still has a text, with `icon-only` | Screen readers need it |
| A loading button keeps its focus and its width | Nothing jumps, and people do not lose their place |

## One component or two?

| We decided | Why |
| --- | --- |
| Modal and drawer are two components | They share their code, but you choose them for another reason |
| Tooltip and toggletip are two components | One opens on hover, the other when you press it. Only the second works on a phone |
| Text field and text area are two components | Enter does something else, one grows and the other does not, and a `type` like `password` only fits one line (decision 21) |
| Text area and prompt are two components | Enter does something else, and a prompt has its own button to send and to stop (decision 102) |
| App header and sidebar are two components | You choose them for how many pages there are, and a page has one of them (decision 103) |
| An amount of money is a `type` of the text field | It is one line with the same label, help and error, like a password. Only the sign and the way it reads the number are extra (decision 72) |
| Switch and checkbox are two components | A switch works right away, a checkbox waits until you save |
| A button with only an icon is the same component as a button | It does the same thing, so it only needs `icon-only`. In Figma it is separate, so you see fewer variants in one place |
| A block is never a component | It is a few components, filled in for one job. In Figma you copy it |

## Figma

Properties have the same name in Figma and in code. Some exist on only one side, like `state` and `show help` in Figma, or `type` in code. The full list is in [Working in Figma](https://github.com/SanderSmeekes/anaconda-ds/blob/main/docs/figma.md).

## Language

| We decided | Why |
| --- | --- |
| A component takes the language from the nearest `lang`, like `<html lang="nl">`. There is no property for it | A page needs `lang` anyway, for screen readers, so you cannot forget it on one component (decision 101) |
| The words that a component says by itself are in `src/components/words.js`, in every language | You can read a language in one place |
| Without a `lang`, or with a language that we do not have, it is English | Something that you can read is better than nothing |
| `addLanguage` adds a language, or changes the words of one | A product can have a language that we do not have |

```js
import { addLanguage } from 'anaconda-ds';

addLanguage('de', { locale: 'de-DE', optional: 'Optional', close: 'Schließen' });
```

A word that you leave out stays in English. `locale` is for dates, amounts and lists.

## Still open

Nothing right now. If something does not follow the choices above, write it here and make an issue.

A toggletip has no `open`, on purpose. No page needs to open one from the outside. If one does, it works the same as on a modal.
