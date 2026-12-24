// A word the Romans never had, or a first name, given the shape it could have had in their mouths.
import { fold } from './look.mjs';
const LONG = { a: 'ā', e: 'ē', i: 'ī', o: 'ō', u: 'ū' };
/** « kevin » → { f: 'cevīnum', … }, or null when it is not one word of 2 to 14 letters. */
export function made(text) {
  const key = fold(text).replace(/[^a-z]/g, ''); if (key.length < 2 || key.length > 14 || fold(text).split(/[ -]/).length > 1 || !/[aeiouy]/.test(key)) return null;
  let s = key.replace(/sch|sh/g, 's').replace(/ch|ck|k|q(?!u)/g, 'c').replace(/ph/g, 'f').replace(/th/g, 't').replace(/w/g, 'v').replace(/j/g, 'i').replace(/y/g, 'i').replace(/ii/g, 'i').replace(/ee|ea/g, 'e').replace(/oo|ou/g, 'u').replace(/([^aeiou])\1+/g, '$1$1').replace(/zz/g, 'z').replace(/([ao])e/g, '$1ē').replace(/^([^aeiou])\1/, '$1');
  if (/a$/.test(s)) s += 'm'; else if (/us$/.test(s)) s = s.slice(0, -1) + 'm'; else if (/o$/.test(s)) s = s.slice(0, -1) + 'ōnem'; else if (/e$/.test(s)) s += 'm'; else if (/[iu]$/.test(s)) s += 'um';
  else { const m = /^(.*[aeiou][^aeiou]+)([aeiou])([^aeiou])$/.exec(s); s = (m ? m[1] + LONG[m[2]] + m[3] : s) + 'um'; } // two syllables or more, the last one open once -um is there: it takes the stress
  return { key, w: key, p: 'noun', f: s, en: '', fr: '', F: {}, i: 1e6, made: true };
}
