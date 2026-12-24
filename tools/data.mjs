// data/towns.tsv + public/model.json → public/atlas.json: how every town speaks, the day the ink gets there, and the order in which labels get their place.
//   node tools/data.mjs            node tools/data.mjs --check            node tools/data.mjs --soak   after a new map or a new town
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { project, FRAME } from '../public/projection.mjs'; import { km, unpack, guess, prove } from '../public/places.mjs'; import { CHANGES } from '../public/changes.mjs'; import { REGIONS, RULES } from './regions.mjs';
const at = p => new URL('../' + p, import.meta.url), T = fs.readFileSync(at('data/towns.tsv'), 'utf8').trim().split('\n').slice(1).map(l => l.split('\t')).map(t => ({ region: t[0], now: t[1] === '-' ? '' : t[1], classical: t[2], form: t[3], en: t[4], fr: t[5], lat: +t[6], lon: +t[7] }));
// the lower half of soak.webp holds the day the ink arrives, 80 days for the full range; what it says at each town is kept in data/soak.json,
// so that only a new picture or a new town needs an image program (ImageMagick 7)
if (process.argv.includes('--soak')) {
  const W = 2048, H = 1221, grey = execFileSync('magick', [at('public/map/soak.webp').pathname, '-colorspace', 'gray', '-depth', '8', 'gray:-'], { maxBuffer: 1e8 });
  const day = t => { const [x, y] = project(t.lat, t.lon), X = Math.round((x - FRAME.left) / FRAME.width * W), Y = Math.round((y - FRAME.top) / FRAME.height * H); let best = 255; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) best = Math.min(best, grey[(H + Math.min(H - 1, Math.max(0, Y + j))) * W + X + i]); return Math.round(best / 255 * 800) / 10; };
  fs.writeFileSync(at('data/soak.json'), '{\n' + T.map(t => `${JSON.stringify(t.en)}: ${day(t)}`).join(',\n') + '\n}\n');
}
const soak = JSON.parse(fs.readFileSync(at('data/soak.json'))), day = t => soak[t.en] ?? (console.error(`${t.en} is not in data/soak.json: run node tools/data.mjs --soak`), process.exit(1));
// the best known first, then always the town farthest from those already named: a label is never far, at any zoom
const FIRST = 'Rome,Paris,Barcelona,York,Carthage,Lisbon,Seville,Naples,Palermo,Cagliari,Milan,Lyon,Cologne,Vienna,Budapest,Constanța,Split,Algiers,Tangier,London,Marseille,Toulouse,Bordeaux,A Coruña,Durrës,Trier,Zaragoza,Valencia,Mérida,Skopje,Florence,Khoms (Leptis Magna),Augsburg,Geneva,Bath'.split(','), order = [], left = new Set(T.keys()), near = T.map(() => 1e9), take = i => { order.push(i); left.delete(i); T.forEach((t, j) => { near[j] = Math.min(near[j], km(t, T[i])); }); };
for (const n of FIRST) { const i = T.findIndex(t => t.en === n); if (i < 0) console.error('no town called', n); else if (left.has(i)) take(i); } while (left.size) take([...left].reduce((a, b) => near[b] > near[a] ? b : a));
const rank = []; order.forEach((i, r) => { rank[i] = r; });

// ——— how each town speaks: its own language, or what its neighbours let one guess
const varieties = unpack(JSON.parse(fs.readFileSync(at('public/model.json')))), known = new Set(varieties.map(v => v.code));
for (const t of T) { const r = REGIONS[t.region] ?? {}; t.pick = guess(t, varieties, { reach: r.reach, own: known.has(t.now) ? t.now : RULES[t.now] ?? null, kin: r.kin, proof: r.proof, apart: r.apart, pull: r.pull }); }
// a way of speaking is not scattered: a lost town goes with the lost towns around it
const lost = T.filter(t => REGIONS[t.region]?.last && !t.now), land = t => REGIONS[t.region].land ?? 'E', said = lost.map(t => t.pick);
lost.forEach(t => { const near = lost.map((o, j) => [j, land(o) === land(t) ? Math.exp(-((km(t, o) / 180) ** 2)) : 0]).filter(x => x[1] > .01); t.pick = prove(CHANGES.map((c, i) => { const n = {}; for (const [j, w] of near) n[said[j][i]] = (n[said[j][i]] ?? 0) + w; return Object.keys(n).reduce((a, b) => n[b] > n[a] ? b : a); }), REGIONS[t.region].proof); });
// where each outcome weighs most, and so where it is taken to start
const homes = CHANGES.map((c, i) => c.keys.map((key, k) => { let most = -1, best = 0; varieties.forEach((v, j) => { if (v.pick[i] !== key) return; const hurt = Math.min(...v.cost[i].filter((_, q) => q !== k)); if (hurt > most) { most = hurt; best = j; } }); return best; }));
const picks = [], short = pick => pick.map((k, i) => CHANGES[i].keys.indexOf(k).toString(36)).join(''), number = pick => { const s = short(pick); let n = picks.indexOf(s); if (n < 0) n = picks.push(s) - 1; return n; };
const towns = T.map((t, i) => JSON.stringify([t.region, t.now === '-' ? '' : t.now, t.classical, t.form, t.en, t.fr === t.en ? '' : t.fr, t.lat, t.lon, day(t), rank[i], number(t.pick)])), regions = Object.fromEntries(Object.entries(REGIONS).filter(([, r]) => r.last).map(([k, r]) => [k, [r.last, r.guess ? 1 : 0, ...(r.kin ? [r.kin] : [])]]));
const text = `{"regions":${JSON.stringify(regions)},\n"varieties":${JSON.stringify(varieties.map(v => ({ code: v.code, lat: v.lat, lon: v.lon, stands: v.stands, pick: short(v.pick) })))},\n"homes":${JSON.stringify(homes)},\n"picks":${JSON.stringify(picks)},\n"road":${JSON.stringify(JSON.parse(fs.readFileSync(at('data/road.json'))))},\n"towns":[\n${towns.join(',\n')}\n]}\n`, file = at('public/atlas.json');
if (process.argv.includes('--check')) { if (fs.readFileSync(file, 'utf8') !== text) { console.error('public/atlas.json is out of date: node tools/data.mjs'); process.exit(1); } console.log('atlas.json is up to date'); } else { fs.writeFileSync(file, text); console.log(T.length, 'towns,', picks.length, 'ways of speaking,', text.length, 'bytes'); }
