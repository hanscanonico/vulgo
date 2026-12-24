// Vulgo's server: the pages, the search, and nothing kept about anyone.
//   node server/serve.mjs [port]      LIVE=1 reads the files again at every request, for work on the site
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url';
import { lexicon } from './look.mjs'; import { made } from './made.mjs'; import { Pages } from './pages.mjs'; import { LANGS, PATHS } from './texts.mjs';
import { Voice, spoken, real, phrase, blend } from './voice.mjs'; import { real as realWord } from './tongues.mjs'; import { slug } from '../public/slug.mjs'; import { start } from '../public/latin.mjs'; import { speak } from '../public/speech.mjs'; import { TALE } from '../public/tale.mjs'; import { tale, FIRST } from './tale.mjs'; import { inn, innOf, today, heardAt } from './inn.mjs'; import { how, known } from './how.mjs'; import { turnstile } from './turnstile.mjs';

const TYPES = { html: 'text/html; charset=utf-8', mjs: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json; charset=utf-8', txt: 'text/plain; charset=utf-8', xml: 'application/xml; charset=utf-8', svg: 'image/svg+xml', webp: 'image/webp', mp3: 'audio/mpeg', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2' };
const SAFE = {
  'content-security-policy': "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' blob:; connect-src 'self' https://eu.i.posthog.com; manifest-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  'referrer-policy': 'no-referrer', 'x-content-type-options': 'nosniff', 'strict-transport-security': 'max-age=31536000', 'permissions-policy': 'geolocation=(), camera=(), microphone=()', 'cross-origin-opener-policy': 'same-origin',
};
const FOREVER = 'public, max-age=31536000, immutable', FRESH = 'no-cache', ROOT = fileURLToPath(new URL('../', import.meta.url));

function pack(name, raw, squeeze = true) {
  const type = TYPES[name.split('.').pop()] ?? 'application/octet-stream', f = { raw: Buffer.isBuffer(raw) ? raw : Buffer.from(raw), type }; f.tag = createHash('sha256').update(f.raw).digest('base64url').slice(0, 16);
  if (squeeze && /^(text|application\/(json|xml)|image\/svg)/.test(type) && f.raw.length > 900) { f.br = zlib.brotliCompressSync(f.raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: squeeze === true ? 9 : 4 } }); f.gz = zlib.gzipSync(f.raw); } return f;
}
function read(folder) {
  const files = new Map(), walk = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (!f.name.startsWith('.')) files.set(path.relative(folder, p).split(path.sep).join('/'), pack(f.name, fs.readFileSync(p))); } }; walk(folder);
  return { files, version: createHash('sha256').update([...files].sort(([a], [b]) => a < b ? -1 : 1).map(([n, f]) => n + f.tag).join('\n')).digest('hex').slice(0, 12) };
}

