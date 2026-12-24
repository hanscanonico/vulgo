// What each outcome of a change would cost each recorded language, after the table has changed: rewrites data/fits.json.
//   node tools/cost.mjs oj          all languages, and says which outcome each would rather have
//   node tools/cost.mjs oj fr=hi    the same, and gives French that outcome
import fs from 'node:fs'; import { AT, CHANGES } from '../public/changes.mjs'; import { tests, score, VARIETIES } from './measure.mjs';
const [, , name, ...give] = process.argv, i = AT[name], file = new URL('../data/fits.json', import.meta.url), fits = JSON.parse(fs.readFileSync(file)); if (i === undefined) throw new Error('no such change');
for (const v of VARIETIES) {
  const T = tests(v.code, 600), all = CHANGES[i].keys.map(k => { const p = [...v.pick]; p[i] = k; return [k, ...score(T, p)]; }), best = all.reduce((a, b) => b[1] + b[2] * .1 > a[1] + a[2] * .1 ? b : a), now = give.find(g => g.startsWith(v.code + '='))?.split('=')[1] ?? v.pick[i], base = all.find(a => a[0] === now);
  fits[v.code].pick[name] = now; fits[v.code].cost[name] = Object.fromEntries(all.map(([k, s]) => [k, +Math.max(0, (base[1] - s) / 100).toFixed(5)])); if (best[0] !== now) console.log(v.code.padEnd(7), 'has', now, base.slice(1).map(x => x.toFixed(2)).join('/'), ' would rather have', best[0], best.slice(1).map(x => x.toFixed(2)).join('/')); else if (now !== v.pick[i]) console.log(v.code, 'now has', now, base.slice(1).map(x => x.toFixed(2)).join('/'), 'instead of', v.pick[i], all.find(a => a[0] === v.pick[i]).slice(1).map(x => x.toFixed(2)).join('/'));
}
fs.writeFileSync(file, '{\n' + Object.entries(fits).map(([c, f]) => `${JSON.stringify(c)}: ${JSON.stringify(f)}`).join(',\n') + '\n}\n');
