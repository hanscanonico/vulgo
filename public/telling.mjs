// The tale read aloud: the whole of it, or from the line one asks for.
import { read, hush } from './voice.mjs';
const T = JSON.parse(document.querySelector('#texts').textContent), all = document.querySelector('#all'), said = document.querySelector('#said'), lines = [...document.querySelectorAll('.lines li')], town = document.querySelector('main').dataset.town; let from = null;
const rest = () => { hush(); from = null; all.textContent = T.listen; document.body.classList.remove('telling'); for (const l of lines) l.classList.remove('now', 'on'); };
async function tell(n, whole) {
  rest(); from = n; said.textContent = ''; const some = whole ? lines.slice(n) : [lines[n]]; if (whole) { all.textContent = T.stop; document.body.classList.add('telling'); } some[0].classList.add('on');
  const end = await read(some.map(l => `/tell/${town}/${l.dataset.n}`), { gap: .45, each: k => { for (const l of lines) l.classList.toggle('now', l === some[k]); some[0].classList.toggle('on', !whole || k === 0); if (whole) { some[k].classList.add('on'); const r = some[k].getBoundingClientRect(); if (r.top < 80 || r.bottom > innerHeight - 40) some[k].scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); for (const l of lines) if (l !== some[k]) l.classList.remove('on'); } } });
  if (end === 'stopped') return; rest(); if (end === 'away') said.textContent = T.away;
}
all.addEventListener('click', () => { const on = document.body.classList.contains('telling'); if (on) return rest(); dispatchEvent(new CustomEvent('vulgo:did', { detail: 'tale' })); tell(0, true); });
lines.forEach((l, n) => l.querySelector('.one').addEventListener('click', () => { const on = l.classList.contains('on'); if (on) return rest(); tell(n, document.body.classList.contains('telling')); }));
