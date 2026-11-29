"use client"

// Warp Carousel, por Louis Studios (https://21st.dev/@louisstudios/components/warp-carousel).
// Fork adaptado para o portfólio da RoiGo: a pintura procedural de cada
// "card numérico" do original foi trocada por imagens reais de projeto; a
// geometria do anel, o shader de lente/distorção e a interação (arraste,
// clique, setas, autoplay) do componente original foram preservados.

import * as React from "react"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

/** Um projeto no anel: imagem real, nome e (opcional) link para acessá-lo. */
export interface WarpProjectCard {
  /** Nome do cliente ou do projeto, exibido sobre a imagem. */
  name: string
  /** Caminho da imagem real do projeto (ex.: "/images/portfolio/x.webp"). */
  image: string
  /** Se definido, clicar ou pressionar Enter no card frontal abre este link. */
  href?: string
  /** Cor do brilho que este card lança no topo/base do anel enquanto de frente. */
  glow?: string
}

export interface WarpCarouselProps {
  /** Os projetos no anel, em ordem. O próximo sempre entra pela direita. */
  cards: WarpProjectCard[]
  /** Índice do card frontal controlado. Usar com onIndexChange. */
  index?: number
  /** Card frontal quando não controlado. */
  defaultIndex?: number
  /** Chamado quando o card frontal deve mudar: autoplay, arraste, clique ou setas. */
  onIndexChange?: (index: number) => void
  /** Gira para o próximo card periodicamente. */
  autoplay?: boolean
  /** Segundos entre giros do autoplay. */
  interval?: number
  /** Cards avançados por giro do autoplay. */
  step?: number
  /** Cor do palco atrás do anel. */
  background?: string
  /** Sobrepõe a cor de brilho de todos os cards (topo e base do anel). */
  glow?: string
  /** Força do flare de lente larga nas bordas esquerda e direita, 0 a 1. */
  warp?: number
  /** Família de fonte usada no nome do projeto. */
  font?: string
  /** Nome acessível da região do carrossel. */
  ariaLabel?: string
  /** Classe extra no elemento externo. */
  className?: string
  /** Estilo extra no elemento externo. */
  style?: React.CSSProperties
}

const DEFAULT_FONT =
  '"Inter", "SF Pro Display", "SF Pro Text", -apple-system, BlinkMacSystemFont, system-ui, "Helvetica Neue", Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* Geometry: measured from the reference and fitted frame by frame.    */
/* Stage units: the stage is 720 units wide; a card is 256 by 200.     */
/* ------------------------------------------------------------------ */

const CW = 256
const CH = 200
const CR = 8
const FOCAL = 734.103
const G = {
  qA: 0.46401,
  XLA: 165.774,
  zA: 35.354,
  psiA: 1.44638,
  a1: 1.31454,
  a2: 1.10948,
  qB: 0.74999,
  XB: 204.525,
  ZB: 355.405,
  bB: 0.69311,
  bE: 0.04614,
  vC: 203.134,
  aC: 229.26,
  kB: 0.01087,
  bP: 0.99129,
  qPR: 1.01828,
  bPL: 1.0092,
  qPL: 1.07139,
}

type Pose = [number, number, number]

/** Pose of a card at ring offset q (0 front, +1 right, -1 left): centre x, depth behind the front plane, yaw. */
function poseAt(q0: number): Pose {
  let q = q0
  if (Math.abs(q) < 1) q -= G.kB * Math.sin(Math.PI * q) ** 2
  const s = q < 0 ? -1 : 1
  const a = Math.abs(q)
  const half = CW / 2
  if (a <= G.qA) {
    const t = a / G.qA
    const xl = -half + (G.XLA + half) * Math.pow(t, G.a1)
    const zl = G.zA * t ** 4
    const psi = G.psiA * Math.pow(t, G.a2)
    return [s * (xl + half * Math.cos(psi)), zl + half * Math.sin(psi), s * psi]
  }
  const dXL = ((G.XLA + half) * G.a1) / G.qA
  const dZL = (G.zA * 4) / G.qA
  const dps = (G.psiA * G.a2) / G.qA
  // hinge (the edge away from the centre)
  let Hx: number
  let Hz: number
  if (a <= G.qB) {
    const L = G.qB - G.qA
    const t = (a - G.qA) / L
    const hx = G.XLA + CW * Math.cos(G.psiA)
    const hz = G.zA + CW * Math.sin(G.psiA)
    const dhx = dXL - CW * Math.sin(G.psiA) * dps
    const dhz = dZL + CW * Math.cos(G.psiA) * dps
    const h00 = 2 * t ** 3 - 3 * t ** 2 + 1
    const h10 = t ** 3 - 2 * t ** 2 + t
    const h01 = -2 * t ** 3 + 3 * t ** 2
    const h11 = t ** 3 - t ** 2
    Hx = h00 * hx + h10 * L * dhx * G.bB + h01 * G.XB + h11 * L * G.vC * G.bE
    Hz = h00 * hz + h10 * L * dhz * G.bB + h01 * G.ZB
  } else {
    const d = a - G.qB
    Hx = G.XB + G.vC * d + G.aC * d * d
    Hz = G.ZB
  }
  // yaw finishes later on the outgoing side, as in the reference
  const qP = s < 0 ? G.qPL : G.qPR
  const bP = s < 0 ? G.bPL : G.bP
  const LP = qP - G.qA
  const tp = Math.min(1, (a - G.qA) / LP)
  const psi =
    (2 * tp ** 3 - 3 * tp ** 2 + 1) * G.psiA +
    (tp ** 3 - 2 * tp ** 2 + tp) * LP * dps * bP +
    (-2 * tp ** 3 + 3 * tp ** 2) * Math.PI
  return [s * (Hx - half * Math.cos(psi)), Hz - half * Math.sin(psi), s * psi]
}

