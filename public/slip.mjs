// The slip beside the map: everywhere at once, or one town, with the road its word took through time and the road that leads there.
import { why as reason } from './why.mjs'; import { FROM, TO } from './strip.mjs'; import { read, hush } from './voice.mjs'; import { slug } from './slug.mjs';
const make = (tag, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }, press = (cls, text, does) => { const b = make('button', cls, text); b.type = 'button'; b.addEventListener('click', does); return b; }, latin = (tag, text) => { const e = make(tag, '', text); e.lang = 'la'; return e; };
/** road(i): the towns from Rome to i; named(i): the town's own name by its own rules; point(i): shows a town on the map (null: none); open(i): goes there */
export function slip({ all, one, box, T, D, lang, towns, letters, ipa, texts, real, say, state, regions, road, named, point, open, shut, year }) {
  let town = null, big, sound, under, note, listen, walk, rows = [], stops = [], busy = null;
  const tongue = c => D.tongues[c][0], voice = i => `/say/${slug(towns[i].id)}/${state.word.key}${state.year < TO ? '/' + Math.round(state.year) : ''}`;
  const quiet = () => { hush(); busy = null; if (listen) listen.textContent = T.hear; if (walk) walk.textContent = T.walk; for (const s of stops) s.classList.remove('now'); point(null); };
  /** reads aloud from a button, which stops it when pressed again */
  const aloud = async (button, urls, each) => { const mine = busy === button; quiet(); if (mine) return; busy = button; button.textContent = T.stop; note.textContent = ''; const end = await read(urls, { each }); if (end === 'stopped') return; quiet(); if (end === 'away') note.textContent = T.away; };
  /** what is said there at the year of the strip */
  const now = y => {
    if (town == null) return; const t = texts(town), r = real(town), L = state.map.life(town); let k = t.life.length - 1; while (t.life[k].from > y) k--; rows.forEach((li, i) => { li.classList.toggle('now', i === k && y < TO); li.classList.toggle('later', i > k); }); if (y >= TO) rows.at(-1)?.classList.add('now');
    if (y >= TO && r) { big.className = 'big real'; big.textContent = r.words[0]; big.lang = r.code.slice(0, 3).replace('-', ''); const g = letters(L.at(-1).form); sound.textContent = ''; under.textContent = lang === 'fr' ? `En ${tongue(r.code)}. ` : `${tongue(r.code)}. `; if (r.words.length > 1) under.append(`${T.also} `, make('b', '', r.words.slice(1, 5).join(', ')), '. '); under.append(`${T.rules} `, make('i', '', '*' + g), '.'); }
    else { big.className = 'big'; big.lang = 'la'; sound.textContent = `[${ipa(L[k].form)}]`; const s = t.life[k].text; big.textContent = (y >= TO ? '*' : '') + s; const c = towns[town].now; under.textContent = y < TO ? T.then(y) : c ? T.kept(tongue(c)) : T.guess; if (y >= TO && c) under.append(' ', make('i', '', '*' + s), '.'); else under.append('.'); }
    for (const s of stops) { const w = say(s.town), e = s.querySelector('.w'); e.textContent = w.text; e.classList.toggle('real', w.real); }
  };
  return {
    open(i) {
      quiet(); town = i; const t = towns[i], life = texts(i).life, path = state.map.path(i); one.replaceChildren(press('plain back', T.close, shut), make('h2', 'town', t.name)); const roman = make('p', 'roman'); roman.append(latin('i', t.classical), ` ${T.roman}. ${T.itself} `, latin('i', '*' + named(i)), '.'); one.append(roman);
      big = make('p', 'big'); sound = make('span', 'sound'); under = make('p', 'under'); note = make('p', 'note'); note.setAttribute('role', 'status'); listen = press('hear', T.hear, () => aloud(listen, [voice(i)])); const line = make('p', 'aloud'); line.append(listen, sound); one.append(big, line, note, under);
      const place = regions[t.region]; if (place) { const s = make('section', 'fate'), p = make('p'); p.innerHTML = place[1]; s.append(make('h3', '', place[0]), p); if (t.last) s.append(make('p', 'note', t.guess ? T.dryGuess(t.last) : T.dry(t.last))); one.append(s); }
      one.append(make('h3', '', T.path)); const ol = make('ol', 'path'); rows = life.map((l, k) => { const li = make('li'), why = k ? path.filter(s => s.year === l.from).map(s => reason(s.change, t.pick[s.change], lang)).filter((x, j, L) => L.indexOf(x) === j).join('. ') : T.start, b = press('', '', () => year(k ? Math.min(TO - 1, l.from) : FROM)); b.append(make('span', 'y', String(k ? l.from : FROM)), latin('i', l.text), make('span', 'why', why)); li.append(b); return li; }); ol.append(...rows);
      if (t.last) { const li = make('li', 'dry'); li.append(make('span', 'y', String(t.last)), make('span', 'why', T.dries)); const k = life.findIndex(l => l.from > t.last); if (k > 0) ol.insertBefore(li, rows[k]); else ol.append(li); } one.append(ol);
      const way = road(i); stops = []; walk = null; if (way.length > 1) {
        const ul = make('ul', 'said way'); stops = way.map((j, k) => { const li = make('li'), b = press('', '', () => { if (j !== i) open(j); }); li.town = j; b.append(make('span', 'w'), make('span', '', towns[j].name)); li.append(b); b.addEventListener('pointerenter', () => { if (!busy) point(j); }); b.addEventListener('pointerleave', () => { if (!busy) point(null); }); return li; }); ul.append(...stops);
        walk = press('hear', T.walk, () => aloud(walk, way.map(j => voice(j) + '?once'), k => { stops.forEach((s, j) => s.classList.toggle('now', j === k)); point(way[k]); const r = stops[k].getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.bottom > b.bottom - 20) box.scrollTop += r.bottom - b.bottom + 90; })); one.append(make('h3', '', T.road), make('p', 'note', T.roadNote), walk, ul); }
      const copy = press('plain', T.share, async () => { const u = new URL(location.href); if (state.year < TO) u.searchParams.set('year', Math.round(state.year)); try { await navigator.clipboard.writeText(u.href); copy.textContent = T.copied; setTimeout(() => { copy.textContent = T.share; }, 1600); } catch { copy.textContent = u.href; } }); one.append(copy);
      all.hidden = true; one.hidden = false; box.scrollTop = 0; now(Math.round(state.year));
    },
    shut() { quiet(); town = null; rows = []; stops = []; one.hidden = true; all.hidden = false; box.scrollTop = 0; },
    year: now,
  };
}
