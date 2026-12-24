// Finds a Latin word from whatever is typed: its meaning in English or French, its Latin forms, or any of its living descendants.
import fs from 'node:fs'; import { TONGUES, ORDER } from './tongues.mjs';
const at = p => new URL('../data/' + p, import.meta.url), ALSO = { lactis: ['lac'], capus: ['caput'], vecinus: ['vicinus'], pares: ['paries'], coda: ['cauda'], coco: ['coquo'], ceresia: ['cerasus'], peduculus: ['pediculus'], genuculum: ['genu'], drictus: ['directus'], vasum: ['vas'], lilium: ['lys'], aucellus: ['avis'], blancus: ['albus'], werra: ['bellum'], metipsimus: ['ipse'] };
export const fold = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[’']/g, "'").replace(/[^\p{L}' -]/gu, '').trim().slice(0, 40);
const brief = g => { const t = g.replace(/\([^()]*\)/g, '').split(/[;:.]/)[0].split(',').map(x => x.trim()).filter(Boolean); let s = t.slice(0, 3).join(', '); if (s.length > 58) s = t.slice(0, 2).join(', '); if (s.length > 58) s = t[0]; return s.replace(/^(an?|the) (?=\p{Ll}+$)/iu, '').replace(/^\p{Lu}(?=\p{Ll})/u, x => x.toLowerCase()); };

export function lexicon() {
  const R = JSON.parse(fs.readFileSync(at('words.json'))), french = JSON.parse(fs.readFileSync(at('gloss-fr.json'))), hand = new Map(fs.readFileSync(at('gloss.tsv'), 'utf8').trim().split('\n').map(l => l.split('\t')).map(([w, en, fr]) => [w, { en, fr }]));
  const keys = new Map(), words = R.map((r, i) => { let key = fold(r.w).replace(/[^a-z]/g, ''), n = 2; while (keys.has(key)) key = fold(r.w).replace(/[^a-z]/g, '') + '-' + n++; const h = hand.get(r.w), proper = r.p === 'name', en = h && !R.slice(0, i).some(x => x.w === r.w) ? h.en : proper ? r.g.replace(/\([^()]*\)/g, '').split(/[;:.]/)[0].trim().slice(0, 60) : brief(r.g); const e = { key, w: r.w, p: r.p, f: r.f.replace(/^\*/, ''), en, fr: h?.fr ?? french[r.w] ?? '', F: r.F, i }; const island = ['sc-src', 'sc-nuo', 'sc-sro'].flatMap(c => r.F[c] ?? []); if (!r.F.sc && island.length) r.F.sc = [...new Set(island)]; // Sardinian words filed under a dialect only
    keys.set(key, e); return e; });
  // word typed → [entry, how well it fits, why]
  const index = new Map(), add = (text, e, fit, why = '') => { const k = fold(text); if (!k) return; const L = index.get(k) ?? index.set(k, []).get(k), had = L.find(x => x[0] === e); if (had) { if (had[1] < fit) { had[1] = fit; had[2] = why; } } else L.push([e, fit, why]); };
  for (const e of words) {
    add(e.w, e, 100); add(e.f, e, 98); for (const a of ALSO[e.w] ?? []) add(a, e, 99);
    for (const [lang, text] of [['en', e.en], ['fr', e.fr]]) text.split(',').forEach((t, k) => { const bare = t.trim().replace(/^(to|an?|the|un|une|le|la|les|l’|l'|se|s’|s'|be|être) ?/i, ''); add(t, e, 92 - 12 * k, lang); add(bare, e, 92 - 12 * k, lang); const parts = bare.split(/[ -]/); if (parts.length > 1) for (const x of parts) if (x.length > 3) add(x, e, 40 - 8 * k, lang); });
    for (const [c, L] of Object.entries(e.F)) for (const x of L) add(x, e, 84 - Math.min(24, ORDER.indexOf(c) < 0 ? 24 : ORDER.indexOf(c)), c + ' ' + x);
  }
  const sorted = [...index.keys()].sort();
  const find = (q, lang, most = 7) => {
    const k = fold(q); if (!k) return []; const got = new Map(), put = ([e, fit, why], less) => { const s = fit * less - e.i / 260 - (why === (lang === 'en' ? 'fr' : 'en') ? 6 : 0), had = got.get(e); if (!had || had.s < s) got.set(e, { s, why }); };
    for (const x of index.get(k) ?? []) put(x, 1); if (k.length > 1) { let a = 0, b = sorted.length; while (a < b) { const m = (a + b) >> 1; if (sorted[m] < k) a = m + 1; else b = m; } for (let i = a, n = 0; i < sorted.length && sorted[i].startsWith(k) && n < 400; i++, n++) if (sorted[i] !== k) for (const x of index.get(sorted[i])) put(x, .55 + .3 * k.length / sorted[i].length); }
    return [...got].sort((a, b) => b[1].s - a[1].s).slice(0, most).map(([e, { why }]) => { const [c, x] = why.split(' '); return { key: e.key, form: e.f, means: e[lang] || e.en, from: TONGUES[c] && x ? { word: x, tongue: TONGUES[c][lang === 'fr' ? 1 : 0] } : null }; });
  };
  return { words, get: key => keys.get(key), find };
}
