// Reads aloud, one thing after the other. The readings come from the server; nothing is recorded here.
let sound = null, turn = 0, playing = null; const kept = new Map(), wake = () => { if (!sound) { sound = new (window.AudioContext ?? window.webkitAudioContext)(); try { navigator.audioSession.type = 'playback'; } catch {} } if (sound.state !== 'running') sound.resume(); return sound; };
const load = url => { let p = kept.get(url); if (!p) { p = fetch(url).then(async r => { if (!r.ok) throw new Error(`${url} ${r.status}`); return sound.decodeAudioData(await r.arrayBuffer()); }); p.catch(() => kept.delete(url)); kept.set(url, p); if (kept.size > 150) kept.delete(kept.keys().next().value); } return p; };
export const hush = () => { turn++; const p = playing; playing = null; try { p?.stop(); } catch {} };
/** Reads the addresses in turn; each(i) is called as one begins. → 'done', 'stopped' or 'away' when the voice does not answer. To be called from a click. */
export async function read(urls, { each = () => {}, gap = .22 } = {}) {
  hush(); const me = turn, ctx = wake(); let missed = 0;
  for (let i = 0; i < urls.length; i++) {
    if (urls[i + 1]) setTimeout(() => { if (me === turn) load(urls[i + 1]).catch(() => {}); }, 0); let b = null; try { b = await load(urls[i]); } catch { if (++missed > 1 || urls.length === 1) return me === turn ? 'away' : 'stopped'; } if (me !== turn) return 'stopped'; each(i); if (!b) continue;
    await new Promise(end => { const s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.onended = end; playing = s; s.start(); }); if (me !== turn) return 'stopped'; if (i + 1 < urls.length && gap) await new Promise(r => setTimeout(r, gap * 1000)); if (me !== turn) return 'stopped';
  }
  return 'done';
}
