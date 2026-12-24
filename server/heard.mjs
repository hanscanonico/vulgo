// What a written word of each real variety sounds like, in the same signs as the engine (stress left out).
// One table per language: « how it is written » → « how it is said », applied from top to bottom.
import fs from 'node:fs'; import { flat } from '../public/sounds.mjs'; const DATA = new URL('../data/', import.meta.url);
const v = '[aeiouàáâãäåæèéêëìíîïòóôõöùúûüăîœȯęǫąļ]', f = '[eièéêëìíîïẹ]', mk = L => L.map(([a, b]) => [new RegExp(a.replace(/<V>/g, v).replace(/<F>/g, f), 'g'), b]);
const bare = [['[àáâäåąã]', 'a'], ['[éêẹ]', 'e'], ['[èëęẽ]', 'E'], ['[ìíîïĩ]', 'i'], ['[óôõö]', 'o'], ['[òǫ]', 'O'], ['[ùúûũ]', 'u']];
const T = {
  it: [['gli(?=<V>)', 'L'], ['gli', 'Li'], ['gn', 'N'], ['sci(?=[aouàòù])', 'S'], ['sc(?=<F>)', 'S'], ['c?ci(?=[aouàòù])', 'C'], ['c?c(?=<F>)', 'C'], ['ch', 'k'], ['g?gi(?=[aouàòù])', 'J'], ['g?g(?=<F>)', 'J'], ['gh', 'g'], ['c?qu', 'kw'], ['c', 'k'], ['z', 'c'], ['h', ''], ['i(?=[aeouèòé])', 'j'], ['(?<=[^aeio])u(?=[aeiòèà])', 'w']],
  co: [['cch?j|chj', 'kj'], ['ggh?j|ghj', 'gj'], ['sgi(?=[aouàòù])', 'Z'], ['sg(?=<F>)', 'Z']],
  scn: [['ḍḍ|ddh', 'dd'], ['gghi(?=<V>)', 'YY'], ['cchi(?=<V>)|chi(?=<V>)', 'kj'], ['ghi(?=<V>)', 'gj'], ['x', 'S'], ['ç', 'X'], ['j', 'j']],
  nap: [['cchi(?=<V>)|chi(?=<V>)', 'kj'], ['j', 'j'], ['[eè]$', '@']],
  sc: [['tz', 'c'], ['th', 'T'], ['ch', 'k'], ['gh', 'g'], ['x', 'Z'], ['ç', 's'], ['gi(?=[aou])', 'J'], ['ci(?=[aou])', 'C'], ['c(?=<F>)', 'C'], ['g(?=<F>)', 'J'], ['z', 'q'], ['j', 'j'], ['c|q', 'k']],
  vec: [['s-?ci(?=<V>)', 'sC'], ['ci(?=[aouàòù])', 'C'], ['ch', 'k'], ['ss', 'ß'], ['x', 'z'], ['(?<=<V>)s(?=<V>)', 'z'], ['ß', 's'], ['c(?=<F>)', 's'], ['ç', 's'], ['gi(?=[aou])', 'J'], ['g(?=<F>)', 'J'], ['gh', 'g'], ['gn|ñ|nj', 'N'], ['ł', 'l'], ['qu', 'kw'], ['c', 'k'], ['z', 'z'], ['i(?=[aeou])', 'j']],
  lmo: [['oeu|eu|ö', '2'], ['oo|ó', 'u'], ['u(?!2)', 'y'], ['ü', 'y'], ['sc(?=<F>)', 'S'], ['cci?|ci(?=[aou])|c(?=<F>)|c’', 'C'], ['ch', 'k'], ['ggi?|gi(?=[aou])|g(?=<F>)', 'J'], ['gh', 'g'], ['gn', 'N'], ['qy', 'kw'], ['ss', 'ß'], ['(?<=[^bcdfglmnprstz])s(?=[aeiouòàé])', 'z'], ['ß', 's'], ['z', 's'], ['c', 'k']],
  pms: [['eu', '2'], ['ò', 'O'], ['o', 'u'], ['(?<=[^qgO])u(?=$|[^2])', 'y'], ['ë', '@'], ['ci(?=[aou])|cc?(?=<F>)|cc$', 'C'], ['ch', 'k'], ['gg$|gi(?=[aou])|g(?=<F>)', 'J'], ['gh', 'g'], ['gn', 'N'], ['ss', 'ß'], ['(?<=[aeiouyO@2éèàó])s(?=[aeiouyO@2éèàó])', 'z'], ['ß', 's'], ['n-', 'M'], ['c', 'k']],
  lij: [['[êéè]u|eu', '2'], ['[uûùü]', 'y'], ['æ', 'E'], ['òu', 'Ou'], ['[oôó]', 'u'], ['ç', 's'], ['x', 'Z'], ['sc(?=<F>)', 'S'], ['ci(?=<V>|2)|c(?=<F>)', 'C'], ['ch', 'k'], ['ggi?(?=<V>|y)|gi(?=<V>|y|2)|g(?=<F>)', 'J'], ['gh', 'g'], ['gn|nn-a', 'N'], ['c|q', 'k']],
  egl: [['c’|ć|ċ|cc$|c(?=<F>)', 'C'], ['ch', 'k'], ['ġ|gi(?=<V>)|g(?=<F>)', 'J'], ['gh', 'g'], ['[ṣṡṥ]', 'z'], ['[żẓ]', 'z'], ['z', 's'], ['gn', 'N'], ['j', 'j'], ['c|q', 'k']],
  fur: [['cj|čh|č', 'K'], ['gj|ğ', 'Y'], ['ç', 'C'], ['ch', 'k'], ['c(?=<F>)', 'C'], ['z', 'J'], ['gn', 'N'], ['gh', 'g'], ['ss', 'ß'], ['(?<=<V>)s(?=<V>)', 'z'], ['ß', 's'], ['cu(?=<V>)|qu', 'kw'], ['c', 'k'], ['j', 'j']],
  rm: [['tsch', 'C'], ['sch', 'S'], ['tg', 'K'], ['ch(?=[aouâàü])', 'K'], ['ch', 'k'], ['gli?(?=[aou]|$)|gl(?=i)', 'L'], ['gn', 'N'], ['gi(?=[aou])|g(?=<F>)', 'Y'], ['gh', 'g'], ['tz|zz|z', 'c'], ['c(?=<F>)', 'c'], ['ss', 'ß'], ['(?<=<V>)s(?=<V>)', 'z'], ['ß', 's'], ['ü', 'y'], ['ö', '2'], ['c|q', 'k']],
  lld: [['ć|ci(?=<V>)|c(?=<F>)', 'C'], ['ch', 'k'], ['sć|sci?', 'S'], ['gn', 'N'], ['ö', '2'], ['ü', 'y'], ['gh', 'g'], ['c', 'k'], ['j', 'Z']],
  dlm: [['c|q', 'k'], ['ch', 'k'], ['j', 'j'], ['sh', 'S']],
  ro: [['ă', '@'], ['[âî]', '1'], ['[șş]', 'S'], ['[țţ]', '¢'], ['ch', 'k'], ['gh', 'g'], ['ci(?=[aou])', 'C'], ['c(?=[ei])', 'C'], ['gi(?=[aou])', 'J'], ['g(?=[ei])', 'J'], ['j', 'Z'], ['x', 'ks'], ['oa', 'wa'], ['i(?=[aeou])', 'j'], ['c', 'k']],
  rup: [['[ãăâäî]', '@'], ['sh|ș', 'S'], ['ts|ț|tz', '¢'], ['dz', 'q'], ['lj|ľ', 'L'], ['nj|ń', 'N'], ['c(?=[ei])', 'C'], ['ci(?=[aou])', 'C'], ['g(?=[ei])', 'J'], ['ch', 'k'], ['gh', 'G'], ['j', 'Z'], ['oa', 'wa'], ['c', 'k'], ['h', 'x']],
  es: [['x', 'ks'], ['ch', 'C'], ['ll', 'L'], ['ñ|ny', 'N'], ['h', ''], ['gu(?=[eiéí])', 'ɡ'], ['qu', 'k'], ['g(?=[eiéí])|j', 'x'], ['c(?=[eiéí])|z|ç', 'T'], ['c', 'k'], ['v', 'b'], ['y$', 'j'], ['y', 'j'], ['ü', 'w'], ['i(?=[aeouáéóú])', 'j'], ['u(?=[aeioáéíó])', 'w']],
  ast: [['ch', 'C'], ['l·l|ll', 'L'], ['ñ', 'N'], ['h', ''], ['gu(?=[eiéí])', 'ɡ'], ['qu', 'k'], ['x', 'S'], ['g(?=[eiéí])|j', 'S'], ['c(?=[eiéí])|z', 'T'], ['c', 'k'], ['v', 'b'], ['y', 'j'], ['ü', 'w'], ['i(?=[aeouáéóú])', 'j'], ['u(?=[aeioáéíó])', 'w']],
  osp: [['ch', 'C'], ['ll', 'L'], ['nn|ñ', 'N'], ['h', ''], ['gu(?=[ei])', 'ɡ'], ['qu', 'k'], ['ç|c(?=[ei])', '¢'], ['z', 'q'], ['g(?=[ei])|j', 'Z'], ['x', 'S'], ['c', 'k'], ['y', 'j'], ['i(?=[aeou])', 'j'], ['u(?=[aeio])', 'w']],
  gl: [['ch', 'C'], ['ll', 'L'], ['ñ', 'N'], ['h', ''], ['gu(?=[eiéí])', 'ɡ'], ['qu', 'k'], ['x', 'S'], ['c(?=[eiéí])|z', 'T'], ['c', 'k'], ['v', 'b']],
  opt: [['ch', 'C'], ['ll|lh', 'L'], ['nn|nh', 'N'], ['h', ''], ['gu(?=[ei])', 'ɡ'], ['qu', 'k'], ['ç|c(?=[ei])', '¢'], ['z', 'q'], ['g(?=[ei])|j', 'Z'], ['x', 'S'], ['c', 'k'], ['ss', 'ß'], ['(?<=<V>)s(?=<V>)', 'z'], ['ß', 's'], ['m$', 'n']],
  pt: [['ch', 'S'], ['lh', 'L'], ['nh', 'N'], ['h', ''], ['gu(?=[eiéí])', 'ɡ'], ['qu(?=[eiéí])', 'k'], ['qu', 'kw'], ['ç|c(?=[eiéí])', 'ß'], ['ss', 'ß'], ['(?<=<V>)s(?=<V>)', 'z'], ['ß', 's'], ['g(?=[eiéí])|j', 'Z'], ['x', 'S'], ['c', 'k'], ['ão', 'a~w'], ['ã', 'a~'], ['õe', 'o~j'], ['m$', 'n'], ['z$', 's']],
  ca: [['tx|ig$', 'C'], ['tj|tg', 'J'], ['ix(?!i)', 'S'], ['x', 'S'], ['ny', 'N'], ['l·l', 'l'], ['ll', 'L'], ['h', ''], ['gu(?=[eiéèí])', 'ɡ'], ['qu(?=[eiéèí])', 'k'], ['qu', 'kw'], ['ç|c(?=[eiéèí])', 'ß'], ['tz', 'q'], ['ss', 'ß'], ['(?<=<V>)s(?=<V>)', 'z'], ['ß', 's'], ['g(?=[eiéèí])|j', 'Z'], ['c', 'k'], ['r$', ''], ['ü', 'w']],
  oc: [['ch', 'C'], ['lh', 'L'], ['nh', 'N'], ['h', ''], ['gu(?=[eiéèí])', 'ɡ'], ['qu', 'k'], ['ç|c(?=[eiéèí])', 'ß'], ['tz', '¢'], ['ss', 'ß'], ['(?<=<V>)s(?=<V>)', 'z'], ['ß', 's'], ['g(?=[eiéèí])|j', 'J'], ['x', 'ts'], ['c', 'k'], ['ò', 'O'], ['ó|o', 'u'], ['(?<=<V>|O)u|w', 'w'], ['u(?=[eèaàO])', 'y'], ['a$', 'O']],
  gas: [['sh', 'S'], ['ish', 'S'], ['th', 't'], ['h', '\u0001'], ['\u0001', 'h']],
};
T.co = [...T.co, ...T.it]; T.scn = [...T.scn, ...T.it.filter(x => x[0] !== 'gli(?=<V>)')]; T.nap = [...T.nap.slice(0, 2), ...T.it, T.nap[2]]; T.an = T.ast; T.ext = T.es; T.mwl = [['ch', 'C'], ['lh', 'L'], ['nh', 'N'], ['ç|c(?=[ei])', 's'], ['x', 'S'], ['g(?=[ei])|j', 'Z'], ['qu', 'k'], ['c', 'k'], ['h', '']]; T.fax = T.opt; T['roa-opt'] = T.opt; T['roa-leo'] = T.ast; T.ist = T.vec; T.rgn = T.egl; T.pro = [...T.oc]; T['oc-gas'] = [['ish', 'S'], ['sh', 'S'], ['th$', 't'], ['h', 'ɦ'], ...T.oc.filter(x => x[0] !== 'h'), ['ɦ', 'h']];
for (const k of ['ca', 'oc', 'pro', 'oc-gas']) T[k] = [...T[k], ['b$', 'p'], ['d$', 't'], ['g$', 'k']];
const RULES = Object.fromEntries(Object.entries(T).map(([k, L]) => [k, mk([...L, ...bare, ['(.)\\1', '$1'], ["['’]", ''], ['ɡ', 'g'], ['¢', 'c']])]));
const IPA = [['t͡?ʃ', 'C'], ['d͡?ʒ', 'J'], ['t͡?s(?=[^ ]*)', 'ts'], ['ɑ̃|ã', 'a~'], ['ɔ̃|õ', 'o~'], ['ɛ̃|œ̃|ẽ', 'E~'], ['ɑ', 'a'], ['ɛ', 'E'], ['ɔ', 'O'], ['ə', '@'], ['ø', '2'], ['œ', '2'], ['ʃ', 'S'], ['ʒ', 'Z'], ['ɲ', 'N'], ['ʎ', 'j'], ['ʁ', 'r'], ['ɡ', 'g'], ['ɥ', 'H'], ['[ˈˌ.ː/\\[\\]()ʰ‿ ‑-]', '']].map(([a, b]) => [new RegExp(a, 'g'), b]);
let frSaid; const french = w => { frSaid ??= JSON.parse(fs.readFileSync(new URL('said-fr.json', DATA), 'utf8')); const L = frSaid[w]; if (!L) return null; for (const [tag, i] of L) { if (/Quebec|Louisiana|Acadia|dated|Old|Middle|Belg|Switz/.test(tag) && !/France|Paris/.test(tag)) continue; let s = i.split(/[,~]| or /)[0]; for (const [a, b] of IPA) s = s.replace(a, b); return s.normalize('NFC').replace(/@$/, ''); } return null; };
/** the sounds of a written word, or null when they cannot be told from the spelling */
/** a French pronunciation written in the phonetic alphabet */
export const fromIpa = s => { for (const [a, b] of IPA) s = s.replace(a, b); return s.normalize('NFC').replace(/@$/, ''); };
export function heard(code, word) { word = word.normalize('NFC').toLowerCase(); if (code === 'fr') return french(word); const L = RULES[code]; if (!L) return null; let s = word; for (const [a, b] of L) s = s.replace(a, b); return /^[a-zA-Z0-9@&~]+$/.test(s) ? flat(s) : null; }
/** Languages whose ordinary spelling does not say whether a stressed e or o is open: nothing can be held against the engine there. */
export const MUTE = new Set(['it', 'co', 'nap', 'scn', 'sc', 'vec', 'ist', 'ca', 'gl', 'pt', 'rm']);
export const CODES = ['fr', ...Object.keys(T).filter(k => !['opt', 'gas'].includes(k))];
