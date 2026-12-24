// The engine's sounds written for people (letters, phonetic alphabet), and how far apart two words are. Signs: latin.mjs.

// ——— in letters: one spelling per sound, the same everywhere, so that two places can be compared at a glance
const PLAIN = {
  i: 'i', I: 'i', e: 'e', E: 'e', a: 'a', O: 'o', o: 'o', U: 'u', u: 'u', y: 'ü', 2: 'ö', 9: 'ö', '@': 'ë', 1: 'â', '&': 'ä', 3: 'ë', 4: 'ë', 5: 'ë',
  B: 'v', T: 'th', D: 'dh', x: 'kh', G: 'gh', S: 'sh', Z: 'zh', c: 'ts', q: 'dz', C: 'ch', J: 'j', K: 'ky', Y: 'gy', X: 'hy', N: 'ñ', M: 'ng', L: 'lh', R: 'r', H: 'u',
}, DOUBLE = { S: 'ssh', Z: 'zzh', c: 'tts', q: 'ddz', C: 'cch', K: 'kky', Y: 'ggy', L: 'llh', N: 'ññ', T: 'tth', D: 'ddh', x: 'kkh', G: 'ggh', B: 'vv' }, isVowel = c => c !== undefined && 'iIeEaOoUuy29@1&345'.includes(c), FRONT = 'iIeEy29&';
/** A guess as we write it: « nòtte », « kent », « guatër ». */
export function letters(word) {
  const s = word.replace(/=$/, ''); let out = ''; const syllables = [...s].filter(isVowel).length;
  for (let i = 0; i < s.length; i++) {
    const c = s[i]; if (c === "'" || c === '~') continue; const stressed = s[i - 1] === "'", next = s[i + 1], after = next === "'" ? s[i + 2] : next;
    if (isVowel(c)) { const last = i === s.length - 1, a = PLAIN[c]; out += (stressed && c === 'E' ? 'è' : stressed && c === 'O' ? 'ò' : stressed && last && syllables > 1 ? a + '\u0301' : a) + (next === '~' ? '\u0303' : ''); continue; }
    if (next === c && c !== 'j' && c !== 'w') { out += DOUBLE[c] ?? (c === 'k' ? (FRONT.includes(s[i + 2] === "'" ? s[i + 3] : s[i + 2]) && s[i + 2] ? 'kk' : 'cc') : PLAIN[c] === undefined ? c + c : PLAIN[c] + PLAIN[c]); i++; continue; }
    if (c === 'k') { if (after === 'w' && isVowel(s[i + (next === "'" ? 3 : 2)] === "'" ? s[i + 3] : s[i + 2])) { out += 'qu'; i++; } else out += after !== undefined && (FRONT.includes(after) || after === 'j') ? 'k' : 'c'; continue; }
    if (c === 'j') { out += isVowel(s[i - 1]) || s[i - 1] === '~' ? 'i' : i === 0 || s[i - 1] === undefined ? 'y' : after === 'i' ? '' : 'i'; if (isVowel(s[i - 1]) && isVowel(after)) out = out.slice(0, -1) + 'y'; continue; }
    if (c === 'w') { out += isVowel(s[i - 1]) && !isVowel(after) ? 'u' : i === 0 || isVowel(s[i - 1]) ? 'w' : 'u'; continue; }
    if (c === 'M' && after && 'kg'.includes(after)) { out += 'n'; continue; }
    out += PLAIN[c] ?? c;
  }
  return out.normalize('NFC');
}

