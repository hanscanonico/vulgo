// The ink: a purple made of three pigments, which part as the languages do.
export const PAPER = [.937, .949, .949]; // cool white
// what each pigment looks like alone on the paper
const ALONE = { blue: [.09, .36, .72], red: [.80, .15, .27], ochre: [.86, .60, .10] }, ink = c => c.map((x, i) => -Math.log(x / PAPER[i]));
export const INKS = [ink(ALONE.blue), ink(ALONE.red), ink(ALONE.ochre)];
const TYRIAN = [.52, .74, .05], RAD = Math.PI / 180; // the whole ink: how much of each pigment
// from Latin, the languages leave in three directions: France and the north, Iberia, the Balkans
const WAYS = [[-149 * RAD, [1.05, 0, 0]], [-90 * RAD, [0, 1.05, .06]], [150 * RAD, [0, .10, 1.15]]];
/** How much of each pigment is left in a word that has been pulled to x, y (thousandths; see model.json). */
export function pigments(x, y) {
  const far = Math.hypot(x, y); if (far < 1) return [...TYRIAN]; const way = Math.atan2(y, x), pulls = WAYS.map(([a]) => Math.max(0, Math.cos(way - a)) ** 4), all = pulls[0] + pulls[1] + pulls[2]; if (all < 1e-6) return [...TYRIAN];
  const apart = (1 - Math.exp(-((far / 120) ** 1.4))) * Math.min(1, all * 1.6); return TYRIAN.map((t, i) => t * (1 - apart) + apart * WAYS.reduce((s, [, p], k) => s + p[i] * pulls[k] / all, 0));
}
/** The colour of pigments on the paper, 0 to 255. */
export const colour = (p, strength = 1) => [0, 1, 2].map(c => Math.round(255 * PAPER[c] * Math.exp(-strength * (p[0] * INKS[0][c] + p[1] * INKS[1][c] + p[2] * INKS[2][c]))));