/* Spin curve: ring progress over one autoplay step, in reference frames (30 fps). */
const TK = [0, 3, 6, 8, 10, 11, 12, 13, 14, 16, 18, 21, 25, 30, 36, 45, 55, 70, 88, 110]
const TB = [
  0, 0.02175, 0.12069, 0.22549, 0.35493, 0.43254, 0.51436, 0.5952, 0.6751, 0.83199, 0.9709,
  1.12669, 1.27958, 1.40975, 1.53561, 1.68385, 1.79183, 1.89191, 1.95233, 2,
]
const DRIFT = 0.06511 // the ring keeps creeping past rest by this much before the next spin
const REST_PHASE = 81.828 // where reference frame 1 sits inside a step, in frames
const STEP_FRAMES = 110

const SLOPES = (() => {
  const n = TK.length
  const h = TK.slice(1).map((x, i) => x - TK[i])
  const dl = h.map((hi, i) => (TB[i + 1] - TB[i]) / hi)
  const d = new Array(n).fill(0)
  for (let k = 1; k < n - 1; k++) {
    if (dl[k - 1] * dl[k] <= 0) d[k] = 0
    else {
      const w1 = 2 * h[k] + h[k - 1]
      const w2 = h[k] + 2 * h[k - 1]
      d[k] = (w1 + w2) / (w1 / dl[k - 1] + w2 / dl[k])
    }
  }
  const v = (dl[0] + dl[n - 2]) / 2
  d[0] = v
  d[n - 1] = v
  return d
})()

/** Normalised spin curve over 110 reference frames: 0 at the start, 1 at the end, with the reference's slow creep at both ends. */
function spin(frames: number): number {
  if (frames <= 0) return 0
  if (frames >= STEP_FRAMES) return 1
  let i = 0
  while (i < TK.length - 2 && frames > TK[i + 1]) i++
  const h = TK[i + 1] - TK[i]
  const t = (frames - TK[i]) / h
  const h00 = 2 * t ** 3 - 3 * t ** 2 + 1
  const h10 = t ** 3 - 2 * t ** 2 + t
  const h01 = -2 * t ** 3 + 3 * t ** 2
  const h11 = t ** 3 - t ** 2
  return (h00 * TB[i] + h10 * h * SLOPES[i] + h01 * TB[i + 1] + h11 * h * SLOPES[i + 1]) / 2
}

/** The spin curve fitted into `n` frames: the fast part keeps its timing, only the slow tail stretches. */
function spinN(frames: number, n: number): number {
  if (n <= STEP_FRAMES + 0.5) return spin((frames * STEP_FRAMES) / Math.max(1, n))
  const knee = 80
  if (frames <= knee) return spin(frames)
  return spin(knee + ((frames - knee) * (STEP_FRAMES - knee)) / (n - knee))
}

const LEAD = (STEP_FRAMES - REST_PHASE) / 30

/* ------------------------------------------------------------------ */
/* Colour helpers                                                      */
/* ------------------------------------------------------------------ */

