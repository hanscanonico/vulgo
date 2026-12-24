// A word all over the Empire, at any year: how each town says it, and the colour of its ink.
import { CHANGES } from './changes.mjs'; import { grow } from './grow.mjs'; import { flat, apart } from './sounds.mjs'; import { km } from './places.mjs'; import { pigments } from './pigments.mjs';

const LIKE = .16, GONE = .2; // how close two sounds must be to count as the same way of saying it, and how far from Latin the ink has parted for good
const PACE = 8, LATEST = 220; // a change moves about eight kilometres a year, and is two centuries late at most
const keys = s => [...s].map((c, i) => CHANGES[i].keys[parseInt(c, 36)]);
/** book: atlas.json, made by tools/data.mjs → the atlas; every town has `pick`, one outcome per change, and `years`, when each got there. */
export function atlas(book) {
  const varieties = book.varieties.map(v => ({ ...v, pick: keys(v.pick) })), towns = book.towns.map(([region, now, classical, form, en, fr, lat, lon, day, rank, pick]) => ({ region, now, classical, form, en, fr: fr || en, lat, lon, day, rank, last: book.regions[region]?.[0] ?? null, guess: !!book.regions[region]?.[1], kin: book.regions[region]?.[2] ?? '', pick: keys(book.picks[pick]) }));
  for (const t of towns) t.years = CHANGES.map((c, i) => { const h = varieties[book.homes[i][c.keys.indexOf(t.pick[i])]]; return Math.round(c.year + (h ? Math.min(LATEST, km(t, h) / PACE) : 0)); });
  /** the towns from Rome to town i, in order */
  const road = i => { const L = [i]; while (book.road[L[0]] >= 0 && L.length < 60) L.unshift(book.road[L[0]]); return L; };
  return { varieties, towns, road, word: starts => word(varieties, towns, Array.isArray(starts) ? starts : [starts]) };
}

/** The history of one word (several starts: the average of several words, for the ink alone). */
function word(varieties, towns, starts) {
  const maps = starts.map(start => {
    // the colour of a form: how far it has moved from Latin says how far its ink has parted, and today's languages that say it so say which way
    const latin = flat(start), like = varieties.map(v => ({ form: flat(grow(start, v.pick)), stands: v.stands })), seen = new Map();
    const place = form => { let p = seen.get(form); if (!p) { let x = 0, y = 0, all = 1e-9; const f = flat(form), gone = 1 - Math.exp(-((apart(f, latin) / GONE) ** 2)); if (gone > .001) for (const l of like) { const w = Math.exp(-((apart(f, l.form) / LIKE) ** 2)); x += w * l.stands[0]; y += w * l.stands[1]; all += w; } seen.set(form, p = [gone * x / all, gone * y / all]); } return p; };
    const paths = [], lives = [], grown = new Map();
    const path = i => { if (!paths[i]) { const steps = []; grow(start, towns[i].pick, Infinity, towns[i].years, steps); paths[i] = steps; } return paths[i]; };
    // the forms a town went through: [{ from: year, form, place }]. The changes apply in their order and not in the order of the years: a form is the word grown again with what has arrived by then
    const life = i => {
      if (lives[i]) return lives[i]; const { pick, years } = towns[i], steps = path(i), L = [{ from: -Infinity, form: start, place: [0, 0] }];
      for (const year of [...new Set(steps.map(s => s.year))].sort((a, b) => a - b)) { let key = ''; for (const s of steps) if (s.year <= year) key += s.change + pick[s.change] + ' '; let f = grown.get(key); if (f === undefined) grown.set(key, f = grow(start, pick, year, years)); if (f.replace('=', '') !== L.at(-1).form.replace('=', '')) L.push({ from: year, form: f, place: place(f) }); }
      return lives[i] = L;
    };
    return { path, life };
  });
  const at = (L, year) => { let k = L.length - 1; while (L[k].from > year) k--; return L[k]; };
  return {
    /** The word in town i at that year, in the engine's sounds. */
    form: (i, year) => at(maps[0].life(i), year).form,
    /** Every form it went through there: [{ from: year, form }]. */
    life: i => maps[0].life(i),
    /** What happened to it there: [{ change, year, from, to }], in the order of the changes. */
    path: i => maps[0].path(i),
    /** The pigments of town i at that year. */
    dye: (i, year) => { let x = 0, y = 0; for (const m of maps) { const p = at(m.life(i), year).place; x += p[0]; y += p[1]; } return pigments(x / maps.length, y / maps.length); },
    dyes(year) { return towns.map((_, i) => this.dye(i, year)); },
  };
}
