// Ink on filter paper: draws the land, the roads that carry the ink, and how far its pigments have come apart in every town.
import { FRAME } from './projection.mjs'; import { INKS, PAPER } from './pigments.mjs';

const GRID = [1024, 610], RECT = `#version 300 es
in vec2 a; out vec2 v; void main() { v = a * .5 + .5; gl_Position = vec4(a, 0., 1.); }`;
const HEAD = `#version 300 es
precision highp float; precision highp int; in vec2 v; out vec4 o;`;
// 1. every patch of land takes the pigments of its town
const FILL = `${HEAD}
uniform sampler2D lands, towns; void main() { vec4 t = texelFetch(lands, ivec2(v * vec2(${GRID})), 0); int id = int(t.r * 255. + .5) + 256 * int(t.g * 255. + .5); vec4 p = texelFetch(towns, ivec2(id % 32, id / 32), 0); o = id == 0 ? vec4(0.) : vec4(p.rgb * p.a, 1.) ; }`;
// 2. and they run into the next patch a little
const BLUR = `${HEAD}
uniform sampler2D from; uniform vec2 step; void main() { vec4 s = texture(from, v) * .227; float w[4] = float[](.1945946, .1216216, .054054, .016216); for (int i = 1; i <= 4; i++) s += (texture(from, v + step * float(i)) + texture(from, v - step * float(i))) * w[i - 1]; o = s; }`;
// 3. the sheet
const SHEET = `${HEAD}
uniform sampler2D coast, soak, crisp, wide; uniform vec2 centre, size; uniform float scale, day, wet, dpr; uniform vec3 paper, blue, red, ochre;
float hash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 1.7); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float cloud(vec2 p) { return noise(p) * .55 + noise(p * 2.13 + 17.) * .28 + noise(p * 4.41 + 5.) * .17; }
// felt: long thin fibres, thrown in every direction
float fibres(vec2 p) { float s = 0.; for (int i = 0; i < 3; i++) { float a = 1.1 + float(i) * 2.19; vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * p; q.x += 2.2 * noise(q * vec2(.21, .5) + float(i) * 31.); s += pow(noise(q * vec2(2.6, .19) + float(i) * 57.), 3.); } return s / 1.2; }
vec2 uv(vec2 p) { return vec2((p.x - (${FRAME.left.toFixed(1)})) / ${FRAME.width.toFixed(1)}, (p.y - (${FRAME.top.toFixed(1)})) / ${FRAME.height.toFixed(1)}); }
void main() {
  vec2 px = vec2(v.x, 1. - v.y) * size - size * .5, p = centre + px / scale, at = uv(p); bool off = any(lessThan(at, vec2(.0))) || any(greaterThan(at, vec2(1.)));
  // the paper: its fibres keep their size on the screen, whatever the zoom
  float octave = log2(scale / .3), near = exp2(floor(octave)), t = fract(octave); vec2 f0 = p * near * .3 / dpr, f1 = f0 * 2.; float felt = mix(fibres(f0 * .55), fibres(f1 * .55), t), grain = mix(noise(f0 * 1.9), noise(f1 * 1.9), t);
  float light = 1. - .05 * felt - .016 * grain - .012 * cloud(px / 420. / dpr); vec3 sheet = paper * light;
  // the ink wanders along the fibres
  vec2 wander = vec2(cloud(p / 46.), cloud(p / 46. + 71.)) - .5; vec2 creep = vec2(cloud(p / 9. + 3.), cloud(p / 9. + 29.)) - .5; vec2 q = p + wander * 52. + creep * 13.;
  float shore = off ? -32. : (texture(coast, at).r * 255. - 128.) / 4.; float edge = shore + (felt - .3) * 1.1 / max(1., scale); float pix = 1. / scale; float land = smoothstep(-.7 * pix, .7 * pix, edge);
  vec2 su = vec2(at.x, at.y * .5); float r = off ? 1. : texture(soak, vec2(su.x, min(su.y, .4995))).r; float road = r * r * 200.; float when = off ? 99. : texture(soak, vec2(su.x, max(su.y + .5, .5005))).r * 80.;
  vec4 c = texture(crisp, uv(q)), d = texture(wide, uv(q)); float here = smoothstep(.25, .6, c.a); vec3 pc = c.rgb / max(c.a, .001), pd = d.rgb / max(d.a, .001);
  // where the ink has got to
  float ragged = cloud(p / 70. + 9.) - .5, reach = 1. - smoothstep(30., 84., road + ragged * 62.); float late = day - when - ragged * 3.4 - (felt - .3) * .5, front = smoothstep(0., .5, late); float rim = exp(-max(late, 0.) * 1.25) * wet;
  float vein = exp(-road * road / (4.6 + 14. * pix)); float pool = exp(-max(edge, 0.) / (3.2 + 2.2 * pix)); vec3 gap = abs(pc - pd); float line = min(1., dot(gap, vec3(2.1)));
  float body = .60 + .30 * cloud(p / 120. + 40.) + .10 * felt; float much = body + .34 * vein * (.55 + .45 * wet) + .42 * pool + .55 * line + .95 * rim; much *= mix(1., .52, smoothstep(18., 80., road + ragged * 50.)); much += .30 * smoothstep(.0, .5, reach) * (1. - smoothstep(.5, 1., reach));
  vec3 k = mix(pc, pd, .10) * much * reach * front * land * here; vec3 col = sheet * exp(-(k.x * blue + k.y * red + k.z * ochre) * (1. + .16 * felt));
  // land without ink: only the shore, as a pencil would leave it
  float bare = 1. - reach * front * here; float pencil = (1. - smoothstep(.55 * dpr, 1.35 * dpr, abs(edge) * scale)); col *= 1. - .30 * pencil * bare * (.75 + .5 * grain); col *= 1. - .018 * land * bare; o = vec4(col, 1.);
}`;

