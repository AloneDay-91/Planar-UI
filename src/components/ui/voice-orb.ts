/**
 * WebGL "voice orb": a grainy sphere of soft color blobs that breathes, warps
 * and flows faster with the input level. Framework-free so the React and Vue
 * VoiceInput share it. `createVoiceOrb` returns null without WebGL.
 */

export type VoiceOrbLevels = {
  /** Overall loudness, 0 to 1. */
  level: number
  /** Low, mid and high frequency energy, 0 to 1. */
  low: number
  mid: number
  high: number
}

export type VoiceOrbMode = "idle" | "active" | "paused"

/** Five colors: left, top, right, bottom-right, bottom. */
export const VOICE_ORB_COLORS = ["#b6cff5", "#a79ce8", "#5d8f36", "#f59a2a", "#f3e6c8"] as const

export type VoiceOrb = {
  setLevels: (levels: VoiceOrbLevels) => void
  setMode: (mode: VoiceOrbMode) => void
  setColors: (colors: readonly string[]) => void
  destroy: () => void
}

const VERTEX = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`

const FRAGMENT = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_time;
uniform float u_vtime;
uniform float u_level;
uniform vec3 u_bands;
uniform float u_energy;
uniform vec3 u_c0;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;
uniform vec3 u_c4;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// 3D simplex noise (Ashima Arts, MIT). Sampling it at a moving z makes the
// field morph in place instead of sliding across the orb.
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

/** Wandering offset for blob i, driven by the evolving field. */
vec2 wander(float i, float z) {
  return vec2(snoise(vec3(i * 3.7, 0.0, z)), snoise(vec3(i * 3.7, 9.0, z)));
}

float blob(vec2 q, vec2 c, float k) {
  vec2 d = q - c;
  return exp(-k * dot(d, d));
}

void main() {
  vec2 p = v_uv * 2.0 - 1.0;
  p.x *= u_res.x / u_res.y;
  float t = u_time;
  float lv = u_level;

  float r = length(p);
  float edge = 0.9 + 0.035 * lv;
  float px = 2.0 / u_res.y;
  float mask = 1.0 - smoothstep(edge - px * 1.5, edge + px * 0.5, r);
  if (mask <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // Inside the glass: a lens bulge, then a field that morphs in place (3D
  // noise sampled at a moving depth). The voice advances that depth and
  // deepens the warp, so the colors bulge, fold and push each other.
  vec2 q = p / edge;
  float d = length(q);
  q *= mix(1.0, 0.84, d * d);
  float vt = u_vtime;
  float z = t * 0.12 + vt;
  vec2 warp = vec2(snoise(vec3(q * 1.1, z)), snoise(vec3(q * 1.1 + 7.3, z + 3.1)));
  q += warp * (0.18 + 0.6 * lv);
  vec2 fold = vec2(snoise(vec3(q * 2.2, z * 1.6 + 11.0)), snoise(vec3(q * 2.2 + 3.7, z * 1.6 + 19.0)));
  q += fold * (0.04 + 0.22 * lv);
  q *= 1.0 - 0.16 * u_bands.x;

  float zb = t * 0.08 + vt * 0.7;
  float reach = 0.18 + 0.3 * lv;
  vec2 b0 = vec2(-0.72, 0.05) + reach * wander(0.0, zb);
  vec2 b1 = vec2(-0.22, 0.82) + reach * wander(1.0, zb);
  vec2 b2 = vec2(0.5, 0.25) + reach * wander(2.0, zb);
  vec2 b3 = vec2(0.62, -0.66) + reach * wander(3.0, zb);
  vec2 b4 = vec2(-0.15, -0.88) + reach * wander(4.0, zb);

  float k = 2.6 - 0.8 * lv;
  float w0 = blob(q, b0, k) * (1.0 + 1.4 * u_bands.y);
  float w1 = blob(q, b1, k) * (1.0 + 1.2 * u_bands.z);
  float w2 = blob(q, b2, k * 0.8) * (1.15 + 1.6 * u_bands.x);
  float w3 = blob(q, b3, k) * (0.9 + 1.8 * u_bands.z);
  float w4 = blob(q, b4, k * 1.1) * (0.8 + 0.8 * u_bands.y);
  w0 = pow(w0, 1.4); w1 = pow(w1, 1.4); w2 = pow(w2, 1.4); w3 = pow(w3, 1.4); w4 = pow(w4, 1.4);
  float total = w0 + w1 + w2 + w3 + w4 + 1e-6;
  vec3 col = (u_c0 * w0 + u_c1 * w1 + u_c2 * w2 + u_c3 * w3 + u_c4 * w4) / total;

  // Folds: the same field shades the colors, lighter on crests, darker in troughs.
  float h = snoise(vec3(q * 1.3, z * 1.2 + 40.0));
  col *= 1.0 + h * (0.1 + 0.3 * lv);
  col += vec3(1.0, 0.97, 0.92) * smoothstep(0.35, 0.9, h) * (0.04 + 0.2 * lv);

  // Glass: a light streak across the lower half, a bright rim and a top-left sheen.
  float rn = r / edge;
  float streak = exp(-pow((p.y / edge + 0.38 + 0.03 * sin(t * 0.7)) * 9.0, 2.0)) * (1.0 - rn * rn);
  col += 0.1 * streak;
  float rim = smoothstep(0.78, 1.0, rn);
  col = mix(col, vec3(1.0), rim * (0.14 + 0.16 * u_energy));
  vec2 lightDir = normalize(vec2(-0.55, 0.6));
  col += 0.1 * pow(max(0.0, dot(normalize(p + 1e-4), lightDir)), 4.0) * smoothstep(0.5, 1.0, rn);
  col *= 0.96 + 0.1 * lv;

  float grey = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(grey), col, 0.45 + 0.55 * u_energy);

  col += (hash(gl_FragCoord.xy + fract(t * 7.0) * 91.0) - 0.5) * 0.07;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0) * mask, mask);
}`

