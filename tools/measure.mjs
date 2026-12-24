// How right is the engine? Each recorded language in turn: Latin left as it was, the language's own rules, and the rules guessed
// from the others as if this one had died without a trace.
//   node tools/measure.mjs [words per language]
import fs from 'node:fs'; import { start } from '../public/latin.mjs'; import { grow } from '../public/grow.mjs'; import { apart, flat, same } from '../public/sounds.mjs'; import { unpack, guess, km } from '../public/places.mjs'; import { heard, MUTE } from '../server/heard.mjs'; import { STEMS } from './stems.mjs';
const read = p => JSON.parse(fs.readFileSync(new URL('../' + p, import.meta.url)));
export const VARIETIES = unpack(read('public/model.json')), WORDS = read('data/words.json');
/** The words of a language that the engine can be held to: where each starts, and how it is really said. */
export const tests = (code, most = 200) => WORDS.filter(r => r.F[code]).slice(0, most).map(r => ({ w: r.w, starts: (STEMS[r.w] ?? [r.f]).map(f => start(f, r.p === 'verb')), mute: MUTE.has(code), real: [...new Set(r.F[code].map(x => heard(code, x)).filter(Boolean))] })).filter(t => t.real.length);
/** [sounds right in %, words right in %] */
export function score(list, pick) { let far = 0, right = 0; for (const { starts, real, mute } of list) { let d = .6, ok = 0; for (const s of starts) { const f = flat(pick ? grow(s, pick) : s), g = mute ? f.replace(/E/g, 'e').replace(/O/g, 'o') : f; for (const r of real) { d = Math.min(d, apart(g, r)); if (same(g, r)) ok = 1; } } far += d; right += ok; } return [100 - 100 * far / list.length, 100 * right / list.length]; }
export const mean = L => [0, 1].map(i => L.reduce((t, r) => t + r[i], 0) / L.length);
const say = r => r.map(x => x.toFixed(1)).join(' / ');
if (import.meta.url === `file://${process.argv[1]}`) {
  const most = +(process.argv[2] ?? 200), lists = VARIETIES.map(v => tests(v.code, most)), each = f => mean(VARIETIES.map((v, i) => score(lists[i], f(v))));
  if (process.argv[3] === 'try') { for (const reach of [150, 200, 250, 300, 400]) console.log('reach', reach, ' crowd', [0, .3, .5, .7, 1].map(crowd => `${crowd}: ${say(each(v => guess(v, VARIETIES, { without: v.code, reach, crowd })))}`).join('   ')); process.exit(); }
  console.log('Latin as it was   ', say(each(() => null))); console.log('its own rules     ', say(each(v => v.pick))); console.log('hidden and guessed', say(each(v => guess(v, VARIETIES, { without: v.code }))));
}
