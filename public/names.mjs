// The words written on the map, in the towns that say them.
import { project } from './projection.mjs'; import { colour } from './pigments.mjs';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), css = c => `rgb(${c})`, PALE = '#F6F9F9', FACE = 'Junicode, Georgia, serif';

/** towns: in the order of the ink; each has rank, day, name. */
export function names(canvas, towns) {
  const g = canvas.getContext('2d'), order = towns.map((_, i) => i).sort((a, b) => towns[a].rank - towns[b].rank), spot = towns.map(t => project(t.lat, t.lon)), widths = new Map(); let chosen = [], key = '';
  const font = (size, real) => `${real ? '600' : 'italic 500'} ${size}px ${FACE}`, wide = (s, size, real) => { const k = (real ? 1 : 0) + s; let w = widths.get(k); if (w === undefined) { g.font = font(100, real); widths.set(k, w = g.measureText(s).width / 100); } return w * size; };
  const sizeOf = v => clamp(14.5 + 5.5 * Math.log2(v.scale / .27) / 2, v.w < 600 ? 13.5 : 14.5, 21);
  /** which towns have room for their word: those already in place first, so that nothing jumps when one looks closer */
  const choose = (view, longest) => {
    const v = view.v, size = sizeOf(v), named = v.scale > .55, tall = (named ? 2.15 : 1.12) * size, taken = [], kept = new Set(chosen), list = []; const put = i => { const [x, y] = view.at(...spot[i]); if (x < -160 || y < -60 || x > v.w + 160 || y > v.h + 60) return; const w = Math.max(longest(i, size), named ? g.measureText(towns[i].name).width : 0) / 2 + 3; for (const b of taken) if (Math.abs(b[0] - x) < b[2] + w && Math.abs(b[1] - y) < tall) return; taken.push([x, y, w]); list.push(i); };
    g.font = `${size * .72}px ${FACE}`; for (const i of order) if (kept.has(i)) put(i); for (const i of order) if (!kept.has(i)) put(i); chosen = list;
  };
  return {
    clear() { widths.clear(); key = ''; chosen = []; },
    /** say(i) → { text, real }; longest(i): every text it may show for this word; day: how far the ink has run; dye(i): its pigments */
    draw({ view, dpr, say, texts, day, dye, wordKey, chosenTown, hover, dry }) {
      const v = view.v, size = sizeOf(v), k = [wordKey, v.w, v.h, v.scale.toFixed(3), Math.round(v.x * v.scale / 60), Math.round(v.y * v.scale / 60)].join(); if (k !== key) { if (key.split(',')[0] !== String(wordKey)) chosen = []; key = k; choose(view, (i, s) => Math.max(...texts(i).map(t => wide(t.text, s, t.real)))); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, v.w, v.h); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; const named = v.scale > .55, shown = new Set(chosen);
      const write = (i, strong) => {
        const [x, y] = view.at(...spot[i]), { text, real } = say(i), a = strong ? 1 : clamp((day - towns[i].day - 1) / 3, 0, 1) ; if (a <= 0) return; const gone = !strong && dry?.(i); const s = strong ? size * 1.28 : size, ink = css(colour(dye(i), 1.75)); g.globalAlpha = a; const under = gone ? 'rgba(243,246,246,.5)' : ink, on = gone ? ink : PALE;
        g.font = font(s, real); g.strokeStyle = under; g.lineWidth = strong ? 9 : gone ? 3 : 4.2; g.strokeText(text, x, y + s * .3); g.fillStyle = on; g.fillText(text, x, y + s * .3);
        if (named || strong) { const n = s * .74, d = strong ? s * 1.18 : s * 1.08; g.font = `500 ${n}px ${FACE}`; g.lineWidth = strong ? 6 : 3; g.strokeText(towns[i].name, x, y + s * .3 + d * .82); g.fillText(towns[i].name, x, y + s * .3 + d * .82); }
      };
      // a pinhole for every town without room
      g.fillStyle = PALE; for (const i of order) if (!shown.has(i) && day > towns[i].day + 2) { const [x, y] = view.at(...spot[i]); g.globalAlpha = .55; g.beginPath(); g.arc(x, y, clamp(v.scale * 3.4, .9, 2.1), 0, 7); g.fill(); }
      const over = [chosenTown, hover].filter(i => i != null); const near = i => over.some(o => { if (o === i) return true; const [a, b] = [view.at(...spot[o]), view.at(...spot[i])], w = wide(say(o).text, size * 1.28, say(o).real) / 2 + wide(say(i).text, size, say(i).real) / 2 + 12; return Math.abs(a[0] - b[0]) < w && Math.abs(a[1] - b[1]) < size * 2.5; });
      for (const i of chosen) if (!over.length || !near(i)) write(i, false); for (const i of new Set(over)) write(i, true); g.globalAlpha = 1;
    },
    /** The town nearest to a point of the canvas. */
    near(view, x, y, reach = 34) { let best = null, d = reach; for (let i = 0; i < towns.length; i++) { const [a, b] = view.at(...spot[i]), q = Math.hypot(a - x, (b - y) * 1.3) + (chosen.includes(i) ? 0 : 5); if (q < d) { d = q; best = i; } } return best; },
    get count() { return chosen.length; },
  };
}
