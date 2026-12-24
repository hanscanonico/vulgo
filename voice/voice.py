# The voice: reads phonetic symbols aloud with a blend of recorded voices. Only the site's own server can reach it.
#   POST /say  {"say": "nˈɔtte", "mix": {"if_sara": 0.6, "ff_siwis": 0.4}, "speed": 0.9}  → an mp3
import io, json, os, sys, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import numpy as np, onnxruntime as ort, soundfile as sf

HOME = os.environ.get('MODEL', '/model/'); RATE = 24000
SIGNS = json.load(open(HOME + 'tokenizer.json'))['model']['vocab']
VOICES = {f[:-4]: np.fromfile(f'{HOME}voices/{f}', dtype=np.float32).reshape(-1, 1, 256) for f in sorted(os.listdir(HOME + 'voices')) if f.endswith('.bin')}
options = ort.SessionOptions(); options.intra_op_num_threads = int(os.environ.get('THREADS', '4')); options.inter_op_num_threads = 1
MODEL = ort.InferenceSession(HOME + os.environ.get('WEIGHTS', 'model.onnx'), options, providers=['CPUExecutionProvider']); ONE = threading.Lock()

def speak(text, mix, speed=1.0):
    """Phonetic symbols → samples between -1 and 1, evened out and trimmed of silence."""
    ids = [SIGNS[c] for c in text if c in SIGNS][:500]; whole = sum(mix.values()); row = min(len(ids), 509)
    style = sum(VOICES[n][row] * (k / whole) for n, k in mix.items()).astype(np.float32)
    with ONE: a = np.asarray(MODEL.run(None, {'input_ids': np.array([[0, *ids, 0]], dtype=np.int64), 'style': style, 'speed': np.array([speed], dtype=np.float32)})[0]).reshape(-1)
    return tidy(a)

def tidy(a):
    size = np.convolve(np.abs(a), np.ones(480) / 480, 'same'); top = size.max()
    if top < 1e-4: return a
    loud = np.flatnonzero(size > top * .02); a = a[max(0, loud[0] - 1200):loud[-1] + 2400].copy(); near = np.sqrt(np.mean(a[np.abs(a) > .02 * np.abs(a).max()] ** 2)); a *= min(.09 / near, .93 / np.abs(a).max())
    ramp = np.linspace(0, 1, 240); a[:240] *= ramp; a[-960:] *= np.linspace(1, 0, 960); return a

def mp3(a):
    out = io.BytesIO(); sf.write(out, a, RATE, format='MP3', subtype='MPEG_LAYER_III', bitrate_mode='CONSTANT', compression_level=.72); return out.getvalue()

class Answer(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def log_message(self, *_): pass
    def give(self, code, body, kind):
        self.send_response(code); self.send_header('content-type', kind); self.send_header('content-length', str(len(body))); self.end_headers(); self.wfile.write(body)
    def do_GET(self): self.give(200, json.dumps({'voices': list(VOICES)}).encode(), 'application/json') if self.path == '/health' else self.give(404, b'', 'text/plain')
    def do_POST(self):
        try:
            n = int(self.headers.get('content-length', 0)); assert self.path == '/say' and 0 < n < 8000; q = json.loads(self.rfile.read(n)); mix = {k: float(v) for k, v in q['mix'].items() if k in VOICES and 0 < float(v) <= 1}; assert mix and 0 < len(q['say']) <= 600
            self.give(200, mp3(speak(q['say'], mix, min(1.4, max(.6, float(q.get('speed', 1)))))), 'audio/mpeg')
        except (AssertionError, KeyError, ValueError, TypeError) as e: self.give(400, str(e).encode(), 'text/plain')

if __name__ == '__main__':
    speak('nˈɔtte', {next(iter(VOICES)): 1}); print('ready', flush=True); ThreadingHTTPServer(('0.0.0.0', int(os.environ.get('PORT', '8080'))), Answer).serve_forever()
