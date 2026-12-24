// The page: a word, the map where its ink runs, the strip of years, and the slip that says what happened in a town.
import { ink } from './ink.mjs'; import { atlas } from './atlas.mjs'; import { start } from './latin.mjs'; import { letters, ipa } from './sounds.mjs'; import { colour } from './pigments.mjs'; import { view as looking } from './view.mjs'; import { names as naming } from './names.mjs'; import { strip as paper, FROM, TO } from './strip.mjs'; import { look } from './look.mjs'; import { slip } from './slip.mjs'; import { TEXTS } from './ui.mjs'; import { slug } from './slug.mjs'; import { grow } from './grow.mjs';
const $ = s => document.querySelector(s), D = JSON.parse($('#data').textContent), lang = document.documentElement.lang, T = TEXTS[lang], calm = matchMedia('(prefers-reduced-motion: reduce)'), get = async f => (await fetch(D.a + f)).json(), did = what => dispatchEvent(new CustomEvent('vulgo:did', { detail: what }));
document.body.classList.add('live');
const A = atlas(await get('atlas.json')), towns = A.towns; for (const t of towns) { t.id = t.en; t.name = t[lang]; }
const bySlug = new Map(towns.map((t, i) => [slug(t.id), i])), LAST = Math.max(...towns.map(t => t.day)) + 6;

// ——— what is shown
const S = { word: null, map: null, n: 0, year: TO, day: 99, wet: 0, town: null, hover: null, playing: false, seen: TO }; let dyes = null, shown = null, dirty = true, inkDirty = true;
const real = i => { const F = S.word.F; for (let c = towns[i].now; c; c = D.tongues[c]?.[1]) if (F[c]?.length) return { code: c, words: F[c] }; return null; };
const texts = i => { let t = S.said[i]; if (!t) { const L = S.map.life(i), r = real(i), last = letters(L.at(-1).form); t = S.said[i] = { life: L.map(l => ({ from: l.from, text: letters(l.form), real: false })), end: r ? { text: r.words[0], real: true } : { text: '*' + last, real: false } }; t.all = [...t.life, t.end]; } return t; };
const say = i => { const t = texts(i); if (S.year >= TO) return t.end; let k = t.life.length - 1; while (t.life[k].from > S.year) k--; return t.life[k]; };
const dried = i => { const l = towns[i].last; return l && S.year > l ? Math.min(1, (S.year - l) / 60) : 0; };
const dyesNow = () => towns.map((_, i) => [...S.map.dye(i, S.year), 1 - .62 * dried(i)]);

// ——— the canvases
const sheet = $('#ink'), over = $('#names'), phone = matchMedia('(max-width: 899px)'); let quality = 1, I = null; try { I = await ink(sheet, D.a); } catch (e) { console.error(e); } if (!I) { const p = document.createElement('p'); p.className = 'noink'; p.textContent = T.noink; $('.sheet').append(p); }
const room = () => { if (phone.matches) return { left: 8, right: 8, top: 6, bottom: 6 }; const m = sheet.getBoundingClientRect(), s = $('#slip').getBoundingClientRect(), y = $('.years').getBoundingClientRect(); return { left: 40, right: Math.max(0, m.right - s.left) + 8, top: 70, bottom: Math.max(0, m.bottom - y.top) - 14, lean: .8 }; };
const N = naming(over, towns), dpr = () => Math.min(2, devicePixelRatio || 1);
const V = looking(sheet, { room, moved: () => { const d = dpr(), w = Math.round(V?.v.w * d * quality), h = Math.round(V?.v.h * d * quality); if (V && w && (sheet.width !== w || sheet.height !== h)) { sheet.width = w; sheet.height = h; } if (V && (over.width !== Math.round(V.v.w * d) || over.height !== Math.round(V.v.h * d))) { over.width = Math.round(V.v.w * d); over.height = Math.round(V.v.h * d); } dirty = inkDirty = true; if (V) { $('#whole').hidden = !V.away; document.body.classList.toggle('close', V.away); } },
  tapped: (x, y, kind) => { const i = N.near(V, x, y, kind === 'touch' ? 44 : 34); if (i != null) open(i, true); else if (S.town != null) shut(); }, hovered: (x, y) => { const i = x === null ? null : N.near(V, x, y); if (i !== S.hover) { S.hover = i; dirty = true; sheet.style.cursor = i == null ? 'grab' : 'pointer'; } } });

