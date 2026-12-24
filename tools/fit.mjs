// Finds, for each recorded language, the outcome of every change that explains its words best: one change at a time, from the choices already in data/fits.json.
//   node tools/fit.mjs 0/4      the first quarter of the languages (four can run side by side); writes fits-0.json beside it
//   node tools/fit.mjs settle/0/4  where two choices are as good, the neighbours' one
//   node tools/fit.mjs es      one language, or several: es,pt 1 writes fits-1.json; settle/es as well
//   node tools/fit.mjs join     puts the quarters together into data/fits.json
import fs from 'node:fs'; import { CHANGES } from '../public/changes.mjs'; import { tests, score, VARIETIES } from './measure.mjs'; import { km } from '../public/places.mjs'; import { MUTE } from '../server/heard.mjs';
const file = n => new URL(`../data/${n}.json`, import.meta.url), fits = JSON.parse(fs.readFileSync(file('fits'))), arg = process.argv[2] ?? '0/1', write = (f, v) => fs.writeFileSync(f, '{\n' + Object.entries(v).map(([c, x]) => `${JSON.stringify(c)}: ${JSON.stringify(x)}`).join(',\n') + '\n}\n');
if (arg === 'join') { for (let i = 0; i < 9; i++) if (fs.existsSync(file('fits-' + i))) { Object.assign(fits, JSON.parse(fs.readFileSync(file('fits-' + i)))); fs.unlinkSync(file('fits-' + i)); } write(file('fits'), Object.fromEntries(VARIETIES.map(v => [v.code, fits[v.code]]))); process.exit(); }
// What every grammar of a language states is not put to the vote of its neighbours, where the commonest words leave it open: Portuguese and
// Galician lose l and n between vowels (dor, lua); the words that keep them, escola or elefante, came back later from books. Likewise piazza
// and raggio, œil, rage and sache, miez and prânz, eixo and dejar, cheval with its e.
const KNOWN = {
  it: { tj: 'cc', dj: 'JJ', metaphony: 'no' }, co: { tj: 'cc' }, nap: { tj: 'cc', dj: 'j' }, scn: { tj: 'cc', kj: 'cc', dj: 'j' }, sc: { tj: 'cc', kj: 'cc', dj: 'j' }, vec: { tj: 'cc', dj: 'qq' }, rm: { tj: 'cc', kj: 'CC', dj: 'qq' },
  fr: { tj: 'jq', klV: 'L', bj: 'JJ', pj: 'CC', mn: 'mm', mj: 'nJ', a1: '@', gFV: 'j' }, oc: { tj: 'q' }, ca: { tj: 'q', kj: 'cc' }, ro: { tj: 'cc', kj: 'cc', dj: 'qq', ndj: 'nq' },
  es: { tj: 'q', kj: 'cc', ks: 'jS', pl: 'L', kl: 'L' }, ast: { tj: 'q' }, pt: { ks: 'jS', mn: 'nn', lV: 'none', nV: 'port' }, gl: { ks: 'jS', mn: 'nn', lV: 'none', nV: 'none' },
};
// a spelling that does not show whether e and o are open cannot show that they closed either: there they stay as they were
const unseen = (v, i, k) => MUTE.has(v.code) && (CHANGES[i].name === 'E' && k === 'e' || CHANGES[i].name === 'O' && k === 'o');
// settle: a choice that explains a language no better than another (within a hair) gives way to the one its neighbours made
if (arg.startsWith('settle')) {
  const [, a, b] = arg.split('/'), part = b ? +a : 0, HAIR = .06, out = {}, support = (v, i, k) => { let s = 0, all = 0; for (const o of VARIETIES) if (o !== v) { const w = Math.exp(-((km(v, o) / 350) ** 2)) + 1e-6, c = CHANGES[i].keys; s += w * (o.pick[i] === k ? 1 : 0); all += w; } return s / all; };
  for (const v of VARIETIES.filter((v, i) => b ? i % +b === part : a.split(',').includes(v.code))) {
    const known = KNOWN[v.code] ?? {}, T = tests(v.code, 400), pick = v.pick.map((k, i) => known[CHANGES[i].name] ?? k), moved = [], worth = s => s[0] + s[1] * .1, top = worth(score(T, pick));
    for (let i = 0; i < CHANGES.length; i++) { if (known[CHANGES[i].name]) continue; const cost = fits[v.code].cost[CHANGES[i].name] ?? {}, mine = support(v, i, pick[i]), rivals = CHANGES[i].keys.filter(k => k !== pick[i] && !unseen(v, i, k) && 100 * (cost[k] ?? 9) < HAIR * 2 && support(v, i, k) > mine + .05).sort((a, b) => support(v, i, b) - support(v, i, a)); for (const k of rivals) { const p = [...pick]; p[i] = k; if (worth(score(T, p)) > top - HAIR) { moved.push(`${CHANGES[i].name} ${pick[i]}>${k}`); pick[i] = k; break; } } }
    const base = score(T, pick), cost = {}; for (let i = 0; i < CHANGES.length; i++) cost[CHANGES[i].name] = Object.fromEntries(CHANGES[i].keys.map(k => { const p = [...pick]; p[i] = k; return [k, +Math.max(0, (base[0] - score(T, p)[0]) / 100).toFixed(5)]; }));
    out[v.code] = { ...fits[v.code], pick: Object.fromEntries(CHANGES.map((c, i) => [c.name, pick[i]])), cost }; write(file('fits-' + part), out); console.log(v.code.padEnd(7), base.map(x => x.toFixed(1)).join('/'), moved.join(', '));
  }
  process.exit();
}
const [a, b] = arg.split('/'), part = b ? +a : +(process.argv[3] ?? 0), out = {}, worth = s => s[0] + s[1] * .1;
for (const v of VARIETIES.filter((v, i) => b ? i % +b === part : a.split(',').includes(v.code))) {
  const T = tests(v.code, 400), pick = [...v.pick], before = score(T, pick); let best = worth(before), moved = [];
  for (let pass = 0; pass < 2; pass++) { let any = false; for (let i = 0; i < CHANGES.length; i++) for (const k of CHANGES[i].keys) { if (k === pick[i] || unseen(v, i, k)) continue; const p = [...pick]; p[i] = k; const s = worth(score(T, p)); if (s > best + .03) { moved.push(`${CHANGES[i].name} ${pick[i]}>${k}`); pick[i] = k; best = s; any = true; } } if (!any) break; }
  const base = score(T, pick), cost = {}; for (let i = 0; i < CHANGES.length; i++) cost[CHANGES[i].name] = Object.fromEntries(CHANGES[i].keys.map(k => { const p = [...pick]; p[i] = k; return [k, +Math.max(0, (base[0] - score(T, p)[0]) / 100).toFixed(5)]; }));
  out[v.code] = { ...fits[v.code], pick: Object.fromEntries(CHANGES.map((c, i) => [c.name, pick[i]])), cost }; write(file('fits-' + part), out); console.log(v.code.padEnd(7), before.map(x => x.toFixed(1)).join('/'), '→', base.map(x => x.toFixed(1)).join('/'), moved.join(', '));
}