export async function ink(canvas, base = '') {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!gl) return null;
  const make = (fs, names) => { const p = gl.createProgram(); for (const [type, src] of [[gl.VERTEX_SHADER, RECT], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader'); } gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'program'); return Object.assign(p, Object.fromEntries(names.map(n => ['u_' + n, gl.getUniformLocation(p, n)]))); };
  const picture = async src => { const r = await fetch(base + src); if (!r.ok) throw new Error(src); return createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); };
  const [shoreline, soaked, lands] = await Promise.all(['map/coast.webp', 'map/soak.webp', 'map/towns.png'].map(picture)); const deep = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
  const texture = (smooth, put) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, smooth ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_MAG_FILTER, smooth ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x); put(); return t; };
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); const grey = b => () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, b); const coast = texture(true, grey(shoreline)), soak = texture(true, grey(soaked)), land = texture(false, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, lands));
  const dyes = new Float32Array(32 * 32 * 4), towns = texture(false, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 32, 32, 0, gl.RGBA, gl.FLOAT, dyes));
  const stage = () => { const t = texture(true, () => gl.texImage2D(gl.TEXTURE_2D, 0, deep ? gl.RGBA16F : gl.RGBA8, ...GRID, 0, gl.RGBA, deep ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null)), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f }; }; const A = stage(), B = stage(), C = stage(), D = stage();
  const fill = make(FILL, ['lands', 'towns']), blur = make(BLUR, ['from', 'step']), sheet = make(SHEET, ['coast', 'soak', 'crisp', 'wide', 'centre', 'size', 'scale', 'day', 'wet', 'dpr', 'paper', 'blue', 'red', 'ochre']);
  gl.bindVertexArray(gl.createVertexArray()); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const put = (unit, t, at) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(at, unit); }, go = (f, w, h) => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const smear = (from, via, to, reach) => { gl.useProgram(blur); put(0, from.t, blur.u_from); gl.uniform2f(blur.u_step, reach / GRID[0], 0); go(via.f, ...GRID); put(0, via.t, blur.u_from); gl.uniform2f(blur.u_step, 0, reach / GRID[1]); go(to.f, ...GRID); };
  return {
    /** The pigments of every town: [[blue, red, ochre, how alive the ink is], …], in the order of towns.tsv. */
    dye(list) { list.forEach((p, i) => dyes.set(p, (i + 1) * 4)); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, towns); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 32, 32, gl.RGBA, gl.FLOAT, dyes); gl.useProgram(fill); put(0, land, fill.u_lands); put(1, towns, fill.u_towns); go(A.f, ...GRID); smear(A, B, C, .55); smear(C, B, D, 2.2); },
    /** view: { x, y } the centre in kilometres, { scale } screen points per kilometre; day: how many days the ink has been running; wet: 1 while it runs, 0 once dry */
    draw({ x, y, scale }, day, wet, dpr) { gl.useProgram(sheet); put(0, coast, sheet.u_coast); put(1, soak, sheet.u_soak); put(2, C.t, sheet.u_crisp); put(3, D.t, sheet.u_wide); gl.uniform2f(sheet.u_centre, x, y); gl.uniform2f(sheet.u_size, canvas.width, canvas.height); gl.uniform1f(sheet.u_scale, scale * dpr); gl.uniform1f(sheet.u_day, day); gl.uniform1f(sheet.u_wet, wet); gl.uniform1f(sheet.u_dpr, dpr); gl.uniform3f(sheet.u_paper, ...PAPER); ['blue', 'red', 'ochre'].forEach((n, i) => gl.uniform3f(sheet['u_' + n], ...INKS[i])); go(null, canvas.width, canvas.height); },
    gl,
  };
}