// ——— the strip and the years
const P = paper($('#strip')), when = $('#when'), out = $('#year'), ways = $('#ways');
const count = () => { const seen = new Set(); towns.forEach((t, i) => { if (S.day > t.day) { const s = say(i); seen.add(s.text.replace('*', '')); } }); return Math.max(1, seen.size); };
function setYear(y, fromHand = false) { y = Math.min(TO, Math.max(FROM, y)); const was = Math.round(S.year); S.year = y; if (fromHand || y > S.seen) { S.seen = Math.max(S.seen, y); P.reveal(S.playing ? y : TO); } const n = Math.round(y); if (n !== was || fromHand) { if (+when.value !== n) when.value = n; out.textContent = n >= TO ? T.today : n; out.style.left = ways.style.left = '0'; const f = (n - FROM) / (TO - FROM); $('.strip').style.setProperty('--at', f); ways.textContent = T.ways(count()); when.setAttribute('aria-valuetext', `${n >= TO ? T.today : n}, ${ways.textContent}`); L.year(n); } dirty = true; }
const play = $('#play'), pace = 148; // years in a second
const running = on => { S.playing = on; play.classList.toggle('on', on); play.setAttribute('aria-label', on ? T.pause : T.play); };
function begin(withInk) { if (withInk) { S.day = 0; S.wet = 1; N.clear(); } S.seen = FROM; running(true); P.reveal(FROM); setYear(FROM, true); shown = null; }
play.addEventListener('click', () => { if (S.playing) { running(false); P.reveal(TO); } else if (S.year >= TO - 1) { did('play'); begin(false); } else { S.seen = S.year; running(true); } });
when.addEventListener('input', () => { running(false); S.day = 99; S.wet = 0; P.reveal(TO); setYear(+when.value, true); });

// ——— the slip
const L = slip({ all: $('#all'), one: $('#one'), box: $('#slip'), T, D, lang, towns, letters, ipa, say, texts, real, state: S, regions: D.regions, road: A.road, named: i => { const s = letters(grow(start(towns[i].form), towns[i].pick)); return s[0].toUpperCase() + s.slice(1); }, open: i => { open(i, true); }, point: i => { S.hover = i; dirty = true; if (i != null && V.away) { const [x, y] = V.at(...projectOf(i)), r = room(); if (x < r.left + 40 || x > V.v.w - r.right - 40 || y < r.top + 30 || y > V.v.h - r.bottom - 30) V.to(towns[i].lat, towns[i].lon, V.v.scale); } }, shut: () => shut(), year: y => { running(false); P.reveal(TO); setYear(y, true); } });
const place = i => { const u = new URL(location.href); if (i == null) u.searchParams.delete('town'); else u.searchParams.set('town', slug(towns[i].id)); history.replaceState(history.state, '', u); };
function open(i, fly = false) { S.town = i; S.hover = null; L.open(i); place(i); dirty = true; if (fly) { const [x, y] = V.at(...projectOf(i)), r = room(); if (x < r.left + 60 || x > V.v.w - r.right - 60 || y < r.top + 30 || y > V.v.h - r.bottom - 40) V.to(towns[i].lat, towns[i].lon, V.v.scale); } }
function shut() { S.town = null; L.shut(); place(null); dirty = true; }
import { project } from './projection.mjs'; const projectOf = i => project(towns[i].lat, towns[i].lon);
const go = i => { V.to(towns[i].lat, towns[i].lon, Math.max(V.v.home * 2, .5)); open(i); if (phone.matches) $('#map').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-town],[data-tongue],[data-word],#more'); if (!b) return; if (b.id === 'more') { const all = b.previousElementSibling.classList.toggle('whole'); b.textContent = all ? T.less : T.more; b.setAttribute('aria-expanded', all); return; }
  if (b.dataset.town) go(+b.dataset.town); else if (b.dataset.tongue) { const c = b.dataset.tongue, i = nearestSpeaker(c); if (i != null) go(i); } else if (b.dataset.word && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) { e.preventDefault(); change(b.dataset.word); }
});
/** the best known town where a language is spoken */
const nearestSpeaker = c => { let best = null; towns.forEach((t, i) => { let k = t.now; if (k !== c && D.tongues[k]?.[1] === c && !S.word.F[k]) k = c; if (k === c && (best == null || t.rank < towns[best].rank)) best = i; }); return best; };
addEventListener('keydown', e => { if (e.key === 'Escape' && S.town != null) shut(); });
$('#nearer').addEventListener('click', () => V.zoom(1.5)); $('#farther').addEventListener('click', () => V.zoom(1 / 1.5)); $('#whole').addEventListener('click', () => V.whole());

