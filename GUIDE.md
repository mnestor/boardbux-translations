# Guide for translators

## What a language file is

One file per language, named after its short code: `de.json`, `es.json`, `fr.json`. One version per language, not one per country.

A file is a list of messages. Each has the name it has in `en.json`, and a text:

```json
"rule.start": "Everyone starts with {amount}"
```

- The name on the left never changes.
- The text on the right is what you translate.
- `{amount}` is a slot. The app puts something in its place: a name, an amount, a number.

Leave out what you have not translated. It is then shown in English, so a file can grow bit by bit.

## Slots

- Keep every slot, spelled exactly as in English. `{amount}` stays `{amount}`.
- Move them wherever your language wants them.
- Do not add any.

## Forms

Some messages have more than one form. The app picks one, by who is reading or by how many there are:

```json
"request.asks": {
  "to=you": "{to} asked {from} for {amount}",
  "other": "{to} asks {from} for {amount}"
}
```

- `other` is used when no other form applies. It must always be there.
- You may only use forms that English has for that message. The app does not ask for any other.
- A message that counts something is the exception. It may have any of `zero`, `one`, `two`, `few`, `many` and `other`, whichever your language needs. English has `one` and `other`. French also needs `many`.

The forms you will meet:

| Form | When the app picks it |
|---|---|
| `who=you`, `by=you`, `to=you`, `own` | The reader is the person the sentence is about |
| `points` | The game counts points, not money |
| `one`, `many` and the like | By the number in `{count}` |
| `amount=none`, `target=none`, `who=none` and the like | That slot is empty, so the sentence goes without it |
| `on`, `off` | A rule was turned on or off |
| `phoneless` | The player has no phone of their own |
| anything else | Named after what it is for. Look at the English text |

If your language needs a form that English does not have, open an issue. The app has to be changed first.

## Names of buttons

Help marks the name of a button or a setting with stars: `Tap *New game*`. Keep the stars, and put between them exactly what you called that button in its own message.

## How to write

- **Never name a specific board or card game.** Describe the kind: "games that use points", "games with money".
- **Address the player informally**: du, tú, tu.
- **Nobody's gender is known.** Choose wording that is the same for everyone.
- **A name cannot change its form**, so phrase around it: "Score of {name}", not a form that needs the name bent.
- **Short and plain.** The app is used on a phone, at a table, in the middle of a game. A button is one to three words and has a verb. If English fits on one line, yours should too.
- **No markup.** No HTML, no `<` or `>`. The stars around a button name are the only marking there is.
- **Amounts are not yours to format.** How a game writes its amounts ($1,500.50 or 1.500,50 $) is chosen by the host of that game. A slot arrives finished.

## Where a message appears

The first part of a name says where the text is shown.

| Name starts with | Where |
|---|---|
| `start`, `new`, `join`, `saving` | The first page, and the forms to start or join a game |
| `form`, `input` | The rules of a game, as the host sets them, and what is said when something typed there cannot be used |
| `lobby`, `invite`, `lock`, `door`, `admit`, `phoneless` | Before the game starts and while people come in: the code to share, letting someone in, adding a player without a phone |
| `frame`, `filter`, `feed`, `face`, `tag`, `tile`, `who` | The main page of a running game: the header, the list of what happened, and the words for people in it ("you", "Bank", "Everyone") |
| `log`, `change`, `request` | One line of the list of what happened: a payment, a changed rule, a request |
| `deal`, `pay`, `pad`, `score` | Paying, asking for money, and changing a score, with the number pad |
| `rule`, `rules`, `points` | The rules of the game as a list of sentences |
| `player`, `move`, `game`, `nav`, `language`, `push` | The page behind the player's name: the players, moving a seat to another phone, notifications, leaving |
| `ended` | After the game ended |
| `banner`, `room`, `closed`, `common` | Short notices: sending, reconnecting, why a game closed, and words used in many places |
| `refuse` | Why something was not done: "You only have {amount}" |
| `note` | Notifications, read on a locked phone |
| `help`, `about` | The Help and About pages. Longer text, in whole sentences |

When a name does not tell you enough, try it: start a game at [boardbux.app](https://boardbux.app) and find the English text.

The Privacy text is not here. It stays in English until it is decided how a translation of it is kept in step.

## Before you propose a change

Run the checker:

```
node check.mjs
```

It needs only [Node](https://nodejs.org). It says, in a sentence for each, what the app could not use: a misspelled name, a missing slot, a form the app never asks for.

## What you agree to

Everything here is in the public domain under [CC0 1.0](LICENSE). By proposing a change you give your contribution to the public domain too.