function parseColor(value: string): [number, number, number] {
  let hex = value.trim().replace(/^#/, "")
  if (hex.length === 3) hex = hex.replace(/./g, (c) => c + c)
  const n = Number.parseInt(hex.slice(0, 6), 16)
  if (Number.isNaN(n)) return [1, 1, 1]
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export function createVoiceOrb(
  canvas: HTMLCanvasElement,
  colors: readonly string[] = VOICE_ORB_COLORS
): VoiceOrb | null {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: true })
  if (!gl) return null
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX)
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
  const program = gl.createProgram()
  if (!vs || !fs || !program) return null
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const pos = gl.getAttribLocation(program, "a_pos")
  gl.enableVertexAttribArray(pos)
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const u = (name: string) => gl.getUniformLocation(program, name)
  const uRes = u("u_res")
  const uTime = u("u_time")
  const uVoiceTime = u("u_vtime")
  const uLevel = u("u_level")
  const uBands = u("u_bands")
  const uEnergy = u("u_energy")
  const uColors = [u("u_c0"), u("u_c1"), u("u_c2"), u("u_c3"), u("u_c4")]

  const setColors = (list: readonly string[]) => {
    uColors.forEach((loc, i) => {
      const [r, g, b] = parseColor(list[i] ?? VOICE_ORB_COLORS[i])
      gl.uniform3f(loc, r, g, b)
    })
  }
  setColors(colors)

  const reduceMotion =
    typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const target: VoiceOrbLevels = { level: 0, low: 0, mid: 0, high: 0 }
  const smooth: VoiceOrbLevels = { level: 0, low: 0, mid: 0, high: 0 }
  let mode: VoiceOrbMode = "idle"
  let energy = 0.8
  let time = 4
  let voiceTime = 0
  let last = performance.now()
  let raf = 0
  let visible = true

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    gl.viewport(0, 0, w, h)
    gl.uniform2f(uRes, w, h)
  }

  const frame = (now: number) => {
    raf = 0
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const keys = ["level", "low", "mid", "high"] as const
    for (const key of keys) {
      const goal = mode === "active" ? target[key] : 0
      const speed = goal > smooth[key] ? 18 : 5
      smooth[key] += (goal - smooth[key]) * (1 - Math.exp(-dt * speed))
    }
    const energyGoal = mode === "active" ? 1 : mode === "paused" ? 0.35 : 0.8
    energy += (energyGoal - energy) * (1 - Math.exp(-dt * 4))
    if (mode !== "paused") {
      const speed = (0.35 + 0.6 * smooth.level) * (reduceMotion ? 0.3 : 1)
      time += dt * speed
      voiceTime += dt * (2.2 * smooth.level + 1.2 * smooth.mid) * (reduceMotion ? 0.3 : 1)
    }

    resize()
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(uTime, time)
    gl.uniform1f(uVoiceTime, voiceTime)
    gl.uniform1f(uLevel, smooth.level)
    gl.uniform3f(uBands, smooth.low, smooth.mid, smooth.high)
    gl.uniform1f(uEnergy, energy)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

    const settling = mode === "paused" && smooth.level < 0.002 && Math.abs(energy - energyGoal) < 0.01
    if (visible && !settling) raf = requestAnimationFrame(frame)
  }

  const wake = () => {
    if (!raf && visible) {
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
  }

  const observer =
    typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          visible = entry?.isIntersecting ?? true
          if (visible) wake()
        })
      : null
  observer?.observe(canvas)
  wake()

  return {
    setLevels(levels) {
      target.level = levels.level
      target.low = levels.low
      target.mid = levels.mid
      target.high = levels.high
    },
    setMode(next) {
      mode = next
      wake()
    },
    setColors(list) {
      setColors(list)
      wake()
    },
    destroy() {
      if (raf) cancelAnimationFrame(raf)
      observer?.disconnect()
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteBuffer(buffer)
    },
  }
}

