# Hiss or Kiss

A game to find the rules we do not have yet. You see a situation with real components, and you say if it is right. Your answers become rules.

**[Play it](https://sandersmeekes.github.io/anaconda-ds/iframe.html?viewMode=story&id=experiments-hiss-or-kiss--play)**, or [play the settled cards again](https://sandersmeekes.github.io/anaconda-ds/iframe.html?viewMode=story&id=experiments-hiss-or-kiss--play-again).

## How it stays alive

1. **Play.** The owner plays a round of five cards and saves it to GitHub. It becomes an issue with the label [`rules`](https://github.com/SanderSmeekes/anaconda-ds/labels/rules).
2. **Suggest.** An agent reads the issue and suggests one rule for each topic, with MUST, MUST NOT, SHOULD or MAY, and says where it goes. It also says which rule we already have that does not agree, and which answers are not clear. A reason is not mandatory, so ask for one if you cannot make a rule without it. It MUST NOT write anything in the repo before the owner says yes.
3. **Write.** The rule goes where `CLAUDE.md` says it belongs. The reason goes in `docs/decisions.md`, with a link to the issue.
4. **Settle.** The card moves from its round to `settled.js`, with the answer. The rule goes in the same file, so the game can show it when a later answer goes against it. The card is a test now: `npm run exam` shows if an agent makes the same choice.
5. **Refill.** New cards come from real gaps. If there are no gaps, there is no new round, and that is good.

## Where new cards come from

- An answer that leaves something open. Two fields in a modal is right and five is wrong, so what about three and four?
- "It depends". Make a card for each side of it.
- A mistake that an agent made, and that no rule would have stopped.
- A new component. It SHOULD bring two cards about something we are not sure of.
- A choice you had to make yourself, because there was no rule.

## Rules for a card

- A card MUST show one question, and the text MUST NOT say what is right.
- A topic MUST have two or three cards that are almost the same. Where the answers differ, that is the rule.
- A topic MUST say in `places` where someone is and what they want. If something changes when you press it, show both moments with `moments`.
- A round MUST have five cards, from whole topics. Do not put two cards of the same topic next to each other.
- A card that could go against a rule MUST say so with `rule` and `against`. The game shows it after the swipe, never before.
- A card MUST NOT be about contrast, the keyboard or screen readers. Those are not a matter of taste.
- A card MUST be possible with the components we have.

## Changing your mind

That is fine. Play the settled cards again, and the game shows which answers are different. Then start at step 2: change the rule, and add a new decision that says which one it replaces.

## The files

- `src/experiments/hiss-or-kiss/situations.js`: all cards, and the rounds with the open ones.
- `src/experiments/hiss-or-kiss/settled.js`: the cards that have a rule, with the answer.
- `scripts/exam.mjs`: the test for agents.
