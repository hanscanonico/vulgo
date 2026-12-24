// Takes a word through the changes of one place.
import { CHANGES } from './changes.mjs';

/**
 * What a word sounds like once it has been through the changes of a place.
 *   word   where every road starts: start() of latin.mjs
 *   pick   one outcome per change, in the order of CHANGES
 *   until  only the changes that have reached the place by that year; `years` says when each does (else: the year of the change)
 *   steps  an array that collects what happened: { change, year, from, to }
 */
export function grow(word, pick, until = Infinity, years = null, steps = null) {
  for (let i = 0; i < CHANGES.length; i++) {
    const year = years ? years[i] : CHANGES[i].year; if (year > until) continue;
    const rules = CHANGES[i].outcomes[pick[i]]; if (!rules.length) continue;
    const from = word; for (const [a, b] of rules) word = word.replace(a, b);
    if (steps && word !== from) steps.push({ change: i, year, from, to: word });
  }
  return word;
}