function parseColor(c: string, fallback: [number, number, number] = [0, 0, 0]): [number, number, number] { // ls:keep
  const s = (c || "").trim()
  let m = /^#([0-9a-f]{3,8})$/i.exec(s)
  if (m) {
    let h = m[1]
    if (h.length <= 4) h = h.split("").map((x) => x + x).join("")
    const n = parseInt(h.slice(0, 6), 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
  m = /^rgba?\(([^)]+)\)$/i.exec(s)
  if (m) {
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map((x) => parseFloat(x))
    return [p[0] || 0, p[1] || 0, p[2] || 0]
  }
  if (typeof document !== "undefined" && s) {
    const cv = document.createElement("canvas")
    cv.width = cv.height = 1
    const cx = cv.getContext("2d")
    if (cx) {
      cx.fillStyle = s
      cx.fillRect(0, 0, 1, 1)
      const d = cx.getImageData(0, 0, 1, 1).data
      return [d[0], d[1], d[2]]
    }
  }
  return fallback
}

function fontStr(weight: number, px: number, family: string) {
  return `${weight} ${px}px ${family}`
}

/* ------------------------------------------------------------------ */
/* Card painter: imagem real do projeto + véu + nome.                   */
/* ------------------------------------------------------------------ */

function paintProjectCard(
  cv: HTMLCanvasElement,
  card: WarpProjectCard,
  img: HTMLImageElement | undefined,
  family: string
) {
  const w = cv.width
  const h = cv.height
  const ctx = cv.getContext("2d")
  if (!ctx) return
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = "#0b0910"
  ctx.fillRect(0, 0, w, h)

  if (img && img.complete && img.naturalWidth > 0) {
    const ir = img.naturalWidth / img.naturalHeight
    const cr = w / h
    let sx = 0
    let sy = 0
    let sw = img.naturalWidth
    let sh = img.naturalHeight
    if (ir > cr) {
      sw = sh * cr
      sx = (img.naturalWidth - sw) / 2
    } else {
      sh = sw / cr
      sy = (img.naturalHeight - sh) / 2
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h)
  }

  // véu inferior: legibilidade do nome sem esconder a imagem
  const fade = ctx.createLinearGradient(0, h * 0.52, 0, h)
  fade.addColorStop(0, "rgba(6, 4, 10, 0)")
  fade.addColorStop(1, "rgba(6, 4, 10, 0.86)")
  ctx.fillStyle = fade
  ctx.fillRect(0, h * 0.52, w, h * 0.48)

  // reflexo discreto no topo
  const sheen = ctx.createLinearGradient(0, 0, 0, h * 0.16)
  sheen.addColorStop(0, "rgba(255, 255, 255, 0.08)")
  sheen.addColorStop(1, "rgba(255, 255, 255, 0)")
  ctx.fillStyle = sheen
  ctx.fillRect(0, 0, w, h * 0.16)

  // nome do projeto
  const k = w / CW
  ctx.setTransform(k, 0, 0, k, 0, 0)
  ctx.textBaseline = "alphabetic"
  ctx.fillStyle = card.glow || "#be01fd"
  ctx.beginPath()
  ctx.arc(16, CH - 21, 2.6, 0, Math.PI * 2)
  ctx.fill()
  ctx.font = fontStr(600, 14.5, family)
  ctx.fillStyle = "rgba(255, 255, 255, 0.94)"
  ctx.fillText(card.name, 25, CH - 16)
}

/**
 * The glow a card casts above and below the ring, as one whole soft ellipse: [centre u, half width, strength].
 * It is moment-matched to the card's light spread through a fixed window over the stage centre (the card seen
 * from the bands, scaled out 1.8x, brightest along its nearer edge), so it lands where the reference's glow
 * sits but always as a complete ellipse.
 */
function glowShape(pose: Pose): [number, number, number] {
  const [px, pz, ps] = pose
  const c = Math.cos(ps)
  const sn = Math.sin(ps)
  if (c <= 0.02) return [0, 1, 0]
  const A = px
  const B = FOCAL + pz
  const tNear = B - 0.5 * CW * Math.abs(sn)
  let m = 0
  let mx = 0
  let mxx = 0
  for (let u = -360; u <= 360; u += 3) {
    const h = Math.exp(-((Math.abs(u - 9) / 138) ** 4))
    if (h < 0.003) continue
    const k = u / 1.8 / FOCAL
    const den = sn * k - c
    if (Math.abs(den) < 1e-4) continue
    const s = (A - B * k) / den
    const t = B + s * sn
    if (t < 4) continue
    if ((u / 1.8 / FOCAL) * t * sn - t * c >= 0) continue
    const dsdk = (B * c - A * sn) / (den * den)
    const soft = Math.min(Math.abs(dsdk / FOCAL) * 2.2, 40) + 0.5
    const cov = Math.max(0, Math.min(1, (CW * 0.5 - Math.abs(s)) / soft + 0.5))
    if (cov <= 0) continue
    const near = Math.min(1, FOCAL / t)
    const rel = Math.exp(-((Math.max(t - tNear, 0) / 36) ** 1.5))
    const w = cov * near * near * rel * c * h
    m += w
    mx += w * u
    mxx += w * u * u
  }
  if (m < 0.5) return [0, 1, 0]
  const mu = mx / m
  const sd = Math.sqrt(Math.max(1, mxx / m - mu * mu))
  // exp(-(x/r)^4) has standard deviation 0.581 r and area 1.813 r
  const r = Math.max(6, sd / 0.581)
  return [mu, r, (m * 3) / (1.813 * r)]
}

/* ------------------------------------------------------------------ */
/* WebGL renderer                                                      */
/* ------------------------------------------------------------------ */

const VERT = `#version 300 es
in vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`

const FRAG = `#version 300 es
precision highp float;
precision highp sampler2DArray;
uniform sampler2DArray uTex;
uniform vec2 uRes;
uniform float uUnit;
uniform vec4 uPose[8];
uniform vec3 uGlowCol[8];
uniform vec3 uGlowShape[8];
uniform vec3 uBg;
uniform float uWarp;
uniform float uMix;
out vec4 outColor;

const float F = ${FOCAL.toFixed(2)};
const float CW = ${CW.toFixed(1)};
const float CH = ${CH.toFixed(1)};
const float CR = ${CR.toFixed(1)};

// horizontal lens: output |u| -> source |u|. Past the start of the flare the slope collapses and then
// turns back, so the outer flare is a hugely stretched (and folded) strip of the card just past |u| = 232
float lensH(float a){
  if (a <= 232.0) return a;
  float k[9] = float[9](232.0, 238.0, 245.0, 253.0, 262.0, 275.0, 295.0, 325.0, 360.0);
  float d[9] = float[9](1.1759, 1.0671, 1.0156, 1.0965, 0.6487, 0.2700, -0.1991, -0.4782, -0.0318);
  float s = 232.0;
  for (int i = 0; i < 8; i++){
    if (a <= k[i]) break;
    float x = min(a, k[i+1]);
    float t = (x - k[i]) / (k[i+1] - k[i]);
    s += (x - k[i]) * mix(1.0, mix(d[i], d[i+1], t * 0.5), uWarp);
  }
  if (a > 360.0) s += (a - 360.0) * mix(1.0, d[8], uWarp);
  return s;
}
float lensS(float a){
  float t = clamp((a - 262.0) / 93.0, 0.0, 2.0);
  return 1.0 + uWarp * (0.42 * pow(t, 1.5) + 0.045 * smoothstep(320.0, 360.0, a));
}

float sdRound(vec2 p, vec2 b, float r){
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

// premultiplied colour of one card along a source ray
vec4 shadeCard(vec4 pose, vec2 ps, float fx, float fy, out float depth){
  depth = 1e9;
  if (pose.w < 0.0) return vec4(0.0);
  float k = ps.x / F;
  float c = cos(pose.z), sn = sin(pose.z);
  float den = sn * k - c;
  if (abs(den) < 1e-5) return vec4(0.0);
  float A = pose.x, B = F + pose.y;
  float s = (A - B * k) / den;
  float t = B + s * sn;
  if (t < 4.0) return vec4(0.0);
  float y = t * ps.y / F;
  float dsdk = (B * c - A * sn) / (den * den);
  float fs = min(abs(dsdk / F) * fx, 48.0);
  float fyc = min(t / F * fy, 48.0);
  vec2 p = vec2(s, y);
  float d = sdRound(p, vec2(CW, CH) * 0.5, CR);
  vec2 q = abs(p) - vec2(CW, CH) * 0.5 + CR;
  vec2 n = q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  if (q.x > 0.0 && q.y > 0.0) n = normalize(q);
  float fp = length(vec2(fs * n.x, fyc * n.y)) + 1e-4;
  if (d > fp) return vec4(0.0);
  float cov = clamp(0.5 - d / fp, 0.0, 1.0);
  if (cov <= 0.0) return vec4(0.0);
  vec2 uv = vec2(s / CW + 0.5, 0.5 - y / CH);
  vec4 tex = textureGrad(uTex, vec3(uv, pose.w), vec2(fs / CW, 0.0), vec2(0.0, fyc / CH));
  depth = t;
  return vec4(tex.rgb, 1.0) * cov;
}

vec4 scene(vec2 ps, float fx, float fy, int base){
  vec4 col[4];
  float dep[4];
  for (int i = 0; i < 4; i++) col[i] = shadeCard(uPose[base + i], ps, fx, fy, dep[i]);
  // sort by depth (4 entries)
  for (int i = 0; i < 3; i++)
    for (int j = 0; j < 3; j++)
      if (j < 3 - i && dep[j] > dep[j+1]) {
        float td = dep[j]; dep[j] = dep[j+1]; dep[j+1] = td;
        vec4 tc = col[j]; col[j] = col[j+1]; col[j+1] = tc;
      }
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 4; i++) acc += (1.0 - acc.a) * col[i];
  return acc;
}

// the top and bottom glows: every card that faces the viewer lays one whole soft ellipse of its glow
// colour (centre, half width and strength come from glowShape on the CPU), so during a turn the bands
// slide, narrow and cross-fade colour but are never cut off
vec4 glowAt(vec2 pu, float halfH, int base){
  vec4 sum = vec4(0.0);
  // the bands sit just inside the top and bottom of the stage; taller stages keep them near the cards
  float gH = min(halfH, 288.0);
  float dy = min(abs((gH - 11.0) - pu.y), abs(pu.y + (gH - 12.0)));
  if (dy > 40.0) return sum;
  for (int i = 0; i < 4; i++){
    vec3 sh = uGlowShape[base + i];
    if (sh.z <= 0.0) continue;
    float E = exp(-pow(abs(pu.x - sh.x) / sh.y, 4.0));
    if (E < 0.002) continue;
    float v = exp(-pow(dy / (18.5 * (0.45 + 0.55 * sqrt(E))), 3.0));
    float w = sh.z * E * v;
    sum += vec4(uGlowCol[base + i] * w, w);
  }
  return sum;
}

vec3 stage(vec2 pu, float halfH, int base){
  vec4 g = glowAt(pu, halfH, base);
  if (g.a <= 0.0) return uBg;
  float I = clamp(g.a, 0.0, 1.0);
  vec3 drop = uBg - g.rgb / g.a;
  return uBg - drop * pow(vec3(I), vec3(0.8, 1.6, 1.0)); // ls:keep (per-channel falloff exponents, not a colour)
}

// zoom responsivo: o centro fica em escala 1:1 (card frontal grande) e a faixa
// externa do palco (até |u| = 360, onde mora o flare) é comprimida na borda visível
vec2 fitEdges(vec2 pu, float hw, out float kx){
  kx = 1.0;
  if (hw >= 360.0) return pu;
  float u0 = min(232.0, 128.0 + 0.55 * (hw - 128.0));
  float a = abs(pu.x);
  if (a <= u0) return pu;
  kx = (360.0 - u0) / max(hw - u0, 1.0);
  return vec2(sign(pu.x) * (u0 + (a - u0) * kx), pu.y);
}

vec3 render(vec2 pu, float halfH, int base, float kx){
  // stages wider than native ratio simply run the outermost flare column on to the edge
  float au = min(abs(pu.x), 360.0);
  float px = 1.0 / uUnit;
  float pxh = px * kx;
  vec3 bg = stage(pu, halfH, base);
  if (au < 236.0 || uWarp <= 0.0) {
    vec4 c = scene(pu, pxh, px, base);
    return c.rgb + (1.0 - c.a) * bg;
  }
  // flare zone: one lens sample per channel. The smear is a widened texture footprint, so it stays smooth
  // with no tap banding; vertically red is spread furthest and blue least, which gives the cyan then blue rim
  float e = 0.064 * uWarp * smoothstep(275.0, 360.0, au);
  float S0 = lensS(au);
  float sg = pu.x < 0.0 ? -1.0 : 1.0;
  float blur = 1.0 + 30.0 * pow(smoothstep(240.0, 340.0, au), 1.5) * uWarp;
  float fyb = 1.0 + 15.0 * smoothstep(280.0, 352.0, au) * uWarp;
  // the stretched outer flare reads a touch brighter, as if lit through the lens
  float gain = 1.0 + 0.17 * smoothstep(285.0, 350.0, au) * uWarp;
  vec3 acc;
  for (int ch = 0; ch < 3; ch++){
    // each channel reads a slightly different strip at the outer edge: red nearest the centre, blue furthest,
    // so cards entering or leaving the flare split into cyan, blue and amber ghosts
    float off = uWarp * (ch == 0 ? -20.92 : (ch == 1 ? 0.0 : 11.91));
    float h = lensH(au) + off * smoothstep(289.8, 344.9, au);
    float h0 = lensH(au - 0.5) + off * smoothstep(289.8, 344.9, au - 0.5);
    float h1 = lensH(au + 0.5) + off * smoothstep(289.8, 344.9, au + 0.5);
    float fx = pxh * max(abs(h1 - h0), 0.02) * blur;
    float S = S0 * (ch == 0 ? 1.0 + e : (ch == 1 ? 1.0 : 1.0 - e));
    vec4 c = scene(vec2(sg * h, pu.y / S), fx, px / S * fyb, base);
    c.rgb = min(c.rgb * gain, vec3(c.a));
    acc[ch] = (c.rgb + (1.0 - c.a) * bg)[ch];
  }
  return acc;
}

void main(){
  vec2 fc = gl_FragCoord.xy;
  vec2 pu = (fc - 0.5 * uRes) / uUnit;
  float halfH = 0.5 * uRes.y / uUnit;
  float kx;
  vec2 pr = fitEdges(pu, 0.5 * uRes.x / uUnit, kx);
  vec3 col = render(pr, halfH, 0, kx);
  if (uMix > 0.0) col = mix(col, render(pr, halfH, 4, kx), uMix);
  outColor = vec4(col, 1.0);
}`

interface GLState {
  gl: WebGL2RenderingContext
  prog: WebGLProgram
  tex: WebGLTexture
  loc: Record<string, WebGLUniformLocation | null>
  layers: number
  texW: number
}

function createGL(canvas: HTMLCanvasElement): GLState | null {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: false,
  })
  if (!gl) return null
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(s))
      return null
    }
    return s
  }
  const vs = sh(gl.VERTEX_SHADER, VERT)
  const fs = sh(gl.FRAGMENT_SHADER, FRAG)
  if (!vs || !fs) return null
  const prog = gl.createProgram()!
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.bindAttribLocation(prog, 0, "aPos")
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(prog))
    return null
  }
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  const tex = gl.createTexture()!
  const loc: Record<string, WebGLUniformLocation | null> = {}
  for (const n of ["uTex", "uRes", "uUnit", "uPose", "uGlowCol", "uGlowShape", "uBg", "uWarp", "uMix"])
    loc[n] = gl.getUniformLocation(prog, n)
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic")
  ;(tex as unknown as { aniso: unknown }).aniso = aniso
  return { gl, prog, tex, loc, layers: 0, texW: 0 }
}

