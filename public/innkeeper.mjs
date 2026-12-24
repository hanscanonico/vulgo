// The inn: hear a line, put a finger on the map, then see where those words would have been at home.
import { ink } from './ink.mjs'; import { atlas } from './atlas.mjs'; import { view as looking } from './view.mjs'; import { project, unproject } from './projection.mjs'; import { speak } from './speech.mjs'; import { TALK } from './inn.mjs'; import { apart, flat, letters } from './sounds.mjs'; import { pigments } from './pigments.mjs'; import { km } from './places.mjs'; import { slug } from './slug.mjs'; import { read, hush } from './voice.mjs';
const $ = s => document.querySelector(s), T = JSON.parse($('#texts').textContent), lang = document.documentElement.lang, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = matchMedia('(max-width: 899px)'), fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
document.body.classList.add('live'); const A = atlas(await (await fetch(T.a + 'atlas.json')).json()), towns = A.towns, lines = [...document.querySelectorAll('.talk li')], sheet = $('#ink'), over = $('#names'), g = over.getContext('2d'), said = $('#said');
let heard = 1, pin = null, truth = null, dirty = true, inkDirty = true, start = 0, dyes = towns.map(() => [0, 0, 0, 1]), goal = null, I = null; try { I = await ink(sheet, T.a); } catch (e) { console.error(e); }

// ——— the lines
const quiet = () => { hush(); for (const l of lines) l.classList.remove('on', 'now'); };
async function hear(n) { const l = lines[n], on = l.classList.contains('on'); quiet(); if (on) return; l.classList.add('on', 'now'); said.textContent = ''; const end = await read([`/inn/${T.id}/${n}`]); if (end === 'stopped') return; quiet(); if (end === 'away') said.textContent = T.away; }
lines.forEach((l, n) => l.querySelector('.one').addEventListener('click', () => hear(n)));
const further = $('#further'), show = n => { heard = Math.max(heard, n); lines.forEach((l, i) => { l.hidden = i >= heard; }); further.hidden = heard >= lines.length; }; further.addEventListener('click', () => { show(heard + 1); hear(heard - 1); lines[heard - 1].querySelector('.one').focus({ preventScroll: true }); });

// ——— the map
const dpr = () => Math.min(2, devicePixelRatio || 1), room = () => { if (phone.matches) return { left: 8, right: 8, top: 6, bottom: 6 }; const m = sheet.getBoundingClientRect(), s = $('#slip').getBoundingClientRect(), y = $('.bar').getBoundingClientRect(); return { left: 40, right: Math.max(0, m.right - s.left) + 8, top: 70, bottom: Math.max(0, m.bottom - y.top), lean: .8 }; };
const put = (x, y) => { if (truth) return; const v = V.v; pin = unproject(v.x + (x - v.w / 2) / v.scale, v.y + (y - v.h / 2) / v.scale); $('#here').disabled = false; $('#where').textContent = T.pinned; dirty = true; };
const V = looking(sheet, { room, moved: () => { if (!V) return; const d = dpr(), w = Math.round(V.v.w * d), h = Math.round(V.v.h * d); if (w && (sheet.width !== w || sheet.height !== h)) { sheet.width = over.width = w; sheet.height = over.height = h; } dirty = inkDirty = true; $('#whole').hidden = !V.away; document.body.classList.toggle('close', V.away); }, tapped: put, hovered: () => {} });
$('#nearer').addEventListener('click', () => V.zoom(1.5)); $('#farther').addEventListener('click', () => V.zoom(1 / 1.5)); $('#whole').addEventListener('click', () => V.whole());
sheet.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const r = room(); put((r.left + V.v.w - r.right) / 2, (r.top + V.v.h - r.bottom) / 2); e.preventDefault(); } });
const KNOWN = ['Rome', 'Paris', 'London', 'Barcelona', 'Lisbon', 'Seville', 'Naples', 'Milan', 'Vienna', 'Carthage', 'Palermo', 'Cagliari', 'Algiers', 'Tangier', 'Bordeaux', 'Constanța', 'Cologne', 'Marseille', 'Split', 'Skopje'].map(n => towns.find(t => t.en === n)).filter(Boolean);
function draw(now) {
  const v = V.v, d = dpr(), at = p => V.at(...project(p.lat, p.lon)); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, v.w, v.h); g.textAlign = 'center'; g.lineJoin = 'round'; g.font = `${v.w < 600 ? 14 : 16}px Junicode, Georgia, serif`; const spots = [pin, truth !== null ? towns[truth] : null].filter(Boolean).map(at);
  for (const t of KNOWN) { const [x, y] = at(t); if (spots.some((s, i) => Math.abs(s[0] - x) < (i ? 105 : 60) && y - s[1] > -38 && y - s[1] < (i ? 58 : 26))) continue; g.fillStyle = '#59606a'; g.beginPath(); g.arc(x, y, 1.8, 0, 7); g.fill(); g.lineWidth = 3.5; g.strokeStyle = 'rgba(239,242,242,.85)'; g.strokeText(t[lang], x, y - 7); g.fillText(t[lang], x, y - 7); }
  if (truth !== null && pin) { const [a, b] = spots, k = calm ? 1 : Math.min(1, (now - start) / 900); g.strokeStyle = '#371540'; g.lineWidth = 1.6; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(...a); g.lineTo(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k); g.stroke(); g.setLineDash([]); if (k < 1) dirty = true; }
  if (truth !== null) { const t = towns[truth], [x, y] = at(t); g.fillStyle = '#c42242'; g.strokeStyle = '#fbfcfc'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 7, 0, 7); g.stroke(); g.fill(); g.font = `600 ${v.w < 600 ? 20 : 24}px Junicode, Georgia, serif`; g.lineWidth = 6; g.strokeText(t[lang], x, y + 28); g.fillStyle = '#371540'; g.fillText(t[lang], x, y + 28); }
  if (pin) { const [x, y] = at(pin); g.save(); g.translate(x, y); g.scale(.62, -.62); g.translate(-24, -1); const p = new Path2D('M24 1C29 14 46 24 46 38a22 19 0 0 1-44 0C2 24 19 14 24 1z'); g.strokeStyle = '#fbfcfc'; g.lineWidth = 5; g.stroke(p); g.fillStyle = '#371540'; g.fill(p); g.restore(); }
}
function tick(now) {
  requestAnimationFrame(tick); if (document.hidden) return; let still = true; if (goal) { const k = calm ? 1 : Math.min(1, (now - start) / 1500); dyes = goal.map(p => [p[0] * k, p[1] * k, p[2] * k, 1]); if (k >= 1) goal = null; else still = false; inkDirty = dirty = true; }
  if (!dirty) return; dirty = !still; if (I && inkDirty) { I.dye(dyes); I.draw(V.v, truth === null ? 0 : 99, 0, dpr()); inkDirty = !still; } draw(now); document.body.dataset.ready = '1';
}

