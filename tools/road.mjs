// data/road.json: for every town, the town before it on the road from Rome. On foot, over the straits by ferry; Africa and the islands by the quickest way with ships.
//   node tools/road.mjs <folder « data » of the travel times study: zenodo.org/records/24136590, CC BY 4.0> [town …]
import fs from 'node:fs'; import { project } from '../public/projection.mjs';
const DATA = process.argv[2], net = JSON.parse(fs.readFileSync(`${DATA}/network.json`)), [head, ...rows] = fs.readFileSync(`${DATA}/travel_from_rome.csv`, 'utf8').trim().split('\n').map(l => l.split(',')), column = name => rows.map(r => r[head.indexOf(name)] ? +r[head.indexOf(name)] : Infinity);
const T = fs.readFileSync(new URL('../data/towns.tsv', import.meta.url), 'utf8').trim().split('\n').slice(1).map(l => l.split('\t')).map(t => ({ en: t[4], lat: +t[6], lon: +t[7], xy: project(+t[6], +t[7]) })), at = net.nodes.map(([lon, lat]) => project(lat, lon)), far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), rome = T.findIndex(t => t.en === 'Rome');
const WALK = 22.5, links = net.nodes.map(() => []); for (const [L, slow] of [[net.edges, 1], [net.crossings, 3]]) for (const [a, b, km] of L) { links[a].push([b, km * slow / WALK]); links[b].push([a, km * slow / WALK]); }
// where each road runs, so that a town between two junctions is on it
const lines = JSON.parse(fs.readFileSync(`${DATA}/roads.geojson`)).features.map(f => f.geometry.coordinates.map(([lon, lat]) => project(lat, lon))), between = new Map(); net.edges.forEach(([a, b], e) => { const k = Math.min(a, b) + ' ' + Math.max(a, b), l = lines[e]; between.set(k, far(l[0], at[Math.min(a, b)]) < far(l[0], at[Math.max(a, b)]) ? l : [...l].reverse()); });
const run = (i, j) => { const l = between.get(Math.min(i, j) + ' ' + Math.max(i, j)) ?? []; return i < j ? l : [...l].reverse(); };

/** Dijkstra from the junctions of Rome: the junction before each one, and its day. */
const day = at.map(p => far(p, T[rome].xy) < 6 ? 0 : Infinity), before = at.map(() => -1), left = new Set(at.map((_, i) => i).filter(i => day[i] === 0)); while (left.size) { let i = -1; for (const j of left) if (i < 0 || day[j] < day[i]) i = j; left.delete(i); for (const [j, d] of links[i]) if (day[i] + d < day[j] - 1e-9) { day[j] = day[i] + d; before[j] = i; left.add(j); } }
const near = T.map(t => { let best = -1, d = 30; at.forEach((p, i) => { const q = far(p, t.xy); if (isFinite(day[i]) && q < d) { d = q; best = i; } }); return best; }), when = near.map((n, i) => i === rome ? 0 : n < 0 ? Infinity : day[n] + far(at[n], T[i].xy) / WALK);
const sea = column('days_road_and_sea_foot'), sail = T.map((t, i) => { if (i === rome) return 0; let d = 60, best = Infinity; at.forEach((p, j) => { const q = far(p, t.xy); if (q < d && isFinite(sea[j])) { d = q; best = sea[j] + q / WALK; } }); return best; });
const abroad = (t, i) => !isFinite(when[i]) || t.lat < 37.4 && t.lon > -2.5 && t.lon < 12 && !(t.lat > 36.6 && t.lon < -.5) || t.lat < 35.5 && t.lon > 9;
const via = T.map((t, i) => {
  if (i === rome) return -1;
  if (abroad(t, i)) { let best = rome, least = Infinity; T.forEach((o, j) => { if (j === i || !(sail[j] < sail[i] - .2)) return; const c = sail[j] + (far(o.xy, t.xy) / (abroad(o, j) && t.lat < 38 && o.lat < 38 ? 60 : 90)) + (j === rome ? 0 : .6); if (c < least) { least = c; best = j; } }); return best; }
  const seen = new Set(); let n = near[i], from = t.xy; while (n >= 0 && !seen.has(n)) { seen.add(n); const p = before[n], line = [at[n], ...(p >= 0 ? run(n, p) : [T[rome].xy])]; for (const spot of line) { let best = -1, d = 9; T.forEach((o, j) => { if (j === i || !(when[j] < when[i] - .4) || far(o.xy, t.xy) < 40 && j !== rome) return; const q = far(o.xy, spot); if (q < d) { d = q; best = j; } }); if (best >= 0) return best; } n = p; }
  return rome;
});
const way = i => { const L = [i]; while (via[L[0]] >= 0 && L.length < 60) L.unshift(via[L[0]]); return L; }; fs.writeFileSync(new URL('../data/road.json', import.meta.url), JSON.stringify(via) + '\n');
const long = T.map((_, i) => way(i).length); console.log('longest road', Math.max(...long), 'towns; middle', [...long].sort((a, b) => a - b)[long.length >> 1], '; by ship', T.filter(abroad).length); for (const n of process.argv.slice(3)) console.log(way(T.findIndex(t => t.en === n)).map(i => T[i].en).join(', '));
