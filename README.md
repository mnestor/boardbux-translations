# Boardbux translations

[Boardbux](https://boardbux.app) is a small web app that replaces the paper money in board games, or the score sheet. Everyone at the table uses their own phone, and nothing is installed.

This repository holds its texts, so that anyone can help put it into another language.

- `en.json`: the English texts, copied from the app. They are the source. Do not change them here.
- `de.json`, `es.json`, `fr.json` and so on: one file for each other language.
- `GUIDE.md`: how to translate. Read it first.
- `check.mjs`: checks every language file. Run it with `node check.mjs`. It also runs on every pull request.

## How to help

1. Read `GUIDE.md`.
2. Change the file of your language, or add one named after its short code, such as `nl.json`.
3. Run `node check.mjs`.
4. Open a pull request.

A language does not have to be complete. What a file leaves out is shown in English.

## What happens to a translation

A merged change is not live yet. The app uses one exact commit of this repository, and that is moved forward by hand, after someone has looked at what came in. A new language is offered in the app once it is complete enough to play a whole game in.

## Public domain

Everything here is given to the public domain under [CC0 1.0](LICENSE). By proposing a change you agree that your contribution is too.
