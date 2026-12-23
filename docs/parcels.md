# Doormat: all your parcels in one place

A prototype for one question: how do we make sure that nobody misses a parcel? The app, the shops, the delivery companies and the people do not exist.

[Open the prototype on a full screen](https://sandersmeekes.github.io/anaconda-ds/iframe.html?viewMode=story&id=templates-parcels--overview). It also works on a phone.

## The problem

You order something in five shops. Four companies bring it. Each one has its own messages, its own words and its own code. All their messages look equally important, also the one that says that today is the last day. You miss that one, and your parcel goes back.

The delivery companies talk about their own steps. You only want to know one thing: do I have to do something?

## The idea

**Sort by what someone has to do, and not by who brings it.** The company is a detail, so it is at the bottom of the page of a parcel.

| What it is | What you do | Where you see it |
| --- | --- | --- |
| Last day, or already too late | Something, today | At the top, in a large card |
| Ready to pick up | Something, this week | In the first list |
| On its way | Nothing, but you can change it | In the second list |
| Delivered | Nothing | At the bottom |

## The four moments

| Moment | What goes wrong now | What Doormat does |
| --- | --- | --- |
| [The last day](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-parcels--overview) | The message looks like all the others | One card at the top, with the closing time and the code |
| [You cannot go yourself](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-parcels--ready) | You send a photo of your ID to a friend | You choose a friend, who gets the code for only this parcel |
| [You are not at home](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-parcels--coming) | You find out after they were at the door | You change the place or the time before they leave |
| [You are too late](https://sandersmeekes.github.io/anaconda-ds/?path=/story/templates-parcels--missed) | "Contact us", and you have to find out how | Two choices: send it again, or money back |

## The words

The words do a large part of the work. They say what it means for you, and not what the company does.

| A message like this | Becomes |
| --- | --- |
| The deadline at the collection point has expired | Nobody picked it up in time, so it goes back to the shop |
| Your shipment has been delivered to the pick-up location | Ready to pick up at Corner Books, until Monday |
| Authorise a third party to collect | Ask someone else |
| Extend the storage period | Get 3 more days |

## Why it works like this

- **One main button.** On the last day, the most important thing is the code. At a counter, you do not want to search.
- **A code that you can say.** Six numbers in two groups also work on a broken screen, or on the phone with a friend.
- **You can always change your mind.** If you press "I have it" too early, there is Undo, and a button on the page of the parcel.
- **Being too late is not your fault.** The page says what happened in one sentence, and then what you can do.
- **Not only a colour.** Every status is also a word, like "Last day".

## What we do not know yet

This is a first idea. Nobody has tested it, and these things are guesses:

- Do people look at such an app every day, or only when a message comes? If it is the second, the message matters more than the overview.
- Do delivery companies want this? They have to share the status, the code and the last day, and allow 3 more days.
- How does a parcel get into the app? From your mail is easy, but then the app reads your mail. That is a big thing to ask.
- Is it fine for a friend to get only a code? Some places want to see an ID.
- What if the friend forgets it? Now nobody hears that before it is too late.

## Tasks you can give someone

Read the task out loud, and then only watch.

| Task | What you learn |
| --- | --- |
| "It is Thursday, five o'clock. What do you do first?" | Do people see the last day at once? |
| "You are in the bookshop. Pick up your shoes." | How fast do people find the code? |
| "You are ill. Make sure that you still get your shoes." | Do people think of a friend, or of more time? |
| "You are not at home tomorrow." | Do people find the records in the list, and see that they can change it? |
| "What happened to your rain jacket?" | Do people understand it, and does it feel fair? |

After every task, ask: "How sure are you that it worked?"