export function site({ base = 'https://vulgo.vantage-ledger.com', live = false, voice = null, shelf = path.join(ROOT, 'state/voice'), readings = 150 } = {}) {
  // a visitor may have so many new things read aloud in ten minutes; what has been read once is free
  const reader = new Voice({ url: voice, folder: shelf }), turn = turnstile(readings, 10), who = q => String(q.headers['cf-connecting-ip'] ?? q.socket.remoteAddress ?? '');
  const words = lexicon(); let files, version, pages, cache; const load = () => { ({ files, version } = read(path.join(ROOT, 'public'))); pages = new Pages({ base, version, lexicon: words }); cache = new Map(); }; load();
  const send = (q, r, status, f, keep, more = {}) => {
    const accepted = String(q.headers['accept-encoding'] ?? ''), way = f.br && /\bbr\b/.test(accepted) ? 'br' : f.gz && /\bgzip\b/.test(accepted) ? 'gzip' : null, body = way === 'br' ? f.br : way ? f.gz : f.raw, tag = `"${f.tag}${way ? '-' + way : ''}"`, H = { ...SAFE, 'content-type': f.type, 'cache-control': keep, etag: tag, ...(f.br ? { vary: 'accept-encoding' } : {}), ...more };
    if (status === 200 && String(q.headers['if-none-match'] ?? '').replace(/W\//g, '').split(/,\s*/).includes(tag)) { r.writeHead(304, H); return r.end(); }
    r.writeHead(status, { ...H, 'content-length': body.length, ...(way ? { 'content-encoding': way } : {}) }); r.end(q.method === 'HEAD' ? undefined : body);
  };
  const json = (q, r, v, keep = 'public, max-age=3600') => send(q, r, 200, pack('x.json', JSON.stringify(v), 'quick'), keep), go = (r, to, code = 302, keep = 'no-store') => { r.writeHead(code, { ...SAFE, location: to, 'cache-control': keep }); r.end(); };
  const page = (q, r, key, make, status = 200) => { let f = cache.get(key); if (!f) { f = pack(key.endsWith('.xml') ? 'x.xml' : 'x.html', make(), 'quick'); if (status === 200) { if (cache.size > 800) cache.delete(cache.keys().next().value); cache.set(key, f); } } send(q, r, status, f, FRESH); };
  const tongue = q => { const l = String(q.headers['accept-language'] ?? '').toLowerCase().split(',').map(x => x.split(';q=')).map(([a, b]) => [a.trim().slice(0, 2), +(b ?? 1)]).filter(x => LANGS.includes(x[0])).sort((a, b) => b[1] - a[1])[0]; return l?.[0] ?? 'en'; };
  const entry = key => words.get(key) ?? made(key), town = s => pages.towns.find(t => slug(t.en) === s), sound = async (q, r, say, t) => { const b = await reader.read(say, blend(t), { may: () => turn(who(q)) }); if (!b) { r.writeHead(503, { ...SAFE, 'retry-after': '20', 'cache-control': 'no-store' }); return r.end(); } send(q, r, 200, { raw: b, type: TYPES.mp3, tag: createHash('sha256').update(b).digest('base64url').slice(0, 16) }, 'public, max-age=604800'); };

  return http.createServer(async (q, r) => {
    try {
      if (live) load(); if (q.method !== 'GET' && q.method !== 'HEAD') { r.writeHead(405, { ...SAFE, allow: 'GET, HEAD' }); return r.end(); }
      let u, p; try { u = new URL(q.url, 'http://x'); p = decodeURIComponent(u.pathname); } catch { return send(q, r, 400, pack('x.txt', 'Unreadable address.'), 'no-store'); }
      const a = /^\/a\/([0-9a-f]{12})\/(.+)$/.exec(p); if (a) { const f = files.get(a[2]); return f ? send(q, r, 200, f, a[1] === version ? FOREVER : FRESH) : send(q, r, 404, pack('x.txt', 'No such file.'), 'no-store'); }
      if (p === '/') return go(r, '/' + tongue(q)); if (p === '/favicon.ico') return go(r, `/a/${version}/icon.svg`);
      if (p === '/api/health') return json(q, r, { version, words: words.words.length }, 'no-store'); if (p === '/robots.txt') return send(q, r, 200, pack('x.txt', `User-agent: *\nDisallow: /api/\nDisallow: /say/\nDisallow: /tell/\nDisallow: /inn/\nSitemap: ${base}/sitemap.xml\n`), FRESH); if (p === '/sitemap.xml') return page(q, r, p, () => pages.sitemap());
      const l = LANGS.includes(u.searchParams.get('l')) ? u.searchParams.get('l') : 'en';
      if (p === '/api/look') { const t = u.searchParams.get('q') ?? '', found = words.find(t, l), m = made(t); if (m && !words.get(m.key) && !found.some(f => f.key === m.key)) found.push({ key: m.key, form: m.f, means: '', made: true }); return json(q, r, found); }
      let m = /^\/api\/word\/([\w-]{1,40})$/.exec(p); if (m) { const e = entry(m[1]); return e ? json(q, r, pages.part(l, e)) : send(q, r, 404, pack('x.json', '{}'), 'no-store'); }
      // aloud: a word as a town says it (or said it, in a given year), and a line of the tale
      m = /^\/say\/([a-z-]{2,40})\/([\w-]{1,40})(?:\/(\d{3,4}))?$/.exec(p); if (m) { const t = town(m[1]), e = entry(m[2]); if (!t || !e) return send(q, r, 404, pack('x.txt', 'Nobody says that.'), 'no-store'); const y = Math.min(2026, Math.max(100, +(m[3] ?? 2026))), i = pages.towns.indexOf(t), form = pages.atlas.word(start(e.f, e.p === 'verb')).form(i, y), w = y >= 2026 ? realWord(e.F, t.now) : null, say = spoken(w && real(w.code, w.words[0], form) || form); return await sound(q, r, u.searchParams.has('once') ? `${say}.` : `${say}, ${say}.`, t); }
      m = /^\/inn\/([\d-]{1,10})\/([0-3])$/.exec(p); if (m) { const s = innOf(pages, m[1]); if (!s) return send(q, r, 404, pack('x.txt', 'There is no such inn.'), 'no-store'); return await sound(q, r, phrase(heardAt(pages, s, +m[2])), pages.towns[s.town]); }
      m = /^\/api\/inn\/([\d-]{1,10})$/.exec(p); if (m) { const s = innOf(pages, m[1]); return s ? json(q, r, { town: s.town }) : send(q, r, 404, pack('x.json', '{}'), 'no-store'); }
      m = /^\/tell\/([a-z-]{2,40})\/(\d{1,2})$/.exec(p); if (m) { const t = town(m[1]), line = t && TALE[+m[2]] && speak(TALE[+m[2]], t, pages.atlas.varieties); if (!line) return send(q, r, 404, pack('x.txt', 'No such line.'), 'no-store'); return await sound(q, r, phrase(line), t); }
      m = /^\/(en|fr)(?:\/(.*))?$/.exec(p); if (m) {
        const [, lang, rest = ''] = m; if (rest.endsWith('/') || p.endsWith('/')) return go(r, p.replace(/\/+$/, ''), 301, FRESH); if (!rest) return page(q, r, lang, () => pages.word(lang, words.get('nox'), true));
        const [kind, key, more] = rest.split('/'); if (kind === PATHS[lang].word && !more) { if (!key) { const t = u.searchParams.get('q') ?? '', f = words.find(t, lang)[0]?.key ?? made(t)?.key; return go(r, f ? pages.url(lang, f) : '/' + lang); } const e = entry(key); if (e) { if (e.key !== key) return go(r, pages.url(lang, e.key), 301, FRESH); return page(q, r, `${lang} ${key}`, () => pages.word(lang, e)); } }
        if (kind === PATHS[lang].inn && !more) { const s = innOf(pages, key || today()); if (s) return page(q, r, `${lang} inn ${s.id}`, () => inn(pages, lang, s)); return go(r, `/${lang}/${PATHS[lang].inn}`); }
        if (kind === PATHS[lang].how && !key) { const c = u.searchParams.get('hide') ?? ''; return page(q, r, `${lang} how ${known(c) ? c : ''}`, () => how(pages, lang, known(c) ? c : undefined)); }
        if (kind === PATHS[lang].tale && !more) { if (!key) return go(r, `/${lang}/${PATHS[lang].tale}/${slug(FIRST)}`); const t = town(key); if (t) return page(q, r, `${lang} tale ${key}`, () => tale(pages, lang, t)); }
        return page(q, r, 'lost ' + lang, () => pages.lost404(lang), 404);
      }
      return page(q, r, 'lost', () => pages.lost404(tongue(q)), 404);
    } catch (e) { console.error(String(q.url).split('?')[0].slice(0, 80), e); if (!r.headersSent) send(q, r, 500, pack('x.txt', 'Something broke here. Try again in a minute.'), 'no-store'); else r.end(); }
  });
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = +(process.argv[2] ?? 8850), server = site({ base: process.env.BASE || undefined, live: !!process.env.LIVE, voice: process.env.VOICE || null, shelf: process.env.SHELF || undefined }); server.listen(port, process.env.HOST || '127.0.0.1', () => console.log(`http://127.0.0.1:${port}`)); for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { server.close(() => process.exit(0)); server.closeAllConnections(); });
}
