// The strip of filter paper: every town is a line, every point across it a year, and the ink comes apart along it.
import { colour } from './pigments.mjs';
export const FROM = 100, TO = 2026;
/** From top to bottom: ochre, blue, red, and at the foot what has stayed as it was. */
function sorted(word, towns) { const dye = towns.map((_, i) => word.dye(i, TO)), place = ([b, r, o]) => { const all = b + r + o, split = Math.max(b, r, o) / all; return o / all > .5 ? o / all * -1 - 2 : split < .62 && Math.abs(b / all - .4) < .12 ? 2 - split : b > r ? -1 - b / all + r / all * .4 : 1 - split * .5; }; return towns.map((_, i) => i).sort((a, b) => place(dye[a]) - place(dye[b]) || towns[a].lon - towns[b].lon); }

export function strip(canvas) {
  let sheet = null, seen = TO; const g = canvas.getContext('2d');
  const show = () => { const w = canvas.width, h = canvas.height; g.clearRect(0, 0, w, h); if (!sheet) return; const x = Math.round((seen - FROM) / (TO - FROM) * w); if (x <= 0) return; g.save(); g.beginPath(); g.rect(0, 0, x, h); g.clip(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(sheet, 0, 0, w, h); g.restore(); };
  return {
    /** Draws the history of a word over all the towns. */
    paint(word, towns) {
      const w = canvas.width, rows = towns.length; if (!w) return; const c = document.createElement('canvas'); c.width = Math.min(w, 1400); c.height = rows; const p = c.getContext('2d'), X = y => (y - FROM) / (TO - FROM) * c.width, css = d => `rgb(${colour(d, .98)})`, soft = c.width * 34 / (TO - FROM);
      sorted(word, towns).forEach((i, row) => { const life = word.life(i); p.fillStyle = css(word.dye(i, FROM)); p.fillRect(0, row, c.width, 1.6); for (const l of life) if (isFinite(l.from) && l.from < TO) { const x = Math.max(0, X(l.from) - soft), f = p.createLinearGradient(x, 0, x + soft * 2, 0); f.addColorStop(0, css(word.dye(i, l.from - 1))); f.addColorStop(1, css(word.dye(i, l.from))); p.fillStyle = f; p.fillRect(x, row, c.width - x, 1.6); } });
      sheet = c; show();
    },
    /** How far the strip has developed. */
    reveal(year) { seen = year; show(); },
    size(dpr) { const r = canvas.getBoundingClientRect(), w = Math.round(r.width * dpr), h = Math.round(r.height * dpr); if (w && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; show(); return true; } return false; },
  };
}
