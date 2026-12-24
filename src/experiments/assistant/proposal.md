# A talk with an agent: the proposal

More and more products have an assistant, and Anaconda has nothing for it. This page says what I would build, and why. The first part, `ana-prompt`, is in the system now ([look at it](?path=/docs/components-prompt--docs)). The rest is not. Try it first: [the assistant of Doormat](?path=/story/experiments-assistant--try-it).

## The idea

**An answer is a list of parts, and most parts are components that we have already.** A model does not send one text. It sends words, says what it does, asks something, or shows something from the page. If every part has its own look, one frame is enough for all of them.

So we do not make "a chatbot". We make a few small things that also work without AI, like for two people who write to each other. That is why no name has `ai` in it.

| What a model sends | What people see | What it is |
| --- | --- | --- |
| Words, a few at a time | Text that grows | New: `ana-message` |
| "I use a tool", and what came back | One line, "Asks Blue Van where it is". After that, "Looked at 2 places", and you can open it | New: `ana-activity` |
| A question with a few answers | Cards to choose from | `ana-radio-group` with `variant="card"` |
| "Can I do this?" | A card that shows exactly what happens, with yes and no | Pattern, with `ana-card` |
| Data | The same list, card or table as on the page | What we have |
| Where it found it | Links below the answer | Pattern, with `.ana-link` |
| An error | What went wrong, and Try again | `ana-banner` |

## What I would build

Three components and one pattern. Everything else exists.

| New | What it does | Why it is a component |
| --- | --- | --- |
| `ana-prompt` | Where you type. It grows, sends with Enter, and its button turns into Stop | The keys and the button have to be right every time |
| `ana-message` | One message, from a person or an agent. It lets text come in, and tells a screen reader who said it | Text that grows is hard to do well |
| `ana-activity` | What it does now, and what it did | It has three states, and one takes the place of the other |
| Pattern: working with an agent | The order of a talk, when it has to ask, and how you stay in control | It needs all of the above, so it is a pattern |

The frame around it, that scrolls and keeps your place, can be the fourth component. I would first use it on a second page, to see what is really the same.

We also need two icons: an arrow up for Send, and a square for Stop.

## How it moves

Everything here uses the motion tokens we have. No new ones.

| Moment | What moves | Time |
| --- | --- | --- |
| You send something | Your words come up from where you typed them, and go to the top | `--ana-motion-duration-spring` |
| The answer grows | Every few words fade in. **They never move**, because the empty space is there already | `--ana-motion-duration-spring` |
| One step follows another | The new line takes the place of the old one, a bit blurred | `--ana-motion-duration-move` |
| A card comes | It fades in and grows a little, from the corner where you start to read | `--ana-motion-duration-move` |
| Send turns into Stop | The arrow and the square change in the same place | `--ana-motion-duration-move` |
| You answered a question | The card turns into one line, "You chose: Send it again" | At once |

Not in it, on purpose: three dots that jump, a cursor that blinks, letters that are typed one by one, and a page that scrolls while you read. They look busy, and they say nothing.

If someone asks for less movement, a paragraph is there at once. [Look at the three ways next to each other](?path=/story/experiments-assistant--how-text-comes-in).

## Rules I would start with

- The page MUST NOT move while someone reads. A new question goes to the top, and the answer grows below it.
- People MUST always be able to stop it, with a button in the same place and with Escape. What is there already stays.
- Before it does something that other people see, that costs money or that you cannot undo, it MUST ask. It MUST show exactly what happens, and who sees what.
- The two answers to that question MUST say what they do, like "Send message" and "Do not send".
- A screen reader MUST hear that it is busy, and then the whole answer once. It MUST NOT hear every word.
- The focus MUST stay where people type.
- It MUST be clear who said something, and not only by the colour or the side.
- If something fails, it MUST say what it does not know now. It MUST NOT guess.
- If it can show a real control, like a list or a choice, it SHOULD do that and not write it out.

## Blep

The agent is a snake, and its name is **Blep**. A blep is when an animal forgets that its tongue is out. Nobody thinks that a snake is a person, so it is honest too.

- A snake smells with its tongue. So when Blep looks for something, its tongue goes in and out: bloop, bloop, bloop. That takes the place of the spinner.
- When it has nothing to do, it blinks, and flicks its tongue twice every 6 seconds.
- For people who ask for less movement, its tongue is just out.
- Blep is funny, but its text is not. If a parcel is lost, nobody wants a joke.
- The words next to it always say what it does, because a tongue does not explain anything.
- It is its own drawing, and not our logo. Another product can give the agent another animal, so the components do not know Blep.

[Look at Blep](?path=/story/experiments-assistant--blep)

## What I leave out for now

| Part | Why |
| --- | --- |
| Choosing a model, and how much memory is left | Those are for people who build with AI. Normal products do not need them |
| Everything it thinks | One line with what it does says more. You can open it for the steps |
| Code, a terminal and changed files | Only for tools for developers. Another part can come later in the same list |
| Talking with your voice | It needs its own test, with real people |
| Old talks in a list | That is `ana-list` on another page |

## What we decided

1. **It is a panel next to the page,** so people keep seeing what they talk about. The same parts also work as a page.
2. **Every few words fade in.**
3. **It has a name and a face:** Blep, the snake.

Still open: **when does it have to ask?** This is a good new round for Hiss or Kiss.

## What to do, in this order

1. Build `ana-prompt`, because it is the smallest and useful in more places, like for comments. **Done.**
2. Build `ana-activity` and `ana-message`.
3. Put the assistant in Doormat, as a real template, and write the pattern.
4. Ask three people to find their rain jacket.

## What I looked at

- [Designing stable interfaces for streaming content](https://smashingmagazine.com/2026/05/designing-stable-interfaces-streaming-content/) in Smashing Magazine, about text that grows without moving the page.
- [Making LLM chats more accessible](https://smashingmagazine.com/2026/11/making-immersive-llm-chat-experiences-more-accessible/) in Smashing Magazine, about the focus, the headings and when a screen reader speaks.
- [AI Elements](https://ui.shadcn.com/docs/ai-elements) of shadcn, for all the parts that others make. They have 21, and most of them are for developers.

What is not tested yet: a real screen reader, a real phone with its keyboard open, and a real model that is slow or wrong.
