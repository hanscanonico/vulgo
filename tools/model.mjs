// data/fits.json (what each recorded variety chose, and what every other choice would cost it) → public/model.json
//   node tools/model.mjs            node tools/model.mjs --check
import fs from 'node:fs'; import { CHANGES } from '../public/changes.mjs'; import { start } from '../public/latin.mjs'; import { grow } from '../public/grow.mjs'; import { apart, flat } from '../public/sounds.mjs';
const at = p => new URL('../' + p, import.meta.url), read = p => JSON.parse(fs.readFileSync(at(p))), CAP = .005; // a choice can cost a neighbour half a percent of its sounds at most, so that no single one decides alone
const fits = Object.entries(read('data/fits.json')).map(([code, f]) => ({ code, ...f, keys: CHANGES.map(c => { const k = f.pick[c.name] ?? c.keys[0]; if (!c.outcomes[k]) throw new Error(`${code}: ${c.name}=${k} is not in the table`); return k; }) }));

// ——— where the languages stand from one another, on a plane, seen from Latin: that gives the ink its colours
const WORDS = read('data/words.json').slice(0, 250).map(r => start(r.f, r.p === 'verb')), n = fits.length, sum = (L, f) => L.reduce((t, x, i) => t + f(x, i), 0);
const said = [...fits.map(f => WORDS.map(w => flat(grow(w, f.keys)))), WORDS.map(flat)];
const far = said.map(a => said.map(b => sum(a, (w, k) => apart(w, b[k])) / WORDS.length)), square = far.slice(0, n).map(r => r.slice(0, n).map(x => x * x)), row = square.map(r => sum(r, x => x) / n), all = sum(row, x => x) / n;
let rest = square.map((r, i) => r.map((x, j) => -.5 * (x - row[i] - row[j] + all))); const axes = ['es', 'ro'].map((right, a) => { // classical scaling: the two directions along which the languages differ most
  let v = rest.map((_, i) => Math.sin(i * 7.1 + a)), size = 0; for (let k = 0; k < 800; k++) { const u = rest.map(r => sum(r, (x, j) => x * v[j])); size = Math.hypot(...u); v = u.map(x => x / size); }
  if (v[fits.findIndex(f => f.code === right)] < 0) v = v.map(x => -x); rest = rest.map((r, i) => r.map((x, j) => x - size * v[i] * v[j])); return { size, v };
});
const latin = axes.map(({ size, v }) => sum(v, (x, i) => x * -.5 * (far[n][i] ** 2 - row[i])) / Math.sqrt(size)), stands = fits.map((_, i) => axes.map(({ size, v }, a) => v[i] * Math.sqrt(size) - latin[a])); // seen from Latin
const model = {
  varieties: fits.map((f, i) => ({ code: f.code, lat: f.lat, lon: f.lon, stands: stands[i].map(x => Math.round(1000 * x)), pick: f.keys.map((k, i) => CHANGES[i].keys.indexOf(k)).join(' '), cost: CHANGES.map(c => c.keys.map(k => Math.round(1e4 * Math.min(CAP, f.cost[c.name]?.[k] ?? (c.name === 'b' && k === 'v' ? 0 : CAP)))).join(' ')).join('|') })),
};
const text = JSON.stringify(model) + '\n', file = at('public/model.json');
if (process.argv.includes('--check')) { if (fs.readFileSync(file, 'utf8') !== text) { console.error('public/model.json is out of date: node tools/model.mjs'); process.exit(1); } console.log('model.json is up to date'); } else { fs.writeFileSync(file, text); console.log(n, 'varieties,', text.length, 'bytes; from Latin:', fits.map((f, i) => `${f.code} ${stands[i].map(x => Math.round(100 * x)).join(',')}`).join('  ')); }
