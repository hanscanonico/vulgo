// Latin spelling into sounds, and the changes that happened everywhere the language was spoken.
//
// One sign per sound; « ' » stands before the stressed vowel, « = » after an infinitive, « ~ » after a nasal vowel.
//   vowels      i I e E a O o U u   as in: vīta fidēs sēta terra manus porta sōl gula lūna   (capitals: the short, open ones)
//               y ü   2 ö   9 open ö   @ the e of « the »   1 Romanian â   & the a of « cat »   3 4 5 a vowel that only holds consonants
//   consonants  p b t d k g f v s z m n l r j(y) w h
//               B soft b   T thin   D this   x loch   G soft g   S sh   Z vision   c ts   q dz   C church   J judge
//               K ky   Y gy   X ich   N canyon   M sing   L million   R French r   H the u of French « nuit »
const VOWEL = '[iIeEaOoUuy29@1&345]', CONSONANT = '[pbtdkgfvBTDxGhszSZcqCJKYXmnNMlLrRjwH]';
const LETTER = {
  V: VOWEL, A: CONSONANT,
  P: '[pbtdkgfvBTDG]', // what may stand before r and l
  F: "'?[iIeEy29&]", // a front vowel, stressed or not
  Q: `(?=(?:${CONSONANT}|[pbtdkgfvBTDG][rl]|[kg]w)?'?${VOWEL}|[pbtdkgfvBTDxGhszmnlr]?$)`, // here the syllable is open
};
/** A pattern whose capital letters V, A, P, F and Q stand for the classes above. */
export const pattern = p => new RegExp(p.replace(/\\?[VAPFQ]/g, m => m[0] === '\\' ? m : LETTER[m]), 'g');
const run = (s, rules) => { for (const [from, to] of rules) s = s.replace(from, to); return s; };

const LONG = { ā: 'a', ē: 'e', ī: 'i', ō: 'o', ū: 'u', Æ: 'E' }, SHORT = { a: 'a', e: 'E', i: 'I', o: 'O', u: 'U' }, v = '[aeiouāēīōūÆ]', all = p => new RegExp(p, 'g');
const SPELLING = [
  [/\*/g, ''], [/ȳ/g, 'ī'], [/y/g, 'i'], [/ph/g, 'f'], [/th/g, 't'], [/ch/g, 'k'], [/rh/g, 'r'], [/qu/g, 'kw'], [/x/g, 'ks'], [/c/g, 'k'], [/z/g, 'dj'], [/h/g, ''],
  [all(`ngu(?=${v})`), 'ngw'], [/^su(?=[āē])/g, 'sw'], [/ae/g, 'Æ'], [/oe/g, 'ē'], [/au(?!̈)/g, 'aw'], [/v/g, 'B'], [all(`^i(?=${v})`), 'j'], [all(`(${v})i(?=${v})`), '$1jj'], [/(?<=d)i(?=ū)/g, 'j'],
];

/** Classical spelling with long marks → classical sounds, stressed where the Empire stressed them. */
export function sounds(form) {
  const s = run(form.toLowerCase().normalize('NFC'), SPELLING), at = []; for (let i = 0; i < s.length; i++) if (LONG[s[i]] || SHORT[s[i]]) at.push(i);
  const n = at.length; if (!n) return s; let k = 0;
  if (n > 2) { // the last syllable but one when it is heavy, otherwise the one before
    const p = at[n - 2], after = s.slice(p + 1, at[n - 1]).replace(/[kg]w/g, 'k'), heavy = LONG[s[p]] || after.length >= 2 || (s[p] === 'a' && s[p + 1] === 'w'); k = heavy ? n - 2 : n - 3;
    if (!heavy && at[n - 3] + 1 === p) { if ('ei'.includes(s[at[n - 3]])) k = n - 2; else if (s[at[n - 3]] === 'u' && n > 3) k = n - 4; } // muliérem, báttuere: e, i and u in front of a vowel cannot hold the stress
  }
  let out = ''; for (let i = 0; i < s.length; i++) { const vowel = LONG[s[i]] ?? SHORT[s[i]]; out += vowel ? (i === at[k] ? "'" + vowel : vowel) : s[i]; } return out;
}

const COMMON = [
  ['(V.*V)m$', '$1'], ['m$', 'n'], ['[td]$', ''], ['(V)k$', '$1'], ["(?<!')E", 'e'], ["(?<!')O", 'o'],
  ["(?<!')[eIi](?='?V)", 'j'], ["(?<=A)(?<!')[uUo](?='?V)", 'w'], ['jj+', 'jj'], ["(tt|[^kgaeiou'][^kg])w", '$1'], ['(?<=[mrs])w', ''], ['n(?=s)', ''],
  ["kw(?='?[oOuU])", 'k'], ["^aw(?=A+'?[uU])", 'a'], ["^kw(?='?[iIeE].*kw)", 'k'],
  // vowels that dropped early: oculus → oclus, vetulus → veclus, calidus → caldus
  ["(?<='V[^']*)([kg])[UI]l(?='?V)", '$1l'], ["(?<='V[^']*)t[UI]l(?='?V)", 'kl'], ["(?<='V[^']*)([lr])[I](?=[dt]V)", '$1'], ["(?<='V)s[I](?=tV)", 's'], ["([kg])[UI]l(?='V)", '$1l'],
  ['(?<=[ptkdg]|(?<!V)b)er$', 're'], ['(?<=[ptkdg]|(?<!V)b)or$', 'ro'],
].map(([from, to]) => [pattern(from), to]);
/** The spoken Latin of about the second century, the same from York to Carthage. */
export const spoken = classical => run(classical, COMMON);
/** From the spelling of a surviving form to where every road starts. */
export const start = (form, verb) => spoken(sounds(form)) + (verb ? '=' : '');
