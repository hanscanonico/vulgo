// What a place would have made of Latin: one outcome per change, weighed from the recorded languages around it.
import { CHANGES, AT } from './changes.mjs';

const RAD = Math.PI / 180;
/** Kilometres between two points. */
export const km = (a, b) => { const x = Math.sin((a.lat - b.lat) * RAD / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin((a.lon - b.lon) * RAD / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };

/** The recorded languages, as model.json has them: { code, lat, lon, pick: [one outcome per change], cost: [[1/10000 of the sounds lost by each other outcome]] } */
export const unpack = model => model.varieties.map(v => ({ ...v, pick: v.pick.split(' ').map((k, i) => CHANGES[i].keys[k]), cost: v.cost.split('|').map(s => s.split(' ').map(Number)) }));

const MOST = 50; // the most that one choice can cost a neighbour, in the units of the model
const HABIT = 4; // what it costs to leave a neighbour's own choice, even for one that would explain its words as well
/**
 * One outcome per change, for a place { lat, lon }.
 *   reach     how fast a neighbour's voice fades: at that many kilometres it counts for 37 %
 *   crowd     languages that stand close together share their voice: 1, wholly; 0, not at all (eight of the recorded ones are in northern Italy)
 *   own       the language spoken there, whose voice counts more
 *   kin       languages that old writers and borrowed words show to be the closest, whose voice counts three times
 *   proof     « kF=k s#=s »: what borrowed words or inscriptions show, which overrules everything
 *   apart     the year the place lost touch with the other Latins; after it, a change needs `pull` more support to get in
 *   without   a language to leave out, to see how well the others guess it
 */
export function guess(place, varieties, { reach = 200, crowd = .5, own = null, kin = '', proof = '', apart = Infinity, pull = 0, without = null, habit = HABIT } = {}) {
  const heard = varieties.filter(v => v.code !== without), near = heard.map(v => [v, Math.exp(-km(place, v) / reach) / heard.reduce((t, o) => t + Math.exp(-km(v, o) / 200), 0) ** crowd * (kin.split(' ').includes(v.code) ? 3 : 1) + (v.code === own ? 2 : 0)]), all = near.reduce((t, [, w]) => t + w, 0);
  const pick = CHANGES.map((c, i) => {
    let least = Infinity, best = 0; for (let k = 0; k < c.keys.length; k++) { let t = c.year >= apart && c.calm && c.keys[k] !== c.calm ? pull * MOST * all : 0; for (const [v, w] of near) t += w * (v.cost[i][k] + (v.pick[i] === c.keys[k] ? 0 : habit)); if (t < least) { least = t; best = k; } } return c.keys[best];
  });
  return prove(pick, proof);
}
/** Puts what is proved in the place of what is guessed. */
export function prove(pick, proof = '') { for (const p of proof.split(' ').filter(Boolean)) { const at = p.lastIndexOf('='), i = AT[p.slice(0, at)], key = p.slice(at + 1); if (i === undefined || !CHANGES[i].outcomes[key]) throw new Error(`no such proof: ${p}`); pick[i] = key; } return pick; }