// ——— the answer
/** how near each town's words are to what was heard: 1 the same, 0 nothing alike */
function kinship(i) {
  const said = town => T.talk.flatMap(n => speak(TALK[n], town, A.varieties).words.filter(w => w.from).map(w => flat(w.form))), mine = said(towns[i]), known = new Map();
  return towns.map(t => { const key = t.pick.join(); let k = known.get(key); if (k === undefined) { const s = said(t); let d = 0, n = 0; mine.forEach((m, j) => { if (s[j]) { d += apart(m, s[j]); n++; } }); known.set(key, k = Math.exp(-((d / n / .13) ** 2))); } return k; });
}
/** the word that fewest towns would say this way */
function clue(i) {
  const every = T.talk.flatMap((n, k) => speak(TALK[n], towns[i], A.varieties).words.filter(w => !w.mark).map((w, j) => ({ ...w, k, j, n }))).filter(w => w.from && !w.small), alike = new Map(); for (const t of towns) { const key = t.pick.join(); alike.set(key, { t, n: (alike.get(key)?.n ?? 0) + 1 }); }
  for (const w of every) w.towns = 0; for (const { t, n } of alike.values()) { const said = T.talk.map(m => speak(TALK[m], t, A.varieties).words.filter(w => !w.mark)); for (const w of every) if (flat(said[w.k][w.j]?.form ?? '') === flat(w.form)) w.towns += n; }
  return every.sort((a, b) => a.towns - b.towns)[0];
}
async function answer(saved) {
  quiet(); $('#here').disabled = true; let r; try { r = await fetch(`/api/inn/${T.id}`); if (!r.ok) throw new Error(r.status); r = await r.json(); } catch (e) { console.error(e); $('#here').disabled = false; $('#where').textContent = T.broken; return; }
  truth = r.town; const t = towns[truth], off = Math.round(km(pin, t)), box = $('#answer'), url = location.origin + T.inn + (T.day ? '' : '/' + T.id), lost = T.regions[t.region], count = heard; lines.forEach(l => { l.hidden = false; }); further.hidden = true; $('.bar').hidden = true;
  box.innerHTML = `<h2>${t[lang]}</h2><p class="off"></p>${lost ? `<h3>${lost[0]}</h3><p>${lost[1]}</p>` : ''}<p class="best"></p><p class="note">${T.ink}</p><p class="ways"><a class="hear">${T.again}</a><button type="button" class="plain">${T.share}</button><a class="plain">${fill(T.mapOf, { town: t[lang] })}</a><a class="plain">${fill(T.taleOf, { town: t[lang] })}</a></p>`; box.querySelector('.off').textContent = fill(off < 60 ? T.near : T.off, { km: off.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB') }) + ' ' + T.heard[count - 1];
  const best = clue(truth); box.querySelector('.best').innerHTML = fill(best.towns > 1 ? T.clue : T.only, { word: `<i lang="la">${letters(best.form)}</i>`, mean: best[lang], n: best.towns, all: towns.length }); lines[best.k].querySelectorAll('.w')[best.j].classList.add('clue');
  const [again, share, there, told] = box.querySelectorAll('.ways > *'); again.href = `${T.inn}/${1 + Math.floor(Math.random() * 99999)}`; there.href = `${T.word}?town=${slug(t.en)}`; told.href = T.tale + slug(t.en); share.addEventListener('click', async () => { const text = fill(T.day ? T.shared : T.sharedOther, { day: T.day, km: off.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB'), lines: T.heard[count - 1] }) + ' ' + url; try { await navigator.clipboard.writeText(text); share.textContent = T.copied; } catch { share.textContent = text; } });
  if (phone.matches) $('.sheet').after(box); else $('#slip').prepend(box); box.hidden = false; $('#slip').scrollTop = 0; if (!saved) { try { localStorage.setItem('inn', JSON.stringify({ id: T.id, pin, heard: count })); } catch {} dispatchEvent(new CustomEvent('vulgo:did', { detail: 'inn' })); }
  const near = kinship(truth), whole = pigments(0, 0); start = performance.now(); goal = near.map(k => whole.map(p => p * (.1 + 1.05 * k))); dirty = inkDirty = true; if (V.away) V.whole(); if (phone.matches && !saved) $('.sheet').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
}
$('#here').addEventListener('click', () => answer(false));
await document.fonts.load('600 20px Junicode').catch(() => {}); V.size(); requestAnimationFrame(tick);
try { const s = JSON.parse(localStorage.getItem('inn')); if (s?.id === T.id && isFinite(s.pin?.lat)) { pin = s.pin; show(s.heard); answer(true); } } catch {}