// ——— in the phonetic alphabet
const IPA = { I: 'ɪ', E: 'ɛ', O: 'ɔ', U: 'ʊ', 2: 'ø', 9: 'œ', '@': 'ə', 1: 'ɨ', '&': 'æ', 3: 'ə', 4: 'ə', 5: 'ə', g: 'ɡ', B: 'β', T: 'θ', D: 'ð', G: 'ɣ', S: 'ʃ', Z: 'ʒ', c: 'ts', q: 'dz', C: 'tʃ', J: 'dʒ', K: 'c', Y: 'ɟ', X: 'ç', N: 'ɲ', M: 'ŋ', L: 'ʎ', R: 'ʁ', H: 'ɥ', '~': '\u0303' };
/** Where the syllable of the stressed vowel begins: « no'tte » splits its double, « pa'tre » keeps tr together. */
function onset(s, at) { let i = at; if (i && 'jwH'.includes(s[i - 1]) && i > 1 && !isVowel(s[i - 2])) i--; if (i && !isVowel(s[i - 1]) && s[i - 1] !== '~') { i--; if (i && 'rlR'.includes(s[i]) && 'pbtdkgfvBTDG'.includes(s[i - 1])) i--; } return i; }
export function ipa(word) {
  const s = word.replace(/=$/, ''), at = s.indexOf("'"), bare = s.replace(/'/g, ''), many = [...bare].filter(isVowel).length > 1, put = at >= 0 && many ? onset(bare, at) : -1; let out = '';
  for (let i = 0; i < bare.length; i++) { if (i === put) out += 'ˈ'; const c = bare[i]; if (c === bare[i - 1] && !isVowel(c) && i !== put) { out += 'ː'; continue; } out += IPA[c] ?? c; } return out.normalize('NFC');
}

// ——— how far apart two words are: 0 the same, 1 nothing in common
const KIND = {}; for (const [signs, kind] of [['iIeEaOoUuy29@1&', 'v'], ['pbfvBmw', 'l'], ['tdTDszcqnlrR', 'd'], ['SZCJKYXNLj', 'p'], ['kgxGhM', 'k']]) for (const c of signs) KIND[c] = kind;
const HEIGHT = { i: [0, 0], I: [0, 0], y: [0, .8], u: [0, 2], U: [0, 2], e: [1, 0], E: [1.4, 0], 2: [1, .8], 9: [1.4, .8], '@': [1.2, 1], 1: [.4, 1], '&': [1.7, .3], a: [2, 1], o: [1, 2], O: [1.4, 2] };
const NEAR = new Map(); for (const [two, d] of Object.entries({ bB: .1, bv: .3, vB: .2, fv: .35, pb: .35, td: .35, kg: .35, sz: .25, SZ: .3, CJ: .35, cq: .3, cs: .3, qz: .3, cT: .3, sT: .3, CS: .35, JZ: .3, Jj: .45, Yj: .2, JY: .25, CK: .2, gG: .1, dD: .1, xh: .2, fh: .5, Xj: .6, Lj: .4, Ll: .4, Nn: .4, nm: .4, nM: .15, rR: 0, lr: .45, cC: .35, qJ: .35, zJ: .4, zZ: .35, sS: .3, xS: .5, wB: .5, wv: .5, wu: .3, ji: .3, Zj: .5, ST: .6, dr: .5, zd: .5, zD: .3, dz: .5, qd: .4, kK: .4, gY: .4, xk: .4 })) { NEAR.set(two, d); NEAR.set(two[1] + two[0], d); }
const swap = (a, b) => {
  if (a === b) return 0; const near = NEAR.get(a + b); if (near !== undefined) return near; const A = HEIGHT[a], B = HEIGHT[b];
  if (A && B) { const h = Math.abs(A[0] - B[0]); return Math.min(1, .5 * h + .3 * Math.abs(A[1] - B[1]) + (h === .4 && A[1] === B[1] ? -.1 : .05)); } return !A !== !B ? 1.3 : KIND[a] === KIND[b] ? .7 : 1;
}, drop = c => c === '~' ? .3 : '@jwh'.includes(c) ? .6 : c === ' ' ? 0 : 1;
export function apart(a, b) {
  const n = a.length, m = b.length; let P = new Float64Array(m + 1), Q = new Float64Array(m + 1); for (let j = 1; j <= m; j++) P[j] = P[j - 1] + drop(b[j - 1]);
  for (let i = 1; i <= n; i++) { Q[0] = P[0] + drop(a[i - 1]); for (let j = 1; j <= m; j++) Q[j] = Math.min(P[j - 1] + swap(a[i - 1], b[j - 1]), P[j] + drop(a[i - 1]), Q[j - 1] + drop(b[j - 1])); [P, Q] = [Q, P]; } return Math.min(1, P[m] / Math.max(n, m, 1));
}
/** The engine's sounds without what ordinary spellings cannot show: stress, double consonants, which i and u are vowels. */
export const flat = s => s.replace(/['=]/g, '').replace(/([^~])\1/g, '$1').replace(/R/g, 'r').replace(/(?<=[^aeiouyEO@2])u(?=[aeioEO@])/g, 'w').replace(/(?<=[^aeiouyEO@2]|^)i(?=[aeouEO@])/g, 'j').replace(/(?<=[aeouEO@])i(?=[^aeiouEO@y2]|$)/g, 'j').replace(/(?<=[aeioEO@])u(?=[^aeiouEO@y2]|$)/g, 'w').replace(/iw(?=[^aeiouEO@y2]|$)/g, 'ju');
const loose = s => s.replace(/9~/g, 'E~').replace(/E/g, 'e').replace(/O/g, 'o').replace(/@/g, 'e').replace(/9/g, '2').replace(/B/g, 'b').replace(/G/g, 'g').replace(/D/g, 'd').replace(/U/g, 'u').replace(/I/g, 'i').replace(/i(?=[aeou])/g, 'j').replace(/u(?=[aeio])/g, 'w');
/** The same word, as far as an ordinary spelling can tell. */
export const same = (a, b) => loose(a) === loose(b);
