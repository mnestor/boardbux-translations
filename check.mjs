// The checker for Boardbux translations. Run it with: node check.mjs
// It needs nothing but Node. It reads en.json and every other .json file beside it.
//
// A language file is data. The app fills the {slots} of a message and picks one of its forms,
// and it can do nothing else with a translation. This file refuses what the app could not write.

import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/** The forms a count can take. Each language uses some of them: English one and other, French also many. */
const COUNTS = ['zero', 'one', 'two', 'few', 'many', 'other'];
/** Not open for translation yet. How a translated Privacy text is handled is not decided. */
const NOT_YET = ['privacy.'];
const DEEPEST = 5;

const isForms = (message) => typeof message === 'object' && message !== null && !Array.isArray(message);
const slotsOf = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((found) => found[1]);
const texts = (message) => (typeof message === 'string' ? [message] : Object.values(message).flatMap(texts));
const formsOf = (message) => (typeof message === 'string' ? [] : Object.entries(message).flatMap(([form, inner]) => [form, ...formsOf(inner)]));

/** What English allows for one message: its slots, the ones every form has, its forms, and whether it marks a button name. */
function rulesOf(source) {
  const each = texts(source).map(slotsOf);
  const forms = new Set(formsOf(source));
  const slots = new Set(each.flat());
  if (slots.has('count') || forms.has('one')) COUNTS.forEach((form) => forms.add(form));
  return { slots, always: [...slots].filter((slot) => each.every((used) => used.includes(slot))), forms, marks: texts(source).some((text) => text.includes('*')) };
}

/**
 * The problems of one language, as sentences. None means it can be used.
 * @param {Record<string, unknown>} english the English the language is translated from
 * @param {string} tag the file's name without .json
 * @param {unknown} language what the file holds
 * @param {{ older?: boolean }} [how] older: the language was made for an earlier English, so a message that no longer exists is skipped
 * @returns {string[]}
 */
export function check(english, tag, language, { older = false } = {}) {
  const file = `${tag}.json`;
  if (tag === 'en') return [`${file}: English is the source. It is changed in the app, not here`];
  if (!/^[a-z]{2,3}$/.test(tag)) return [`${file}: the name must be the short code of a language in small letters, such as de.json`];
  if (!isForms(language)) return [`${file}: must be one list of messages, in braces`];

  const problems = [];
  for (const [key, message] of Object.entries(language)) {
    const wrong = (what) => problems.push(`${file}: ${key}: ${what}`);
    if (!Object.hasOwn(english, key)) {
      if (!older) wrong('is not a message of the app. Check the spelling against en.json');
      continue;
    }
    if (NOT_YET.some((start) => key.startsWith(start))) {
      wrong('is not open for translation yet');
      continue;
    }
    const rules = rulesOf(english[key]);

    const walk = (part, depth) => {
      if (typeof part === 'string') return text(part);
      if (!isForms(part) || depth > DEEPEST) return wrong('must be a text, or its forms in braces');
      if (!Object.hasOwn(part, 'other')) wrong('needs the form "other", for when no other form applies');
      for (const [form, inner] of Object.entries(part)) {
        if (!rules.forms.has(form)) wrong(`the app never asks for the form "${form}" here`);
        walk(inner, depth + 1);
      }
    };
    const text = (part) => {
      if (!part.trim()) return wrong('is empty. Leave the message out to have it in English');
      const used = slotsOf(part);
      for (const slot of used) if (!rules.slots.has(slot)) wrong(`has {${slot}}, which English does not have`);
      for (const slot of rules.always) if (!used.includes(slot)) wrong(`leaves out {${slot}}`);
      if (/[{}]/.test(part.replace(/\{\w+\}/g, ''))) wrong('has a brace that is not around a slot');
      if (/[<>]/.test(part)) wrong('has < or >. No markup is allowed');
      const stars = part.split('*').length - 1;
      if (stars && !rules.marks) wrong('marks a name with *, which English does not do here');
      if (stars % 2) wrong('has a * without its partner');
    };
    walk(message, 1);
  }
  return problems;
}

/** Everything beside this file. */
function checkFolder(folder) {
  const read = (name) => JSON.parse(readFileSync(join(folder, name), 'utf8'));
  const english = read('en.json');
  return readdirSync(folder).filter((name) => name.endsWith('.json') && name !== 'en.json').flatMap((name) => {
    try {
      return check(english, name.slice(0, -5), read(name));
    } catch (err) {
      return [`${name}: is not valid JSON: ${err.message}`];
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const problems = checkFolder(dirname(fileURLToPath(import.meta.url)));
  for (const problem of problems) console.error(problem);
  console.log(problems.length ? `${problems.length} to fix` : 'All languages can be used');
  process.exit(problems.length ? 1 : 0);
}