// ——— a word
function take(word) { S.word = word; S.map = A.word(start(word.form, word.verb)); S.said = []; S.n++; if (word.made) document.body.dataset.made = '1'; else delete document.body.dataset.made; P.size(dpr()); P.paint(S.map, towns); N.clear(); dirty = true; }
async function change(key, push = true) {
  try {
    const r = await fetch(`/api/word/${encodeURIComponent(key)}?l=${lang}`); if (!r.ok) throw new Error(r.status); const p = await r.json(); $('#word h1').textContent = p.word.form; fit(); $('.means').innerHTML = p.means; $('.try').innerHTML = p.try; $('#all').innerHTML = p.all; $('.tongue').href = p.other; document.title = p.title; const keep = S.town;
    if (push) history.pushState({ key }, '', p.url + (keep != null ? '?town=' + slug(towns[keep].id) : '')); take(p.word); S.day = 99; S.wet = 0; if (!S.playing) P.reveal(TO); setYear(S.year, true); if (keep != null) L.open(keep); dispatchEvent(new Event('vulgo:word'));
  } catch (e) { console.error(e); location.href = `/${lang}/${D.paths.word}/${key}`; }
}
history.replaceState({ key: D.word.key }, ''); addEventListener('popstate', e => { if (e.state?.key) change(e.state.key, false); });
look({ form: $('#look'), input: $('#q'), list: $('#found'), T, first: D.try, chosen: k => { did('look up'); change(k); } });
/** the word as large as its column allows */
function fit() { const h = $('#word h1'); h.style.fontSize = ''; const room = h.parentElement.clientWidth, w = h.scrollWidth; if (w > room) h.style.fontSize = Math.floor(parseFloat(getComputedStyle(h).fontSize) * room / w) + 'px'; }

// ——— time passes
let before = 0, slow = 0, frames = 0; const mix = (a, b, k) => a.map((p, i) => p.map((x, j) => x + (b[i][j] - x) * k));
function tick(now) {
  requestAnimationFrame(tick); const dt = Math.min(60, now - before); before = now; if (document.hidden) return;
  if (S.playing) { if (S.day < LAST) { S.day += dt / 1000 * (5 + S.day * .42); inkDirty = dirty = true; if (S.day >= LAST) { S.day = 99; } } else { if (S.wet > 0) S.wet = Math.max(0, S.wet - dt / 900); const y = S.year + dt / 1000 * pace; if (y >= TO) { running(false); S.seen = TO; P.reveal(TO); setYear(TO, true); } else setYear(y); } }
  if (dirty || S.wet > 0 && S.wet < 1) {
    dyes = dyesNow(); let still = true; if (!shown) shown = dyes; else { const k = calm.matches ? 1 : 1 - Math.exp(-dt / 170); let far = 0; for (let i = 0; i < dyes.length; i++) for (let j = 0; j < 4; j++) far = Math.max(far, Math.abs(dyes[i][j] - shown[i][j])); if (far > .004) { shown = mix(shown, dyes, k); still = false; } else shown = dyes; }
    if (I) { if (!still || inkDirty || S.n !== tick.n || S.year !== tick.y) { I.dye(shown); tick.n = S.n; tick.y = S.year; } const t0 = performance.now(); I.draw(V.v, S.day, S.wet, dpr() * quality); watch(now, dt, performance.now() - t0); }
    N.draw({ view: V, dpr: dpr(), say, texts: i => texts(i).all, day: S.day, dye: i => shown[i].slice(0, 3), wordKey: S.n, chosenTown: S.town, hover: S.hover, dry: i => dried(i) >= 1 }); dirty = !still; inkDirty = false; document.body.dataset.ready = '1';
  }
}
/** a slow machine gets a coarser sheet: the words stay sharp */
function watch(now, dt) { if (!S.playing && !dirty) { frames = slow = 0; return; } frames++; if (dt > 42) slow++; if (frames >= 24) { if (slow > 14 && quality > .5) { quality = quality > .75 ? .7 : .5; V.size(); } frames = slow = 0; } }

take(D.word); await document.fonts.load('600 20px Junicode').catch(() => {}); await document.fonts.load('italic 500 20px Junicode').catch(() => {}); N.clear(); fit(); V.size();
new ResizeObserver(() => { if (P.size(dpr())) P.paint(S.map, towns); fit(); }).observe($('#strip'));
const Q = new URLSearchParams(location.search), asked = bySlug.get(Q.get('town')), y0 = +Q.get('year'); let told = null; try { told = sessionStorage.getItem('told'); sessionStorage.setItem('told', '1'); } catch {}
if (asked != null) { setYear(y0 >= FROM && y0 < TO ? y0 : TO, true); open(asked, true); } else if (y0 >= FROM && y0 < TO) setYear(y0, true); else if (calm.matches || told) setYear(TO, true); else begin(true);
requestAnimationFrame(t => { before = t; tick(t); });
