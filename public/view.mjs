// Where one looks on the map: dragging, pinching, the wheel, the keyboard, and flying to a place.
import { FRAME, project } from './projection.mjs';
const LAND = { left: -1810, right: 1660, top: -1290, bottom: 1300 }, NEAR = 2.2, clamp = (x, a, b) => Math.min(b, Math.max(a, x)); // the part of the map where Latin was spoken; the closest look, in points per kilometre

/** room() → the points hidden on each side of the canvas { left, right, top, bottom }; moved(): something changed; tapped(x, y), hovered(x, y) or hovered(null) */
export function view(el, { room, moved, tapped, hovered }) {
  const v = { x: 0, y: 0, scale: .25, w: 1, h: 1, home: .25 }; let away = false, flight = 0;
  const fit = () => { const r = room(), W = Math.max(80, v.w - r.left - r.right), H = Math.max(80, v.h - r.top - r.bottom), s = Math.min(W / (LAND.right - LAND.left), H / (LAND.bottom - LAND.top)); const spare = W - (LAND.right - LAND.left) * s; return { scale: s, x: (LAND.left + LAND.right) / 2 - ((r.left - r.right) / 2 + spare * ((r.lean ?? .5) - .5)) / s, y: (LAND.top + LAND.bottom) / 2 - ((r.top - r.bottom) / 2) / s }; };
  const hold = () => { v.scale = clamp(v.scale, v.home * .8, NEAR); const mx = Math.min(FRAME.width / 2, v.w / 2 / v.scale), my = Math.min(FRAME.height / 2, v.h / 2 / v.scale), r = room(), px = (r.right - r.left) / 2 / v.scale, py = (r.bottom - r.top) / 2 / v.scale; v.x = clamp(v.x, FRAME.left + mx - Math.max(0, -px), FRAME.left + FRAME.width - mx + Math.max(0, px)); v.y = clamp(v.y, FRAME.top + my, FRAME.top + FRAME.height - my + Math.max(0, py)); away = Math.abs(v.scale / v.home - 1) > .04; el.style.touchAction = v.scale > v.home * 1.06 ? 'none' : 'pan-y'; };
  const size = () => { const r = el.getBoundingClientRect(); v.w = r.width; v.h = r.height; const f = fit(); v.home = f.scale; if (!away) Object.assign(v, f); hold(); moved(); };
  const zoom = (k, px, py) => { const s = clamp(v.scale * k, v.home * .8, NEAR), dx = px - v.w / 2, dy = py - v.h / 2; v.x += dx / v.scale - dx / s; v.y += dy / v.scale - dy / s; v.scale = s; hold(); moved(); };
  const stop = () => { flight++; };
  const fly = (to, time = 900) => { const from = { ...v }, me = ++flight, t0 = performance.now(), far = Math.hypot(to.x - v.x, to.y - v.y), still = matchMedia('(prefers-reduced-motion: reduce)').matches; if (still) { Object.assign(v, to); hold(); return moved(); }
    const dip = clamp(far * Math.min(v.scale, to.scale) / v.w - .4, 0, 1) * .5; const step = now => { if (me !== flight) return; const t = Math.min(1, (now - t0) / time), e = t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2; const s = Math.exp(Math.log(from.scale) * (1 - e) + Math.log(to.scale) * e - dip * Math.sin(Math.PI * e)); v.scale = s; v.x = from.x + (to.x - from.x) * e; v.y = from.y + (to.y - from.y) * e; if (t === 1) hold(); moved(); if (t < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };

  const hands = new Map(); let still = true, last = null; const where = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, grip = () => { const [a, b] = [...hands.values()]; return b ? { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, d: Math.hypot(a[0] - b[0], a[1] - b[1]) } : { x: a[0], y: a[1], d: 0 }; };
  el.addEventListener('pointerdown', e => { if (e.button) return; stop(); hands.set(e.pointerId, where(e)); if (hands.size === 1) { still = true; last = where(e); } el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    if (!hands.has(e.pointerId)) { if (e.pointerType === 'mouse') hovered(...where(e)); return; }
    const a = grip(); hands.set(e.pointerId, where(e)); const b = grip(); if (Math.hypot(b.x - last[0], b.y - last[1]) > 7 || hands.size > 1) still = false; if (still) return;
    if (a.d && b.d) zoom(b.d / a.d, b.x, b.y); if (e.pointerType === 'mouse' || hands.size > 1 || v.scale > v.home * 1.06) { v.x -= (b.x - a.x) / v.scale; v.y -= (b.y - a.y) / v.scale; hold(); hovered(null); moved(); }
  });
  const up = e => { if (!hands.delete(e.pointerId)) return; if (still && e.type === 'pointerup' && !hands.size) tapped(...where(e), e.pointerType); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', () => { if (!hands.size) hovered(null); });
  el.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey && matchMedia('(max-width: 899px)').matches) return; e.preventDefault(); stop(); zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : e.deltaMode ? .05 : .0016)), ...where(e)); }, { passive: false });
  el.addEventListener('dblclick', e => { e.preventDefault(); zoom(1.8, ...where(e)); });
  el.addEventListener('keydown', e => { const step = 70 / v.scale, go = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key]; if (go) { v.x += go[0]; v.y += go[1]; hold(); moved(); } else if (e.key === '+' || e.key === '=') zoom(1.35, v.w / 2, v.h / 2); else if (e.key === '-') zoom(1 / 1.35, v.w / 2, v.h / 2); else if (e.key === '0') api.whole(); else return; stop(); e.preventDefault(); });
  new ResizeObserver(size).observe(el);
  const api = {
    v, size, zoom: k => { stop(); zoom(k, v.w / 2, v.h / 2); },
    at: (x, y) => [v.w / 2 + (x - v.x) * v.scale, v.h / 2 + (y - v.y) * v.scale],
    /** Brings a place to the middle of what can be seen, closer if one is far. */
    to(lat, lon, near = .62) { const [x, y] = project(lat, lon), r = room(), s = Math.max(v.scale, near); away = true; fly({ x: x - ((r.left - r.right) / 2) / s, y: y - ((r.top - r.bottom) / 2) / s, scale: s }); },
    whole() { away = false; fly(fit()); }, get away() { return away; },
  };
  return api;
}