function uploadCards(st: GLState, canvases: HTMLCanvasElement[]) {
  const { gl, tex } = st
  const w = canvases[0].width
  const h = canvases[0].height
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex)
  gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA8, w, h, canvases.length, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
  canvases.forEach((cv, i) => {
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, cv)
  })
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY)
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  const an = (tex as unknown as { aniso: { TEXTURE_MAX_ANISOTROPY_EXT: number } | null }).aniso
  if (an) gl.texParameterf(gl.TEXTURE_2D_ARRAY, an.TEXTURE_MAX_ANISOTROPY_EXT, 8)
  st.layers = canvases.length
  st.texW = w
}

/* ------------------------------------------------------------------ */
/* Canvas 2D fallback: per-strip affine approximation, no lens blur.   */
/* ------------------------------------------------------------------ */

function drawFallback(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  unit: number,
  poses: { pose: Pose; layer: number }[],
  canvases: HTMLCanvasElement[],
  bg: string,
  glows: [number, number, number][]
) {
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)
  // top and bottom glow bands: one whole soft ellipse per card that faces the viewer, as in the WebGL path
  const gH = Math.min(h / 2 / unit, 288)
  for (const p of poses) {
    if (p.layer < 0) continue
    const [mu, r, amp] = glowShape(p.pose)
    const a = Math.min(1, amp) * 0.9
    if (a < 0.01) continue
    const rx = r * 1.35 * unit
    const col = glows[p.layer] || [190, 1, 253]
    const rgb = `${col[0]}, ${col[1]}, ${col[2]}`
    for (const yy of [h / 2 - (gH - 11) * unit, h / 2 + (gH - 12) * unit]) {
      ctx.save()
      ctx.translate(w / 2 + mu * unit, yy)
      ctx.scale(1, (20 * unit) / rx)
      const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx)
      rg.addColorStop(0, `rgba(${rgb}, ${a})`)
      rg.addColorStop(0.55, `rgba(${rgb}, ${a * 0.55})`)
      rg.addColorStop(1, `rgba(${rgb}, 0)`)
      ctx.fillStyle = rg
      ctx.fillRect(-rx, -rx, rx * 2, rx * 2)
      ctx.restore()
    }
  }
  const proj = (X: number, Zb: number, Y: number) => {
    const D = FOCAL + Zb
    return [w / 2 + ((X * FOCAL) / D) * unit, h / 2 - ((Y * FOCAL) / D) * unit]
  }
  const items = poses
    .filter((p) => p.layer >= 0)
    .map((p) => ({ ...p, depth: p.pose[1] }))
    .sort((a, b) => b.depth - a.depth)
  const strips = 32
  // neighbouring strips overlap a little so their anti-aliased clip edges never show as seams
  const eps = 1.5 / Math.max(unit, 0.25)
  const half = CW / 2
  // card outline height at s, following the rounded corners
  const edgeY = (sv: number) => {
    const dx = Math.abs(sv) - (half - CR)
    if (dx <= 0) return CH / 2
    return CH / 2 - CR + Math.sqrt(Math.max(0, CR * CR - Math.min(dx, CR) ** 2))
  }
  for (const it of items) {
    const [cx, zb, psi] = it.pose
    const cv = canvases[it.layer]
    if (!cv) continue
    const tpu = cv.width / CW
    const cs = Math.cos(psi)
    const sn = Math.sin(psi)
    const at = (sv: number, y: number) => proj(cx + sv * cs, zb + sv * sn, y)
    for (let i = 0; i < strips; i++) {
      const s0 = -half + (CW * i) / strips - (i > 0 ? eps : 0)
      const s1 = -half + (CW * (i + 1)) / strips + (i < strips - 1 ? eps : 0)
      if (FOCAL + zb + s0 * sn < 10 || FOCAL + zb + s1 * sn < 10) continue
      // clip: the strip of the card outline (corner strips follow the rounding)
      const n = Math.abs(s0) > half - CR - 1 || Math.abs(s1) > half - CR - 1 ? 6 : 1
      ctx.save()
      ctx.beginPath()
      for (let k = 0; k <= n; k++) {
        const sv = Math.max(-half, Math.min(half, s0 + ((s1 - s0) * k) / n))
        const pt = at(sv, edgeY(sv))
        if (k === 0) ctx.moveTo(pt[0], pt[1])
        else ctx.lineTo(pt[0], pt[1])
      }
      for (let k = n; k >= 0; k--) {
        const sv = Math.max(-half, Math.min(half, s0 + ((s1 - s0) * k) / n))
        const pt = at(sv, -edgeY(sv))
        ctx.lineTo(pt[0], pt[1])
      }
      ctx.closePath()
      ctx.clip()
      // affine taken through the strip's centre line, overscanned slightly so perspective never leaves a gap
      const sm = (s0 + s1) / 2
      const tl = at(s0, CH / 2)
      const tr = at(s1, CH / 2)
      const mt = at(sm, CH / 2)
      const mb = at(sm, -CH / 2)
      const sx0 = (s0 + half) * tpu
      const sw = (s1 - s0) * tpu
      const ov = 1.025
      const a = (tr[0] - tl[0]) / sw
      const b = (tr[1] - tl[1]) / sw
      const c = ((mb[0] - mt[0]) / cv.height) * ov
      const d = ((mb[1] - mt[1]) / cv.height) * ov
      const smx = (sm + half) * tpu
      // texture point (smx, H/2) lands on the centre of the strip's centre line
      const ox = (mt[0] + mb[0]) / 2 - a * smx - c * (cv.height / 2)
      const oy = (mt[1] + mb[1]) / 2 - b * smx - d * (cv.height / 2)
      ctx.setTransform(a, b, c, d, ox, oy)
      const x0 = Math.max(0, sx0 - 1)
      const x1 = Math.min(cv.width, sx0 + sw + 1)
      ctx.drawImage(cv, x0, 0, x1 - x0, cv.height, x0, 0, x1 - x0, cv.height)
      ctx.restore()
    }
  }
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

