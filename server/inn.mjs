// The inn: somewhere in the old Empire, people talk, and one has to guess where. The same place for everybody on a given day.
import { speak } from '../public/speech.mjs'; import { TALK } from '../public/inn.mjs'; import { TEXTS, PATHS, LANGS } from './texts.mjs'; import { words, DROP } from './tale.mjs'; import { esc, cite } from './pages.mjs';
const LINES = 4;
/** « 2026-12-24 » or a number → where one wakes up, and what one hears; null when there is no such inn (a day that has not come). */
export function innOf(pages, id, now = new Date()) {
  if (/^\d{4}-\d\d-\d\d$/.test(id)) { const d = Date.parse(id + 'T00:00:00Z'); if (!(d >= Date.UTC(2026, 11, 1) && d <= now.getTime() + 14 * 3600e3)) return null; } else if (!/^[1-9]\d{0,5}$/.test(id)) return null;
  let h = 2166136261; for (const c of 'inn ' + id) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const next = () => { h = h + 0x6D2B79F5 >>> 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; next();
  const dead = next() < .5, some = pages.towns.map((t, i) => [t, i]).filter(([t]) => dead === (t.last != null)), town = some[Math.floor(next() * some.length)][1], left = TALK.map((_, i) => i), talk = []; while (talk.length < LINES) talk.push(left.splice(Math.floor(next() * left.length), 1)[0]); return { id, town, talk };
}
export const today = (now = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(now);
export const heardAt = (pages, inn, n) => TALK[inn.talk[n]] && speak(TALK[inn.talk[n]], pages.towns[inn.town], pages.atlas.varieties);

export function inn(pages, lang, stay) {
  const T = TEXTS[lang].inn, o = lang === 'en' ? 'fr' : 'en', daily = stay.id.includes('-'), day = daily ? new Date(stay.id + 'T12:00:00Z').toLocaleDateString(lang === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' }).replace(/^1 (?=\D)/, lang === 'fr' ? '1er ' : '1 ') : '';
  const lines = stay.talk.map((_, n) => { const s = heardAt(pages, stay, n); return `<li data-n="${n}"${n ? ' hidden' : ''}><button type="button" class="one" aria-label="${esc(T.line(n + 1))}">${DROP}</button><div><p class="line">${words(s, lang)}</p><p class="free">${esc(s[lang])}</p></div></li>`; }).join(''), p = lang_ => `/${lang_}/${PATHS[lang_].inn}${daily ? '' : '/' + stay.id}`;
  const main = `<main class="map inn" id="map" data-inn="${stay.id}"><section class="head" id="word"><h1>${T.title}</h1><p class="means">${T.wake}</p><p class="note">${daily ? T.same(day) : T.other}</p></section>
<aside class="slip" id="slip"><ol class="lines talk">${lines}</ol><button type="button" class="plain" id="further">${T.more}</button><p class="note" id="said" role="status"></p></aside>
<div class="sheet"><canvas id="ink" tabindex="0" role="application" aria-label="${esc(T.map)}"></canvas><canvas id="names" aria-hidden="true"></canvas><div class="lens"><button type="button" id="nearer" aria-label="${TEXTS[lang].ui.nearer}">+</button><button type="button" id="farther" aria-label="${TEXTS[lang].ui.farther}">−</button><button type="button" id="whole" hidden>${TEXTS[lang].ui.whole}</button></div></div>
<section class="bar"><p id="where">${T.touch}</p><button type="button" class="hear" id="here" disabled>${T.here}</button></section><section id="answer" hidden aria-live="polite"></section></main>`;
  const regions = Object.fromEntries(Object.entries(TEXTS[lang].regions).map(([k, [h, x]]) => [k, [h, cite(x)]]));
  return pages.frame(lang, { title: T.page, about: T.about, path: p(lang), others: p(o), main, cls: 'atlas inn', robots: daily ? '' : 'noindex', script: 'innkeeper.mjs', texts: { a: `/a/${pages.version}/`, id: stay.id, day, talk: stay.talk, word: `/${lang}/${PATHS[lang].word}/nox`, tale: `/${lang}/${PATHS[lang].tale}/`, inn: `/${lang}/${PATHS[lang].inn}`, regions, ...Object.fromEntries(['pinned', 'more', 'last', 'again', 'share', 'copied', 'mapOf', 'taleOf', 'ink', 'away', 'broken', 'heard', 'off', 'near', 'clue', 'only', 'shared', 'sharedOther'].map(k => [k, T[k]])) } });
}
