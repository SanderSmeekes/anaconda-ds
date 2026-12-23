# Hiss or Kiss

A game to find the rules we do not have yet. You see one page in two versions, and only one thing is different. You swipe to the one you like: that one gets the Kiss, and the other one gets the Hiss. Your answers become rules.

**[Play it](https://sandersmeekes.github.io/anaconda-ds/iframe.html?viewMode=story&id=experiments-hiss-or-kiss--play)**, or [play the settled cards again](https://sandersmeekes.github.io/anaconda-ds/iframe.html?viewMode=story&id=experiments-hiss-or-kiss--play-again).

## How it stays alive

1. **Play.** The owner plays a round of five cards and saves it to GitHub. It becomes an issue with the label [`rules`](https://github.com/SanderSmeekes/anaconda-ds/labels/rules).
2. **Suggest.** An agent reads the issue and suggests one rule for each question, with MUST, MUST NOT, SHOULD or MAY, and says where it goes. It also says which rule we already have that does not agree, and which answers are not clear. A reason is not mandatory, so ask for one if you cannot make a rule without it. It MUST NOT write anything in the repo before the owner says yes.
3. **Write.** The rule goes where `CLAUDE.md` says it belongs. The reason goes in `docs/decisions.md`, with a link to the issue.
4. **Settle.** The card goes out of its round and into `settled.js`, with the answer. The rule goes in the same file, so the game can show it when a later answer goes against it. The card is a test now: `npm run exam` shows if an agent makes the same choice.
5. **Refill.** New cards come from real gaps. If there are no gaps, there is no new round, and that is good.

## Where new cards come from

- A choice that almost every site has to make, like how you choose a day, or where the button is.
- "It depends". Make a new card for the place where it is different.
- An answer that the player did not understand. Then the card was not clear, so make it again and do not make a rule.
- A mistake that an agent made, and that no rule would have stopped.
- A new component. It SHOULD bring two cards about something we are not sure of.
- A choice you had to make yourself, because there was no rule.

## Rules for a card

- A card MUST be one question with two versions of a real page, `left` and `right`. Only one thing MUST be different.
- `place` MUST say where someone is and what they want. It MUST be clear without knowing the design system.
- `name` MUST say what is different in at most six words. It MUST NOT say which one is better.
- Both versions MUST be good enough that a real team could choose them. If one is clearly wrong, it is not a question.
- On a large screen, you MUST see the difference without scrolling. On a phone, a little scrolling is fine.
- A round MUST have five cards about the same part of a site, with a name in `roundNames`.
- A card that could go against a rule MUST say so with `against`, and the rule goes in `rules` with the same name as the card. The game shows it after the swipe, never before.
- A card MUST NOT be about contrast, the keyboard or screen readers. Those are not a matter of taste.
- A card MUST use our components. If one does not exist yet, a drawing is fine, with the number of its issue.

## Changing your mind

That is fine. Play the settled cards again, and the game shows which answers are different. Then start at step 2: change the rule, and add a new decision that says which one it replaces.

## The files

- `src/experiments/hiss-or-kiss/pairs.js`: the cards with two versions, and the rounds with the open ones.
- `src/experiments/hiss-or-kiss/situations.js`: the first cards, with one picture each. They all have a rule, and there are no new ones.
- `src/experiments/hiss-or-kiss/settled.js`: the cards that have a rule, with the answer.
- `scripts/exam.mjs`: the test for agents.