const mod = (a: number, n: number) => ((a % n) + n) % n

/**
 * Pixels por unidade de palco. O card frontal ocupa ~80% da largura no celular
 * e ~46% no desktop; a altura limita a escala para sobrar espaço às faixas de luz.
 */
function stageUnit(cssW: number, w: number, h: number) {
  const frac = Math.min(0.8, Math.max(0.46, 0.8 - (cssW - 390) * 0.0004))
  return Math.min((frac * w) / CW, h / (CH * 1.3))
}

/** Cache de imagens entre montagens: evita redecodificar ao trocar de aba ou re-renderizar. */
const imageCache = new Map<string, HTMLImageElement>()
function getImage(src: string): HTMLImageElement {
  let img = imageCache.get(src)
  if (!img) {
    img = new Image()
    img.decoding = "async"
    img.src = src
    imageCache.set(src, img)
  }
  return img
}

interface Live {
  P: number
  from: number
  to: number
  t0: number
  n: number
  v: number
  mode: "rest" | "spin" | "drag" | "spring" | "fade"
  nextAuto: number
  autoPending: boolean
  fadeFrom: number
  fadeT0: number
  dragX: number
  dragP: number
  downX: number
  moved: boolean
  lastT: number
  visible: boolean
  hiddenAt: number
}

