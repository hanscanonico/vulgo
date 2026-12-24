// What the voice is given to read: the engine's sounds in the phonetic symbols it was taught, and a blend of voices for the place. Every reading is made once and kept.
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto';
import { km } from '../public/places.mjs'; import { apart } from '../public/sounds.mjs'; import { heard } from './heard.mjs';
const SIGN = { I: 'ɪ', E: 'ɛ', O: 'ɔ', U: 'ʊ', 2: 'ø', 9: 'œ', '@': 'ə', 1: 'ɨ', '&': 'æ', 3: 'ə', 4: 'ə', 5: 'ə', g: 'ɡ', B: 'β', T: 'θ', D: 'ð', G: 'ɣ', S: 'ʃ', Z: 'ʒ', c: 'ʦ', q: 'ʣ', C: 'ʧ', J: 'ʤ', K: 'c', Y: 'ɟ', X: 'ç', N: 'ɲ', M: 'ŋ', L: 'ʎ', R: 'ʁ', H: 'ɥ', '~': '\u0303', "'": 'ˈ', '=': '' }, VOWELS = 'iIeEaOoUuy29@1&345', vowel = c => c !== undefined && VOWELS.includes(c);
/** « n'Otte= » → « nˈɔtːe »: the stress goes right before its vowel, as in the readings the voice learnt from. */
export function spoken(form) { const s = form.replace(/=$/, ''); let out = ''; for (let i = 0; i < s.length; i++) { const c = s[i]; out += c === s[i - 1] && !vowel(c) ? 'ː' : SIGN[c] ?? c; } return out; }

/** The double consonants of the languages that still say them: heard() leaves them out. */
const long = (code, word, s) => { if (!s || !/^(it|sc|scn|nap|co)$/.test(code)) return s; for (const m of word.matchAll(/([bcdfglmnprstvzḍ])\1|ddh|cqu/g)) { const n = (word.slice(0, m.index).normalize('NFD').match(/[aeou]|i(?![aeou])/g) ?? []).length; let k = 0, i = 0; while (i < s.length && k < n) if (vowel(s[i++])) k++; if (k === n && i && s[i] && !vowel(s[i]) && s[i] !== s[i + 1]) s = s.slice(0, i) + s[i] + s.slice(i); } return s; };
/** A real word as it is spelt today, with the stress where the engine has it, since both come from the same Latin word → engine's sounds, or null if the spelling does not tell. */
export function real(code, word, form) {
  const s = long(code, word, heard(code, word)); if (!s) return null; const spots = [...s].map((c, i) => vowel(c) && s[i + 1] !== undefined || vowel(c) ? i : -1).filter(i => i >= 0); if (!spots.length) return null; const p = form.indexOf("'"), E = form.replace(/['=]/g, ''), head = E.slice(0, Math.max(0, p)), v = E[p] ?? 'a', tail = E.slice(p + 1), D = (a, b) => apart(a, b) * Math.max(a.length, b.length, 1);
  let best = spots.at(-1), least = Infinity; for (const i of code === 'fr' ? [spots.filter(i => s[i] !== '@').at(-1) ?? spots.at(-1)] : spots) { const c = D(head, s.slice(0, i)) + D(v, s[i]) + D(tail, s.slice(i + 1)); if (c < least) { least = c; best = i; } } // an ordinary spelling does not say whether e and o are open; the rules of the place do
  const open = { e: 'E', o: 'O' }[s[best]] === v ? v : s[best]; return s.slice(0, best) + "'" + open + s.slice(best + 1);
}

const PAUSE = { ',': ',', '.': '.', ':': ',', '?': '?' };
/** A line of the tale, ready to be read: the small words have no stress, an elided one leans on the next. */
export const phrase = line => line.words.map((w, i) => w.mark ? PAUSE[w.mark] : (i && !line.words[i - 1].joined ? ' ' : '') + spoken(w.form)).join('');

/** The voices, and which land each one learnt to speak in. */
const HOME = { it: { f: 'if_sara', m: 'im_nicola', lat: 42.5, lon: 12.5 }, es: { f: 'ef_dora', m: 'em_alex', lat: 40, lon: -4 }, fr: { f: 'ff_siwis', m: 'im_nicola', lat: 47.5, lon: 2 }, pt: { f: 'pf_dora', m: 'pm_alex', lat: 39.5, lon: -8 } };
/** A place's own voice: the nearer lands count more, and its name decides between a man and a woman. */
export function blend(town) {
  let h = 7; for (const c of town.en) h = h * 31 + c.charCodeAt(0) >>> 0; const who = h % 5 < 2 ? 'm' : 'f', mix = {}; let all = 0;
  for (const v of Object.values(HOME)) { const w = Math.exp(-((km(town, v) / 700) ** 2)) + .02; mix[v[who]] = (mix[v[who]] ?? 0) + w; all += w; } return Object.fromEntries(Object.entries(mix).map(([k, w]) => [k, Math.round(w / all * 100) / 100]).filter(x => x[1] > .04));
}

/** The shelf of finished readings, and the way to the voice. */
export class Voice {
  /** url: where the voice listens (null: no voice, only the shelf); folder: the shelf; room: the most it may hold, in bytes */
  constructor({ url = null, folder, room = 600e6, wait = 24 }) { Object.assign(this, { url, folder, room, wait }); this.queue = Promise.resolve(); this.waiting = 0; this.making = new Map(); this.size = 0; fs.mkdirSync(folder, { recursive: true }); for (const f of fs.readdirSync(folder)) if (f.endsWith('.mp3')) this.size += fs.statSync(path.join(folder, f)).size; }
  /** Phonetic symbols → an mp3, or null when the voice is away or has too much to do. may: asked before anything new is read */
  async read(say, mix, { speed = .92, may = () => true } = {}) {
    const name = createHash('sha256').update(JSON.stringify([say, mix, speed, 1])).digest('hex').slice(0, 32) + '.mp3', file = path.join(this.folder, name); try { const b = await fs.promises.readFile(file); fs.promises.utimes(file, new Date(), new Date()).catch(() => {}); return b; } catch {}
    if (!this.url) return null; const had = this.making.get(name); if (had) return had; if (this.waiting >= this.wait || !may()) return null;
    this.waiting++; const job = this.queue.then(async () => { try { const r = await fetch(this.url + '/say', { method: 'POST', body: JSON.stringify({ say, mix, speed }), signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(`the voice answers ${r.status}`); const b = Buffer.from(await r.arrayBuffer()); await fs.promises.writeFile(file + '.part', b); await fs.promises.rename(file + '.part', file); this.size += b.length; if (this.size > this.room) this.prune(); return b; } catch (e) { console.error('voice:', e.message); return null; } finally { this.waiting--; this.making.delete(name); } }); this.making.set(name, job); this.queue = job; return job;
  }
  /** Takes away the readings nobody has asked for in the longest time. */
  prune() { const L = fs.readdirSync(this.folder).filter(f => f.endsWith('.mp3')).map(f => { const s = fs.statSync(path.join(this.folder, f)); return { f, size: s.size, at: s.mtimeMs }; }).sort((a, b) => a.at - b.at); let all = L.reduce((t, x) => t + x.size, 0); for (const x of L) { if (all < this.room * .8) break; fs.unlinkSync(path.join(this.folder, x.f)); all -= x.size; } this.size = all; }
}