/** Loudness and three bands from an AnalyserNode, each 0 to 1. */
export function readVoiceLevels(
  analyser: AnalyserNode,
  time: Uint8Array<ArrayBuffer>,
  freq: Uint8Array<ArrayBuffer>
): VoiceOrbLevels {
  analyser.getByteTimeDomainData(time)
  analyser.getByteFrequencyData(freq)
  let sum = 0
  for (let i = 0; i < time.length; i += 1) {
    const v = (time[i] - 128) / 128
    sum += v * v
  }
  const rms = Math.sqrt(sum / time.length)
  const band = (from: number, to: number) => {
    let total = 0
    const end = Math.min(freq.length, to)
    for (let i = from; i < end; i += 1) total += freq[i]
    return Math.min(1, total / Math.max(1, end - from) / 200)
  }
  const n = freq.length
  return {
    level: Math.min(1, Math.pow(rms * 6, 0.8)),
    low: band(1, Math.round(n * 0.08)),
    mid: band(Math.round(n * 0.08), Math.round(n * 0.3)),
    high: band(Math.round(n * 0.3), Math.round(n * 0.7)),
  }
}

/** Speech-like levels for the preview mode. */
export function simulateVoiceLevels(seconds: number): VoiceOrbLevels {
  const syllable = Math.abs(Math.sin(seconds * 5.3)) * (0.6 + 0.4 * Math.sin(seconds * 1.7))
  const phrase = Math.max(0, Math.sin(seconds * 0.8) + 0.35)
  const level = Math.max(0, Math.min(1, syllable * phrase + 0.05 * Math.sin(seconds * 23)))
  return {
    level,
    low: Math.min(1, level * (0.8 + 0.2 * Math.sin(seconds * 3.1))),
    mid: Math.min(1, level * (0.6 + 0.4 * Math.sin(seconds * 4.7 + 1))),
    high: Math.min(1, level * (0.35 + 0.35 * Math.sin(seconds * 6.2 + 2))),
  }
}