export function WarpCarousel({
  cards,
  index,
  defaultIndex = 0,
  onIndexChange,
  autoplay = true,
  interval = 4.5,
  step = 1,
  background = "#07060a",
  glow,
  warp = 0.85,
  font = DEFAULT_FONT,
  ariaLabel = "Projetos selecionados",
  className,
  style,
}: WarpCarouselProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()
  const list = React.useMemo(() => {
    const src = cards.length ? cards : [{ name: "", image: "" }]
    const out: WarpProjectCard[] = []
    while (out.length < 4) out.push(...src)
    return out
  }, [cards])
  const realCount = cards.length || 1
  const N = list.length
  const stepN = Math.max(1, Math.round(step))
  const gap = Math.max(0.5, interval)

  const controlled = index !== undefined
  const [inner, setInner] = React.useState(defaultIndex)
  const current = controlled ? (index as number) : inner

  const live = React.useRef<Live>({
    P: current,
    from: current,
    to: current,
    t0: 0,
    n: STEP_FRAMES,
    v: 0,
    mode: "rest",
    nextAuto: Infinity,
    autoPending: false,
    fadeFrom: current,
    fadeT0: 0,
    dragX: 0,
    dragP: 0,
    downX: 0,
    moved: false,
    lastT: 0,
    visible: true,
    hiddenAt: 0,
  })
  const props = React.useRef({ onIndexChange, controlled, autoplay, gap, stepN, reduced, realCount })
  React.useLayoutEffect(() => {
    props.current = { onIndexChange, controlled, autoplay, gap, stepN, reduced, realCount }
  })
  const handles = React.useRef<{ kick: () => void; draw: () => void; repaint?: () => void }>({
    kick: () => {},
    draw: () => {},
  })

  const lastIndex = React.useRef(current)
  const request = React.useCallback((next: number) => {
    const p = props.current
    if (p.onIndexChange) p.onIndexChange(mod(next, p.realCount))
    if (!p.controlled) setInner(next)
  }, [])

  // a change of the effective index starts a spin (or a cross-fade when motion is reduced)
  React.useEffect(() => {
    const L = live.current
    const prev = lastIndex.current
    lastIndex.current = current
    if (prev === current) return
    let delta = current - prev
    if (props.current.controlled && Math.abs(delta) > realCount / 2) delta -= Math.sign(delta) * realCount
    const now = performance.now() / 1000
    const fromAuto = L.autoPending
    L.autoPending = false
    if (props.current.reduced) {
      L.fadeFrom = L.P
      L.P = Math.round(L.P) + delta
      L.mode = "fade"
      L.fadeT0 = now
    } else if (L.mode !== "spring") {
      const base = Math.round(L.P - DRIFT) + delta
      L.from = L.P
      L.to = base + DRIFT
      L.t0 = now
      L.n = fromAuto ? props.current.gap * 30 : STEP_FRAMES
      L.mode = "spin"
    }
    if (!fromAuto) L.nextAuto = now + props.current.gap
    handles.current.kick()
  }, [current, realCount])

  React.useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return

    // WebGL, shader e imagens só quando o carrossel se aproxima da tela: não disputam o carregamento inicial
    let teardown: (() => void) | undefined
    const near = new IntersectionObserver(
      (ents) => {
        if (!ents.some((e) => e.isIntersecting)) return
        near.disconnect()
        teardown = init()
      },
      { rootMargin: "600px 0px" }
    )
    near.observe(wrap)
    return () => {
      near.disconnect()
      teardown?.()
    }

    function init(): () => void {
    if (!wrap || !canvas) return () => {}
    let gls: GLState | null = createGL(canvas)
    let ctx2d: CanvasRenderingContext2D | null = null
    if (!gls) ctx2d = canvas.getContext("2d")
    let cardCanvases: HTMLCanvasElement[] = []
    let texW = 0
    let raf = 0
    let disposed = false
    const bg = parseColor(background, [7, 6, 10])
    const glowOverride = glow ? parseColor(glow) : null
    const glowCols = list.map((c) => glowOverride || parseColor(c.glow || "#be01fd"))

    // cada imagem que chega repinta só o próprio card e a sua camada da textura;
    // os mipmaps são refeitos uma vez, depois que as cargas se acalmam
    let mipTimer = 0
    const updateLayer = (i: number) => {
      const cv = cardCanvases[i]
      if (disposed || !cv) return
      paintProjectCard(cv, list[i], images[i], font)
      if (gls) {
        const { gl, tex } = gls
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex)
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, cv.width, cv.height, 1, gl.RGBA, gl.UNSIGNED_BYTE, cv)
        window.clearTimeout(mipTimer)
        mipTimer = window.setTimeout(() => {
          if (disposed || !gls) return
          gls.gl.bindTexture(gls.gl.TEXTURE_2D_ARRAY, gls.tex)
          gls.gl.generateMipmap(gls.gl.TEXTURE_2D_ARRAY)
          handles.current.draw()
        }, 150)
      }
      handles.current.draw()
    }
    const images = list.map((card, i) => {
      const img = getImage(card.image)
      if (!img.complete) img.addEventListener("load", () => updateLayer(i), { once: true })
      return img
    })

    const paintAll = (w: number) => {
      cardCanvases = list.map((card, i) => {
        const cv = document.createElement("canvas")
        cv.width = w
        cv.height = Math.round((w * CH) / CW)
        paintProjectCard(cv, card, images[i], font)
        return cv
      })
      texW = w
      if (gls) uploadCards(gls, cardCanvases)
    }

    let W = 0
    let H = 0
    let unit = 1
    const resize = () => {
      const r = wrap.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = Math.max(2, Math.round(r.width * dpr))
      H = Math.max(2, Math.round(r.height * dpr))
      if (canvas.width !== W) canvas.width = W
      if (canvas.height !== H) canvas.height = H
      unit = stageUnit(r.width, W, H)
      const want = Math.min(1024, Math.max(256, Math.round(CW * unit * 1.25)))
      if (want !== texW) paintAll(want)
    }

    const poseSet = (P: number) => {
      const ids = Array.from({ length: N }, (_, c) => ({ c, q: mod(c - P + N / 2, N) - N / 2 }))
        .sort((a, b) => Math.abs(a.q) - Math.abs(b.q))
        .slice(0, 4)
      return ids.map(({ c, q }) => (Math.abs(q) > 2.05 ? { pose: [0, 0, 0] as Pose, layer: -1 } : { pose: poseAt(q), layer: c }))
    }

    const L = live.current
    const progressAt = (now: number) => {
      if (L.mode === "spin") {
        const f = (now - L.t0) * 30
        L.P = L.from + (L.to - L.from) * spinN(f, L.n)
        if (f >= L.n) L.mode = "rest"
      } else if (L.mode === "spring") {
        const dt = Math.min(0.034, Math.max(0, now - L.lastT))
        L.lastT = now
        const sub = 4
        for (let i = 0; i < sub; i++) {
          const acc = -60 * (L.P - L.to) - 13 * L.v
          L.v += (acc * dt) / sub
          L.P += (L.v * dt) / sub
        }
        if (Math.abs(L.P - L.to) < 4e-4 && Math.abs(L.v) < 3e-3) {
          L.P = L.to
          L.v = 0
          L.mode = "rest"
        }
      } else if (L.mode === "fade") {
        const m = Math.min(1, (now - L.fadeT0) / 0.45)
        if (m >= 1) L.mode = "rest"
        return { P: L.P, Pb: L.fadeFrom, mix: 1 - m * m * (3 - 2 * m) }
      }
      return { P: L.P, Pb: 0, mix: 0 }
    }

    const poseArr = new Float32Array(32)
    const glowArr = new Float32Array(24)
    const shapeArr = new Float32Array(24)
    const fill = (set: { pose: Pose; layer: number }[], off: number) => {
      set.forEach((s, i) => {
        const j = off + i
        poseArr[j * 4] = s.pose[0]
        poseArr[j * 4 + 1] = s.pose[1]
        poseArr[j * 4 + 2] = s.pose[2]
        poseArr[j * 4 + 3] = s.layer
        const gc = s.layer >= 0 ? glowCols[s.layer] : [255, 255, 255] // ls:keep (unused slot)
        glowArr[j * 3] = gc[0] / 255
        glowArr[j * 3 + 1] = gc[1] / 255
        glowArr[j * 3 + 2] = gc[2] / 255
        const gs = s.layer >= 0 ? glowShape(s.pose) : [0, 1, 0]
        shapeArr[j * 3] = gs[0]
        shapeArr[j * 3 + 1] = gs[1]
        shapeArr[j * 3 + 2] = gs[2]
      })
    }

    const draw = (now: number) => {
      if (disposed) return
      const { P, Pb, mix } = progressAt(now)
      const setA = poseSet(P)
      if (gls) {
        const { gl, prog, loc } = gls
        gl.viewport(0, 0, W, H)
        gl.useProgram(prog)
        fill(setA, 0)
        if (mix > 0) fill(poseSet(Pb), 4)
        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, gls.tex)
        gl.uniform1i(loc.uTex, 0)
        gl.uniform2f(loc.uRes, W, H)
        gl.uniform1f(loc.uUnit, unit)
        gl.uniform4fv(loc.uPose, poseArr)
        gl.uniform3fv(loc.uGlowCol, glowArr)
        gl.uniform3fv(loc.uGlowShape, shapeArr)
        gl.uniform3f(loc.uBg, bg[0] / 255, bg[1] / 255, bg[2] / 255)
        gl.uniform1f(loc.uWarp, Math.max(0, Math.min(1, warp)))
        gl.uniform1f(loc.uMix, mix)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      } else if (ctx2d) {
        const css = `rgb(${bg[0]}, ${bg[1]}, ${bg[2]})`
        drawFallback(ctx2d, W, H, unit, setA, cardCanvases, css, glowCols)
        if (mix > 0) {
          ctx2d.globalAlpha = mix
          drawFallback(ctx2d, W, H, unit, poseSet(Pb), cardCanvases, css, glowCols)
          ctx2d.globalAlpha = 1
        }
      }
    }

    const loop = () => {
      raf = 0
      if (disposed || !L.visible) return
      const now = performance.now() / 1000
      const p = props.current
      if (p.autoplay && L.mode !== "drag" && L.mode !== "spring" && now >= L.nextAuto) {
        L.nextAuto = Math.max(L.nextAuto + p.gap, now + p.gap * 0.5)
        L.autoPending = true
        request(lastIndex.current + p.stepN)
      }
      draw(now)
      const busy = L.mode !== "rest" || p.autoplay
      if (busy) raf = requestAnimationFrame(loop)
    }
    const kick = () => {
      if (!raf && !disposed && L.visible) raf = requestAnimationFrame(loop)
    }
    handles.current = {
      kick,
      draw: () => draw(performance.now() / 1000),
      repaint: () => {
        if (disposed) return
        texW = 0
        resize()
        draw(performance.now() / 1000)
      },
    }

    // the reference opens mid-rest, a moment before its first spin
    const t0 = performance.now() / 1000
    if (props.current.autoplay && !props.current.reduced) {
      L.from = current - props.current.stepN + DRIFT
      L.to = current + DRIFT
      L.t0 = t0 - REST_PHASE / 30
      L.n = STEP_FRAMES
      L.mode = "spin"
      L.P = L.from + (L.to - L.from) * spin(REST_PHASE)
      L.nextAuto = t0 + LEAD
    } else {
      L.nextAuto = t0 + props.current.gap
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      draw(performance.now() / 1000)
    })
    ro.observe(wrap)

    const setVisible = (vis: boolean) => {
      const now = performance.now() / 1000
      if (vis === L.visible) return
      if (!vis) L.hiddenAt = now
      else {
        const dt = now - L.hiddenAt
        L.t0 += dt
        L.fadeT0 += dt
        L.nextAuto += dt
        L.lastT = now
      }
      L.visible = vis
      if (vis) kick()
    }
    let inView = true
    const io = new IntersectionObserver((ents) => {
      inView = ents.some((e) => e.isIntersecting)
      setVisible(inView && document.visibilityState === "visible")
    })
    io.observe(wrap)
    const onVis = () => setVisible(inView && document.visibilityState === "visible")
    document.addEventListener("visibilitychange", onVis)

    let lost = false
    const onLost = (e: Event) => {
      e.preventDefault()
      lost = true
    }
    const onRestored = () => {
      if (!lost) return
      lost = false
      gls = createGL(canvas)
      texW = 0
      resize()
      kick()
    }
    canvas.addEventListener("webglcontextlost", onLost)
    canvas.addEventListener("webglcontextrestored", onRestored)

    const fonts = (document as unknown as { fonts?: FontFaceSet }).fonts
    const repaintOnFont = () => handles.current.repaint?.()
    fonts?.addEventListener?.("loadingdone", repaintOnFont)

    draw(t0)
    kick()
    return () => {
      disposed = true
      window.clearTimeout(mipTimer)
      if (raf) cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", onVis)
      canvas.removeEventListener("webglcontextlost", onLost)
      canvas.removeEventListener("webglcontextrestored", onRestored)
      fonts?.removeEventListener?.("loadingdone", repaintOnFont)
      if (gls) {
        gls.gl.deleteTexture(gls.tex)
        gls.gl.deleteProgram(gls.prog)
      }
    }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list, background, glow, warp, font, N])

  React.useEffect(() => {
    handles.current.kick()
  }, [autoplay, reduced])

  /* ---------------- interaction ---------------- */
  const openHref = (card: WarpProjectCard | undefined) => {
    if (card?.href) window.open(card.href, "_blank", "noopener,noreferrer")
  }
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button > 0) return
    const L = live.current
    e.currentTarget.setPointerCapture?.(e.pointerId)
    L.mode = "drag"
    L.dragX = e.clientX
    L.downX = e.clientX
    L.dragP = L.P
    L.v = 0
    L.moved = false
    L.lastT = performance.now() / 1000
    handles.current.kick()
  }
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const L = live.current
    if (L.mode !== "drag") return
    const r = wrapRef.current!.getBoundingClientRect()
    const unitCss = stageUnit(r.width, r.width, r.height)
    const now = performance.now() / 1000
    const P = L.dragP - (e.clientX - L.dragX) / (unitCss * 300)
    const dt = Math.max(1 / 240, now - L.lastT)
    L.v = 0.6 * L.v + 0.4 * ((P - L.P) / dt)
    L.P = P
    L.lastT = now
    if (Math.abs(e.clientX - L.downX) > 5) L.moved = true
    handles.current.draw()
  }
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const L = live.current
    if (L.mode !== "drag") return
    const now = performance.now() / 1000
    L.nextAuto = now + gap
    if (!L.moved) {
      L.mode = "rest"
      const r = wrapRef.current!.getBoundingClientRect()
      // fora do card frontal = clique num vizinho
      const u = (e.clientX - r.left - r.width / 2) / stageUnit(r.width, r.width, r.height)
      if (u > CW / 2 + 4) request(lastIndex.current + 1)
      else if (u < -(CW / 2 + 4)) request(lastIndex.current - 1)
      else openHref(list[mod(lastIndex.current, N)])
      return
    }
    if (now - L.lastT > 0.08) L.v = 0
    const target = Math.round(L.P + L.v * 0.16)
    const from = Math.round(L.dragP - DRIFT)
    L.to = target
    L.mode = "spring"
    L.lastT = now
    const next = lastIndex.current + (target - from)
    if (next !== lastIndex.current) {
      lastIndex.current = next
      const p = props.current
      if (p.onIndexChange) p.onIndexChange(mod(next, p.realCount))
      if (!p.controlled) setInner(next)
    }
    handles.current.kick()
  }
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault()
      request(lastIndex.current + (e.key === "ArrowRight" ? 1 : -1))
      return
    }
    if (e.key === "Enter" || e.key === " ") {
      const front = list[mod(lastIndex.current, N)]
      if (front?.href) {
        e.preventDefault()
        openHref(front)
      }
    }
  }

  const front = list[mod(current, N)]
  return (
    <div
      ref={wrapRef}
      className={className}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: 280,
        aspectRatio: "16 / 9",
        overflow: "hidden",
        background,
        touchAction: "pan-y",
        userSelect: "none",
        cursor: "grab",
        outline: "none",
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
      />
      <div
        aria-live="polite"
        style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}
      >
        {front ? front.name : ""}
      </div>
    </div>
  )
}
