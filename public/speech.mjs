// Whole sentences in the speech of any town. The words go through the town's own changes. The very small ones (the, and, with) wear down in ways
// no rule foretells: they are those of the nearest recorded language, and so are a few choices between two words (plus or magis for « more »,
// mandūcāre or comēre for « eat ») and between the plural in -s of the west and the one without it, from Italy to the Black Sea.
import { grow } from './grow.mjs'; import { start } from './latin.mjs'; import { km } from './places.mjs';

const SLOT = ['the', 'the+', 'thef', 'and', 'by', 'with', 'at', 'self', 'more', 'man', 'who', 'want', 'eat', 'eats', 'plural'], M = 'mandūcāre mandūcat', C = 'comēre =k\'ome', V = 'volēs', Q = 'quaeris';
const OF = new Map(`fr l@ l la e paR avEk a s@ plūs hominem quī V M s
frp lu l la e per avwe a s@ plūs hominem quī V M s
oc lu l la e per amb a se magis hominem quī V M s
oc-gas lu l la e per dab a se magis hominem quī V M s
ca el l la i per amb a es magis hominem quī V M s
an o l a e per kon a se magis hominem quī Q M s
es el el la i por kon a se magis hominem quem Q C s
ast el l la i per kon a se magis hominem quem Q C s
mwl l l la i per kun a se magis hominem quem Q C s
gl o o a e por kon a se magis hominem quem Q C s
pt u u a i pur kom a se magis hominem quem Q C s
it il l la e per kon a si plūs homo quī V M i
co u l a e per ku a si plūs homo quī V M i
sc su s sa e per kun a si plūs hominem quī Q M s
scn lu l la e pi ku a si plūs homo quī V M i
nap o l a e pe ku a se plūs homo quī V M i
vec el l la e par kon a se plūs homo quī V M i
lij u l a e pe kun a se plūs homo quī V M i
lmo el l la e per kun a se plūs homo quī V M i
pms @l l la e p@r kun a se plūs homo quī V M i
egl al l la e per kun a s@ plūs homo quī V M i
rgn e l la e par kun a s@ plūs homo quī V M i
rm il l la e per kun a s@ plūs homo quī V M s
lld l l la i per kun a se plūs homo quī V M s
fur il l la e par kun a si plūs homo quī V M s
ist el l la e par kun a se plūs homo quī V M i
dlm el l la e per kun a se plūs hominem quī V M i
ro +ul +ul +a Si pe ku la se magis homo quem V M i
rup +lu +lu +a Si pri ku la si magis homo quem V M i`.split('\n').map(l => { const [code, ...w] = l.replace(' V ', ` ${V} `).replace(' Q ', ` ${Q} `).replace(/ M /, ` ${M} `).replace(/ C /, ` ${C} `).split(' '); return [code, Object.fromEntries(w.map((x, i) => [SLOT[i], x]))]; }));
const GLOSS = { the: ['the', 'le'], thef: ['the', 'la'], and: ['and', 'et'], by: ['by', 'par'], with: ['with', 'avec'], at: ['at', 'à'], self: ['each other', 'se'], more: ['more', 'plus'], man: ['man', 'homme'], who: ['who', 'qui'], want: ['do you want', 'veux-tu'], eat: ['eat', 'manger'], eats: ['eats', 'mange'] }, WORDS = 'more man who want eat eats';
const vowel = c => c !== undefined && 'iIeEaOoUuy29@1&345'.includes(c), sung = s => /[iIeEaOoUuy29@1&]/.test(s);

/** The recorded language whose small words a town takes: its own, or the one whose voice carries farthest there. */
export function nearest(town, varieties) { let best = null, most = -1; for (const v of varieties) if (OF.has(v.code)) { const w = (v.code === town.now ? 1e9 : 0) + Math.exp(-km(town, v) / 200) * ((town.kin ?? '').split(' ').includes(v.code) ? 3 : 1); if (w > most) { most = w; best = v.code; } } return best; }

/**
 * A line in the speech of a town. In `say`, each word is « Latin|English|French »; « =… » is already in the engine's sounds, {the} and the like
 * come from the table above, and OS and AS at the end are the plural the place would use.
 * → { en, fr, words: [{ form, latin, from, en, fr, small, joined } | { mark: ',' }] }, form in the engine's sounds
 */
export function speak(line, town, varieties) {
  const small = OF.get(nearest(town, varieties)), clear = s => s.replace(/\+/g, ' '), words = line.say.split(' ').map(w => {
    if (/^[,.:?]$/.test(w)) return { mark: w }; const slot = /^\{(\w+)\}$/.exec(w)?.[1]; if (slot && !WORDS.includes(slot)) return { slot, form: small[slot], en: GLOSS[slot][0], fr: GLOSS[slot][1], small: true };
    let [latin, en, fr] = slot ? [small[slot], ...GLOSS[slot]] : w.split('|'); latin = latin.replace(/OS$/, small.plural === 's' ? 'ōs' : 'ī').replace(/AS$/, small.plural === 's' ? 'ās' : 'ae'); const ready = latin[0] === '=', from = ready ? latin.slice(1) : start(latin, /[āēī]re$/.test(latin)); let form = grow(from, town.pick); if (!sung(form)) form = grow(from.replace(/[iIeEaOoUu]/, "'$&"), town.pick); return { latin: ready ? '' : latin, from, form, en: clear(en), fr: clear(fr) };
  }), out = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i], next = words[i + 1]; if (w.slot === 'the' || w.slot === 'thef') {
      if (w.form[0] === '+') { const n = next.form, end = n.at(-1); out.push({ ...next, form: w.slot === 'thef' ? (end === 'a' || end === '@' ? n.slice(0, -1) : n) + 'a' : 'eEi'.includes(end) ? n + 'le' : n.replace(/[uo@]$/, '') + w.form.slice(1), en: 'the ' + next.en, fr: w.fr + ' ' + next.fr }); i++; continue; }
      if (vowel(next.form.replace("'", '')[0])) { const form = w.slot === 'the' ? small['the+'] : vowel(w.form.at(-1)) && small['the+'] === 'l' ? w.form.slice(0, -1) || 'l' : w.form; out.push({ ...w, form, joined: form.length === 1 && !vowel(form) }); continue; }
    } out.push(w);
  }
  return { en: line.en, fr: line.fr, words: out };
}
