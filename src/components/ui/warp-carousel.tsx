"use client";

// Warp Carousel by Louis Studios.
// 140+ more hand-made React components at https://studios.lou15.com/?ref=21st-code

import * as React from "react";

export type WarpCardDetail =
  | "slider"
  | "ring"
  | "wave"
  | "cross"
  | "terminal"
  | "symbols"
  | "code"
  | "compute"
  | "none";

export type WarpCardVariant = "metric" | "developer" | "processor";
export type WarpProcessorBrand = "intel" | "amd" | "amd-ryzen";

export interface WarpCard {
  variant?: WarpCardVariant;
  processorBrand?: WarpProcessorBrand;
  title: string;
  value: string;
  unit?: string;
  footer?: string;
  footerMeta?: string;
  badge?: string;
  sliderRatio?: number;
  mesh?: string[];
  numeral?: [string, string];
  glow?: string;
  detail?: WarpCardDetail;
  accent?: string;
  labels?: string[];
}

export interface WarpCarouselProps {
  cards?: WarpCard[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  autoplay?: boolean;
  entranceAnimation?: boolean;
  interval?: number;
  step?: number;
  background?: string;
  glow?: string;
  warp?: number;
  font?: string;
  seconds?: number;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

const DEFAULT_FONT =
  '"Bricolage Grotesque", "Plus Jakarta Sans", "Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, system-ui, sans-serif';

export const WARP_CAROUSEL_CARDS: WarpCard[] = [];

const CW = 256;
const CH = 320;
const CR = 10;
const FOCAL = 734.103;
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
};

type Pose = [number, number, number];

function poseAt(q0: number): Pose {
  let q = q0;
  if (Math.abs(q) < 1) q -= G.kB * Math.sin(Math.PI * q) ** 2;
  const s = q < 0 ? -1 : 1;
  const a = Math.abs(q);
  const half = CW / 2;
  if (a <= G.qA) {
    const t = a / G.qA;
    const xl = -half + (G.XLA + half) * Math.pow(t, G.a1);
    const zl = G.zA * t ** 4;
    const psi = G.psiA * Math.pow(t, G.a2);
    return [s * (xl + half * Math.cos(psi)), zl + half * Math.sin(psi), s * psi];
  }
  const dXL = ((G.XLA + half) * G.a1) / G.qA;
  const dZL = (G.zA * 4) / G.qA;
  const dps = (G.psiA * G.a2) / G.qA;
  let Hx: number;
  let Hz: number;
  if (a <= G.qB) {
    const L = G.qB - G.qA;
    const t = (a - G.qA) / L;
    const hx = G.XLA + CW * Math.cos(G.psiA);
    const hz = G.zA + CW * Math.sin(G.psiA);
    const dhx = dXL - CW * Math.sin(G.psiA) * dps;
    const dhz = dZL + CW * Math.cos(G.psiA) * dps;
    const h00 = 2 * t ** 3 - 3 * t ** 2 + 1;
    const h10 = t ** 3 - 2 * t ** 2 + t;
    const h01 = -2 * t ** 3 + 3 * t ** 2;
    const h11 = t ** 3 - t ** 2;
    Hx = h00 * hx + h10 * L * dhx * G.bB + h01 * G.XB + h11 * L * G.vC * G.bE;
    Hz = h00 * hz + h10 * L * dhz * G.bB + h01 * G.ZB;
  } else {
    const d = a - G.qB;
    Hx = G.XB + G.vC * d + G.aC * d * d;
    Hz = G.ZB;
  }
  const qP = s < 0 ? G.qPL : G.qPR;
  const bP = s < 0 ? G.bPL : G.bP;
  const LP = qP - G.qA;
  const tp = Math.min(1, (a - G.qA) / LP);
  const psi =
    (2 * tp ** 3 - 3 * tp ** 2 + 1) * G.psiA +
    (tp ** 3 - 2 * tp ** 2 + tp) * LP * dps * bP +
    (-2 * tp ** 3 + 3 * tp ** 2) * Math.PI;
  return [s * (Hx - half * Math.cos(psi)), Hz - half * Math.sin(psi), s * psi];
}

const TK = [0, 3, 6, 8, 10, 11, 12, 13, 14, 16, 18, 21, 25, 30, 36, 45, 55, 70, 88, 110];
const TB = [0, 0.02175, 0.12069, 0.22549, 0.35493, 0.43254, 0.51436, 0.5952, 0.6751, 0.83199, 0.9709, 1.12669, 1.27958, 1.40975, 1.53561, 1.68385, 1.79183, 1.89191, 1.95233, 2];
const DRIFT = 0.06511;
const REST_PHASE = 81.828;
const STEP_FRAMES = 110;
const MANUAL_SPIN_FRAMES = 22;

const SLOPES = (() => {
  const n = TK.length;
  const h = TK.slice(1).map((x, i) => x - TK[i]);
  const dl = h.map((hi, i) => (TB[i + 1] - TB[i]) / hi);
  const d = new Array(n).fill(0);
  for (let k = 1; k < n - 1; k++) {
    if (dl[k - 1] * dl[k] <= 0) d[k] = 0;
    else {
      const w1 = 2 * h[k] + h[k - 1];
      const w2 = h[k] + 2 * h[k - 1];
      d[k] = (w1 + w2) / (w1 / dl[k - 1] + w2 / dl[k]);
    }
  }
  const v = (dl[0] + dl[n - 2]) / 2;
  d[0] = v;
  d[n - 1] = v;
  return d;
})();

function spin(frames: number): number {
  if (frames <= 0) return 0;
  if (frames >= STEP_FRAMES) return 1;
  let i = 0;
  while (i < TK.length - 2 && frames > TK[i + 1]) i++;
  const h = TK[i + 1] - TK[i];
  const t = (frames - TK[i]) / h;
  const h00 = 2 * t ** 3 - 3 * t ** 2 + 1;
  const h10 = t ** 3 - 2 * t ** 2 + t;
  const h01 = -2 * t ** 3 + 3 * t ** 2;
  const h11 = t ** 3 - t ** 2;
  return (h00 * TB[i] + h10 * h * SLOPES[i] + h01 * TB[i + 1] + h11 * h * SLOPES[i + 1]) / 2;
}

function spinN(frames: number, n: number): number {
  if (n <= STEP_FRAMES + 0.5) return spin((frames * STEP_FRAMES) / Math.max(1, n));
  const knee = 80;
  if (frames <= knee) return spin(frames);
  return spin(knee + ((frames - knee) * (STEP_FRAMES - knee)) / (n - knee));
}

const LEAD = (STEP_FRAMES - REST_PHASE) / 30;

function autoplayProgress(t: number, start: number, step: number, interval: number): number {
  if (t < LEAD) return start - step + DRIFT + step * spin(REST_PHASE + t * 30);
  const k = Math.floor((t - LEAD) / interval);
  const tau = (t - LEAD - k * interval) * 30;
  return start + k * step + DRIFT + step * spinN(tau, interval * 30);
}

function parseColor(c: string, fallback: [number, number, number] = [11, 12, 15]): [number, number, number] {
  const s = (c || "").trim();
  let m = /^#([0-9a-f]{3,8})$/i.exec(s);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = h.split("").map((x) => x + x).join("");
    const n = parseInt(h.slice(0, 6), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  m = /^rgba?\(([^)]+)\)$/i.exec(s);
  if (m) {
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map((x) => parseFloat(x));
    return [p[0] || 0, p[1] || 0, p[2] || 0];
  }
  if (typeof document !== "undefined" && s) {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 1;
    const cx = cv.getContext("2d");
    if (cx) {
      cx.fillStyle = s;
      cx.fillRect(0, 0, 1, 1);
      const d = cx.getImageData(0, 0, 1, 1).data;
      return [d[0], d[1], d[2]];
    }
  }
  return fallback;
}

function rgba(c: [number, number, number], a: number) {
  return `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;
}

function bspline(t: number, out: number[]) {
  const it = 1 - t;
  out[0] = (it * it * it) / 6;
  out[1] = (3 * t * t * t - 6 * t * t + 4) / 6;
  out[2] = (-3 * t * t * t + 3 * t * t + 3 * t + 1) / 6;
  out[3] = (t * t * t) / 6;
}

function meshGrid(mesh: string[] | undefined): [number, number, number][] {
  const fallback = ["#1d1d3a", "#3b2f8f", "#2a6fd6", "#0d0d24"];
  const src = mesh && mesh.length ? mesh : fallback;
  const cols = src.map((c) => parseColor(c));
  const out: [number, number, number][] = [];
  for (let j = 0; j < 7; j++)
    for (let i = 0; i < 6; i++) {
      if (cols.length === 42) out.push(cols[j * 6 + i]);
      else {
        const k = Math.min(cols.length - 1, Math.round(((j * 6 + i) / 41) * (cols.length - 1)));
        out.push(cols[k]);
      }
    }
  return out;
}

const MESH_CACHE = new Map<string, HTMLCanvasElement>();
const MAX_MESH_CACHE = 48;

function getCachedMeshCanvas(w: number, h: number, mesh: string[] | undefined): HTMLCanvasElement {
  const key = `${w}x${h}:${(mesh || []).join(",")}`;
  const hit = MESH_CACHE.get(key);
  if (hit) return hit;

  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext("2d");
  if (ctx) {
    paintMesh(ctx, w, h, mesh);
  }

  if (MESH_CACHE.size >= MAX_MESH_CACHE) {
    const oldest = MESH_CACHE.keys().next().value;
    if (oldest) MESH_CACHE.delete(oldest);
  }
  MESH_CACHE.set(key, cv);
  return cv;
}

function paintMesh(ctx: CanvasRenderingContext2D, w: number, h: number, mesh: string[] | undefined) {
  const grid = meshGrid(mesh);
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const wx = new Float32Array(w * 4);
  const ix = new Int32Array(w * 4);
  const tmp = [0, 0, 0, 0];
  for (let x = 0; x < w; x++) {
    const u = ((x + 0.5) / w) * 5;
    const i = Math.floor(u);
    bspline(u - i, tmp);
    for (let k = 0; k < 4; k++) {
      wx[x * 4 + k] = tmp[k];
      ix[x * 4 + k] = Math.min(5, Math.max(0, i - 1 + k));
    }
  }
  const row = new Float32Array(6 * 3);
  let seed = 1234567;
  for (let y = 0; y < h; y++) {
    const v = ((y + 0.5) / h) * 6;
    const j = Math.floor(v);
    bspline(v - j, tmp);
    row.fill(0);
    for (let k = 0; k < 4; k++) {
      const jj = Math.min(6, Math.max(0, j - 1 + k));
      const wy = tmp[k];
      for (let i = 0; i < 6; i++) {
        const c = grid[jj * 6 + i];
        row[i * 3] += c[0] * wy;
        row[i * 3 + 1] += c[1] * wy;
        row[i * 3 + 2] += c[2] * wy;
      }
    }
    for (let x = 0; x < w; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      for (let k = 0; k < 4; k++) {
        const wgt = wx[x * 4 + k];
        const i3 = ix[x * 4 + k] * 3;
        r += row[i3] * wgt;
        g += row[i3 + 1] * wgt;
        b += row[i3 + 2] * wgt;
      }
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      const n = (seed / 0x7fffffff - 0.5) * 1.6;
      const o = (y * w + x) * 4;
      d[o] = r + n;
      d[o + 1] = g + n;
      d[o + 2] = b + n;
      d[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

function fontStr(weight: number, px: number, family: string) {
  return `${weight} ${px}px ${family}`;
}

function sizeForCap(ctx: CanvasRenderingContext2D, weight: number, family: string, cap: number, sample = "0") {
  ctx.font = fontStr(weight, 100, family);
  const m = ctx.measureText(sample);
  const asc = m.actualBoundingBoxAscent || 71;
  return (cap / asc) * 100;
}

function paintCard(cv: HTMLCanvasElement, card: WarpCard, family: string) {
  const w = cv.width;
  const h = cv.height;
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  const k = w / CW;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const meshCanvas = getCachedMeshCanvas(w, h, card.mesh);
  ctx.drawImage(meshCanvas, 0, 0, w, h);

  ctx.setTransform(k, 0, 0, k, 0, 0);

  const topVignette = ctx.createLinearGradient(0, 0, 0, 88);
  topVignette.addColorStop(0, "rgba(4, 6, 12, 0.52)");
  topVignette.addColorStop(1, "rgba(4, 6, 12, 0)");
  ctx.fillStyle = topVignette;
  ctx.fillRect(0, 0, CW, 88);

  const botVignette = ctx.createLinearGradient(0, CH - 102, 0, CH);
  botVignette.addColorStop(0, "rgba(4, 6, 12, 0)");
  botVignette.addColorStop(1, "rgba(4, 6, 12, 0.68)");
  ctx.fillStyle = botVignette;
  ctx.fillRect(0, CH - 102, CW, 102);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(0.5, 0.5, CW - 1, CH - 1, CR);
  ctx.stroke();

  ctx.textBaseline = "alphabetic";
  const white: [number, number, number] = [255, 255, 255];
  const accent = parseColor(card.accent || "#ffffff");

  const lines = (card.title || "").split("\n");
  const planName = lines[0] || "";
  const tierSubtitle = lines[1] || "";

  const planFontPx = sizeForCap(ctx, 700, family, 9.6, "H");
  ctx.font = fontStr(700, planFontPx, family);
  ctx.fillStyle = rgba(white, 0.96);
  ctx.fillText(planName, 18, 33);

  if (tierSubtitle) {
    const tierFontPx = sizeForCap(ctx, 500, family, 6.4, "H");
    ctx.font = fontStr(500, tierFontPx, family);
    ctx.fillStyle = rgba(accent, 0.92);
    ctx.fillText(tierSubtitle, 18, 47);
  }

  if (card.badge) {
    const badgePx = sizeForCap(ctx, 700, family, 5.4, "H");
    ctx.font = fontStr(700, badgePx, family);
    const bw = ctx.measureText(card.badge).width;
    const pillW = bw + 12;
    const pillX = CW - 16 - pillW;
    ctx.fillStyle = "rgba(6, 10, 18, 0.62)";
    ctx.beginPath();
    ctx.roundRect(pillX, 20, pillW, 16, 4);
    ctx.fill();
    ctx.strokeStyle = rgba(accent, 0.8);
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.fillStyle = rgba(white, 0.95);
    ctx.fillText(card.badge, pillX + 6, 30.8);
  }

  if (card.variant === "processor") {
    paintProcessorCenterpiece(ctx, card, accent, white, family, k);
    return;
  }

  const value = card.value || "";
  const isThreeDigits = value.length >= 3;
  const capHeight = isThreeDigits ? 44 : 58;
  const big = sizeForCap(ctx, 700, family, capHeight);
  const unitPx = sizeForCap(ctx, 600, family, isThreeDigits ? 14.5 : 17.5, "G");

  ctx.font = fontStr(700, big, family);
  const vw = ctx.measureText(value).width;
  ctx.font = fontStr(600, unitPx, family);
  const uw = card.unit ? ctx.measureText(card.unit).width + 6 : 0;

  const detail = card.detail || "none";
  const centreX = CW / 2;
  const x0 = centreX - (vw + uw) / 2;
  const baselineY = 176;

  const n0 = parseColor((card.numeral && card.numeral[0]) || "#ffffff");
  const n1 = parseColor((card.numeral && card.numeral[1]) || "#ffffff");
  const grad = ctx.createLinearGradient(x0, baselineY - capHeight, x0 + vw + uw, baselineY);
  grad.addColorStop(0, rgba(n0, 1));
  grad.addColorStop(1, rgba(n1, 1));

  if (detail === "ring") {
    const cx0 = 128;
    const cy0 = 152;
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * Math.PI * 2 - Math.PI / 2;
      const seedLen = 0.5 + 0.5 * Math.sin(i * 12.9898) * Math.sin(i * 4.1414 + 1.3);
      const top = 0.5 + 0.5 * Math.cos(a + Math.PI / 2);
      const len = 3.5 + 4.2 * Math.abs(seedLen) + 1.8 * top;
      const fade = 0.16 + 0.44 * top * top;
      ctx.strokeStyle = rgba(accent, fade);
      ctx.lineWidth = 0.95 + 0.6 * top;
      const r1 = 68;
      ctx.beginPath();
      ctx.moveTo(cx0 + Math.cos(a) * r1, cy0 + Math.sin(a) * r1);
      ctx.lineTo(cx0 + Math.cos(a) * (r1 + len), cy0 + Math.sin(a) * (r1 + len));
      ctx.stroke();
    }
  } else if (detail === "slider") {
    const pct = Math.max(0.05, Math.min(1, card.sliderRatio ?? 0.35));
    const xa = 24;
    const xb = 232;
    const y = 204;
    const kx = xa + 4 + (xb - xa - 8) * pct;
    const lg = ctx.createLinearGradient(xa, 0, xb, 0);
    lg.addColorStop(0, rgba(accent, 0.18));
    lg.addColorStop(Math.max(0.02, (kx - xa) / (xb - xa)), rgba(accent, 0.9));
    lg.addColorStop(1, rgba(white, 0.2));
    ctx.fillStyle = lg;
    ctx.fillRect(xa, y - 0.8, xb - xa, 1.6);
    ctx.save();
    ctx.shadowColor = rgba(accent, 0.95);
    ctx.shadowBlur = 9 * k;
    ctx.fillStyle = rgba(white, 1);
    ctx.beginPath();
    ctx.arc(kx, y, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (detail === "wave") {
    for (let i = 0; i < 52; i++) {
      const x = 36 + i * 3.6;
      const r1 = Math.abs(Math.sin(i * 1.65 + 0.4) * Math.cos(i * 0.49));
      const hh = 1.6 + 6.5 * r1;
      const mark = i === Math.round(51 * (card.sliderRatio ?? 0.5));
      ctx.fillStyle = mark ? rgba(accent, 0.96) : rgba(white, 0.24);
      ctx.fillRect(x, 206 - (mark ? 9 : hh), mark ? 1.6 : 0.95, mark ? 18 : hh * 2);
    }
  } else if (detail === "cross") {
    ctx.fillStyle = rgba(white, 0.2);
    ctx.fillRect(127.6, 66, 0.8, 168);
    ctx.fillRect(22, 152, 212, 0.8);
    const dot = (px: number, py: number) => {
      ctx.fillStyle = rgba(accent, 0.72);
      ctx.beginPath();
      ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx.fill();
    };
    dot(22, 152);
    dot(234, 152);
    dot(128, 66);
    dot(128, 234);
  } else if (detail === "terminal") {
    ctx.strokeStyle = rgba(accent, 0.28);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.roundRect(22, 70, 212, 156, 7);
    ctx.stroke();
    ctx.fillStyle = rgba(accent, 0.14);
    ctx.fillRect(22, 70, 212, 16);
    for (let d = 0; d < 3; d++) {
      ctx.fillStyle = rgba(accent, d === 0 ? 0.75 : 0.32);
      ctx.beginPath();
      ctx.arc(33 + d * 8, 78, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.font = fontStr(600, 10, '"JetBrains Mono", monospace');
    ctx.fillStyle = rgba(accent, 0.72);
    ctx.fillText(">_ bot.start()", 32, 212);
    ctx.fillStyle = rgba(accent, 0.9);
    ctx.fillRect(124, 203.5, 5.5, 9.5);
  } else if (detail === "symbols") {
    ctx.strokeStyle = rgba(accent, 0.22);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(128, 150, 74, -Math.PI * 0.82, -Math.PI * 0.18);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(128, 150, 74, Math.PI * 0.18, Math.PI * 0.82);
    ctx.stroke();
    ctx.font = fontStr(600, 12, '"JetBrains Mono", monospace');
    ctx.fillStyle = rgba(accent, 0.48);
    ctx.fillText("{ }", 26, 94);
    ctx.fillText("</>", 202, 94);
    ctx.fillText("=>", 30, 216);
    ctx.fillText("[ ]", 204, 216);
    ctx.fillStyle = rgba(accent, 0.3);
    ctx.fillRect(62, 208, 132, 1.2);
  } else if (detail === "code") {
    const rows = [
      { x: 26, y: 80, w: 48 },
      { x: 80, y: 80, w: 28 },
      { x: 158, y: 80, w: 72 },
      { x: 34, y: 204, w: 66 },
      { x: 108, y: 204, w: 40 },
      { x: 156, y: 204, w: 58 },
      { x: 52, y: 214, w: 94 },
      { x: 154, y: 214, w: 42 },
    ];
    rows.forEach((r, idx) => {
      ctx.fillStyle = idx % 3 === 0 ? rgba(accent, 0.45) : rgba(white, 0.16);
      ctx.beginPath();
      ctx.roundRect(r.x, r.y, r.w, 3.6, 1.8);
      ctx.fill();
    });
    const nodes: [number, number][] = [
      [30, 122],
      [226, 122],
      [30, 178],
      [226, 178],
    ];
    ctx.strokeStyle = rgba(accent, 0.25);
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(30, 122);
    ctx.lineTo(30, 178);
    ctx.moveTo(226, 122);
    ctx.lineTo(226, 178);
    ctx.stroke();
    nodes.forEach(([nx, ny]) => {
      ctx.fillStyle = rgba(accent, 0.82);
      ctx.beginPath();
      ctx.arc(nx, ny, 2.4, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (detail === "compute") {
    ctx.strokeStyle = rgba(accent, 0.24);
    ctx.lineWidth = 0.85;
    for (let i = 0; i < 6; i++) {
      const y = 92 + i * 24;
      ctx.beginPath();
      ctx.moveTo(18, y);
      ctx.lineTo(44, y);
      ctx.moveTo(212, y);
      ctx.lineTo(238, y);
      ctx.stroke();
      ctx.fillStyle = rgba(accent, i % 2 === 0 ? 0.72 : 0.34);
      ctx.beginPath();
      ctx.arc(44, y, 1.8, 0, Math.PI * 2);
      ctx.arc(212, y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    const barCount = 24;
    for (let i = 0; i < barCount; i++) {
      const bx = 34 + i * 8;
      const bh = 4 + 8 * Math.abs(Math.sin(i * 0.7 + 0.4));
      ctx.fillStyle = i > 17 ? rgba(accent, 0.85) : rgba(white, 0.24);
      ctx.fillRect(bx, 214 - bh, 3.2, bh);
    }
  }

  ctx.save();
  ctx.shadowColor = rgba(n1, 0.34);
  ctx.shadowBlur = 12 * k;
  ctx.font = fontStr(700, big, family);
  ctx.fillStyle = grad;
  ctx.fillText(value, x0, baselineY);
  if (card.unit) {
    ctx.font = fontStr(600, unitPx, family);
    ctx.fillStyle = rgba(n1, 0.94);
    ctx.fillText(card.unit, x0 + vw + 6, baselineY - capHeight + unitPx * 0.9);
  }
  ctx.restore();

  ctx.fillStyle = rgba(white, 0.14);
  ctx.fillRect(18, 250, CW - 36, 0.8);

  if (card.footer) {
    const pricePx = sizeForCap(ctx, 700, family, 17.5, "0");
    ctx.font = fontStr(700, pricePx, family);
    ctx.fillStyle = rgba(white, 0.98);
    ctx.fillText(card.footer, 18, 282);
  }

  if (card.footerMeta) {
    const metaPx = sizeForCap(ctx, 400, family, 6.6, "H");
    ctx.font = fontStr(400, metaPx, family);
    ctx.fillStyle = rgba(white, 0.72);
    ctx.fillText(card.footerMeta, 18, 299);
  }
}

function paintProcessorCenterpiece(
  ctx: CanvasRenderingContext2D,
  card: WarpCard,
  accent: [number, number, number],
  white: [number, number, number],
  family: string,
  k: number
) {
  const brand = card.processorBrand || "intel";
  const cx = CW / 2;
  const cy = 152;

  ctx.save();
  const traceOffsets = [-34, -20, -6, 8, 22, 36];
  for (let i = 0; i < traceOffsets.length; i++) {
    const off = traceOffsets[i];
    const alpha = i === 2 || i === 3 ? 0.56 : 0.24;
    ctx.strokeStyle = rgba(accent, alpha);
    ctx.lineWidth = i === 2 || i === 3 ? 1.2 : 0.8;

    ctx.beginPath();
    ctx.moveTo(cx - 50, cy + off);
    ctx.lineTo(cx - 82, cy + off);
    ctx.lineTo(cx - 96, cy + off + (off < 0 ? -12 : 12));
    ctx.lineTo(14, cy + off + (off < 0 ? -12 : 12));
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + 50, cy + off);
    ctx.lineTo(cx + 82, cy + off);
    ctx.lineTo(cx + 96, cy + off + (off < 0 ? -12 : 12));
    ctx.lineTo(CW - 14, cy + off + (off < 0 ? -12 : 12));
    ctx.stroke();

    ctx.fillStyle = rgba(accent, alpha + 0.2);
    ctx.beginPath();
    ctx.arc(cx - 82, cy + off, 1.7, 0, Math.PI * 2);
    ctx.arc(cx + 82, cy + off, 1.7, 0, Math.PI * 2);
    ctx.fill();
  }

  [-24, -8, 8, 24].forEach((off, idx) => {
    ctx.strokeStyle = rgba(accent, idx === 1 || idx === 2 ? 0.42 : 0.2);
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(cx + off, cy - 50);
    ctx.lineTo(cx + off, 66);
    ctx.moveTo(cx + off, cy + 50);
    ctx.lineTo(cx + off, 234);
    ctx.stroke();
  });

  const halo = ctx.createRadialGradient(cx, cy, 18, cx, cy, 86);
  halo.addColorStop(0, rgba(accent, 0.52));
  halo.addColorStop(0.55, rgba(accent, 0.16));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, 86, 0, Math.PI * 2);
  ctx.fill();

  const subW = brand === "intel" ? 104 : 112;
  const subH = brand === "intel" ? 116 : 112;
  const subX = cx - subW / 2;
  const subY = cy - subH / 2;

  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
  ctx.shadowBlur = 18 * k;
  ctx.shadowOffsetY = 6 * k;
  ctx.fillStyle = "#0a0d14";
  ctx.beginPath();
  ctx.roundRect(subX, subY, subW, subH, 10);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = rgba(accent, 0.78);
  ctx.lineWidth = 1.35;
  ctx.beginPath();
  ctx.roundRect(subX, subY, subW, subH, 10);
  ctx.stroke();

  ctx.fillStyle = brand === "amd-ryzen" ? "rgba(251, 146, 60, 0.7)" : "rgba(215, 224, 240, 0.55)";
  for (let i = 0; i < 6; i++) {
    const px = subX + 16 + i * ((subW - 32) / 5);
    ctx.fillRect(px - 2, subY + 4, 4, 2.2);
    ctx.fillRect(px - 2, subY + subH - 6.2, 4, 2.2);
  }

  ctx.fillStyle = rgba(accent, 0.95);
  ctx.beginPath();
  ctx.moveTo(subX + 6, subY + subH - 6);
  ctx.lineTo(subX + 14, subY + subH - 6);
  ctx.lineTo(subX + 6, subY + subH - 14);
  ctx.closePath();
  ctx.fill();

  const ihsW = brand === "intel" ? 78 : 84;
  const ihsH = brand === "intel" ? 88 : 84;
  const ihsX = cx - ihsW / 2;
  const ihsY = cy - ihsH / 2;

  const metalGrad = ctx.createLinearGradient(ihsX, ihsY, ihsX + ihsW, ihsY + ihsH);
  if (brand === "intel") {
    metalGrad.addColorStop(0, "#4b5568");
    metalGrad.addColorStop(0.28, "#b6c5dc");
    metalGrad.addColorStop(0.52, "#63738b");
    metalGrad.addColorStop(0.78, "#9fb6d8");
    metalGrad.addColorStop(1, "#2a3548");
  } else if (brand === "amd") {
    metalGrad.addColorStop(0, "#3d3338");
    metalGrad.addColorStop(0.3, "#8b7f86");
    metalGrad.addColorStop(0.52, "#40373c");
    metalGrad.addColorStop(0.78, "#7c6b72");
    metalGrad.addColorStop(1, "#1f181c");
  } else {
    metalGrad.addColorStop(0, "#4b3526");
    metalGrad.addColorStop(0.28, "#c98b5b");
    metalGrad.addColorStop(0.5, "#3f2e25");
    metalGrad.addColorStop(0.76, "#b57242");
    metalGrad.addColorStop(1, "#1e140e");
  }

  ctx.save();
  ctx.shadowColor = rgba(accent, 0.36);
  ctx.shadowBlur = 14 * k;
  ctx.fillStyle = metalGrad;
  ctx.beginPath();
  ctx.roundRect(ihsX, ihsY, ihsW, ihsH, brand === "amd-ryzen" ? 12 : 8);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(ihsX, ihsY, ihsW, ihsH, brand === "amd-ryzen" ? 12 : 8);
  ctx.clip();
  for (let y = ihsY; y < ihsY + ihsH; y += 2.2) {
    ctx.fillStyle = y % 4.4 < 2.2 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)";
    ctx.fillRect(ihsX, y, ihsW, 1);
  }
  const sheen = ctx.createLinearGradient(ihsX - 10, ihsY, ihsX + ihsW + 10, ihsY + ihsH);
  sheen.addColorStop(0, "rgba(255,255,255,0)");
  sheen.addColorStop(0.42, "rgba(255,255,255,0.22)");
  sheen.addColorStop(0.52, "rgba(255,255,255,0.04)");
  sheen.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(ihsX, ihsY, ihsW, ihsH);
  ctx.restore();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.32)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(ihsX + 0.5, ihsY + 0.5, ihsW - 1, ihsH - 1, brand === "amd-ryzen" ? 11.5 : 7.5);
  ctx.stroke();

  ctx.strokeStyle = rgba(accent, 0.45);
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.roundRect(ihsX + 8, ihsY + 8, ihsW - 16, ihsH - 16, 4);
  ctx.stroke();

  const engravedLabel =
    brand === "intel" ? "INTEL" : brand === "amd" ? "AMD" : "RYZEN";
  const labelPx = sizeForCap(ctx, 800, family, 11.5, "H");
  ctx.font = fontStr(800, labelPx, family);
  const tw = ctx.measureText(engravedLabel).width;
  ctx.fillStyle = "rgba(7, 10, 16, 0.55)";
  ctx.fillText(engravedLabel, cx - tw / 2, cy + 5.2);
  ctx.fillStyle = rgba(white, 0.94);
  ctx.fillText(engravedLabel, cx - tw / 2, cy + 4.4);

  const subTag = brand === "amd-ryzen" ? "AMD SERIES" : "VPS PLATFORM";
  const subPx = sizeForCap(ctx, 600, family, 4.6, "H");
  ctx.font = fontStr(600, subPx, family);
  const sw = ctx.measureText(subTag).width;
  ctx.fillStyle = rgba(accent, 0.92);
  ctx.fillText(subTag, cx - sw / 2, cy + 16);

  ctx.restore();

  ctx.fillStyle = rgba(white, 0.14);
  ctx.fillRect(18, 246, CW - 36, 0.8);

  if (card.footerMeta) {
    const metaPx = sizeForCap(ctx, 500, family, 6.8, "H");
    ctx.font = fontStr(500, metaPx, family);
    ctx.fillStyle = rgba(white, 0.72);
    ctx.fillText(card.footerMeta, 18, 267);
  }

  if (card.footer) {
    const pricePx = sizeForCap(ctx, 700, family, 20.5, "0");
    ctx.font = fontStr(700, pricePx, family);
    ctx.fillStyle = rgba(white, 0.98);
    ctx.fillText(card.footer, 18, 297);
  }
}

function glowShape(pose: Pose): [number, number, number] {
  const [px, pz, ps] = pose;
  const c = Math.cos(ps);
  const sn = Math.sin(ps);
  if (c <= 0.02) return [0, 1, 0];
  const A = px;
  const B = FOCAL + pz;
  const tNear = B - 0.5 * CW * Math.abs(sn);
  let m = 0;
  let mx = 0;
  let mxx = 0;
  for (let u = -360; u <= 360; u += 3) {
    const h = Math.exp(-((Math.abs(u - 9) / 138) ** 4));
    if (h < 0.003) continue;
    const k = u / 1.8 / FOCAL;
    const den = sn * k - c;
    if (Math.abs(den) < 1e-4) continue;
    const s = (A - B * k) / den;
    const t = B + s * sn;
    if (t < 4) continue;
    if ((u / 1.8 / FOCAL) * t * sn - t * c >= 0) continue;
    const dsdk = (B * c - A * sn) / (den * den);
    const soft = Math.min(Math.abs(dsdk / FOCAL) * 2.2, 40) + 0.5;
    const cov = Math.max(0, Math.min(1, (CW * 0.5 - Math.abs(s)) / soft + 0.5));
    if (cov <= 0) continue;
    const near = Math.min(1, FOCAL / t);
    const rel = Math.exp(-((Math.max(t - tNear, 0) / 36) ** 1.5));
    const w = cov * near * near * rel * c * h;
    m += w;
    mx += w * u;
    mxx += w * u * u;
  }
  if (m < 0.5) return [0, 1, 0];
  const mu = mx / m;
  const sd = Math.sqrt(Math.max(1, mxx / m - mu * mu));
  const r = Math.max(6, sd / 0.581);
  return [mu, r, (m * 3) / (1.813 * r)];
}

const VERT = `#version 300 es
in vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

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

vec4 glowAt(vec2 pu, float halfH, int base){
  vec4 sum = vec4(0.0);
  float gH = min(halfH, 272.0);
  float dy = min(abs((gH - 12.0) - pu.y), abs(pu.y + (gH - 12.0)));
  if (dy > 44.0) return sum;
  for (int i = 0; i < 4; i++){
    vec3 sh = uGlowShape[base + i];
    if (sh.z <= 0.0) continue;
    float E = exp(-pow(abs(pu.x - sh.x) / sh.y, 4.0));
    if (E < 0.002) continue;
    float v = exp(-pow(dy / (19.5 * (0.45 + 0.55 * sqrt(E))), 3.0));
    float w = sh.z * E * v;
    sum += vec4(uGlowCol[base + i] * w, w);
  }
  return sum;
}

vec3 stage(vec2 pu, float halfH, int base){
  vec4 g = glowAt(pu, halfH, base);
  if (g.a <= 0.0) return uBg;
  float I = clamp(g.a, 0.0, 1.0);
  // Adaptive blend: works seamlessly on both dark charcoal stages and light stages
  float lum = dot(uBg, vec3(0.299, 0.587, 0.114));
  vec3 target = g.rgb / g.a;
  if (lum < 0.35) {
    return clamp(uBg + (target - uBg) * (0.44 * pow(I, 1.15)), 0.0, 1.0);
  }
  vec3 drop = uBg - target;
  return uBg - drop * pow(vec3(I), vec3(0.8, 1.6, 1.0));
}

vec3 render(vec2 pu, float halfH, int base){
  float au = min(abs(pu.x), 360.0);
  float px = 1.0 / uUnit;
  vec3 bg = stage(pu, halfH, base);
  if (au < 236.0 || uWarp <= 0.0) {
    vec4 c = scene(pu, px, px, base);
    return c.rgb + (1.0 - c.a) * bg;
  }
  float e = 0.064 * uWarp * smoothstep(275.0, 360.0, au);
  float S0 = lensS(au);
  float sg = pu.x < 0.0 ? -1.0 : 1.0;
  float blur = 1.0 + 30.0 * pow(smoothstep(240.0, 340.0, au), 1.5) * uWarp;
  float fyb = 1.0 + 15.0 * smoothstep(280.0, 352.0, au) * uWarp;
  float gain = 1.0 + 0.17 * smoothstep(285.0, 350.0, au) * uWarp;
  vec3 acc;
  for (int ch = 0; ch < 3; ch++){
    float off = uWarp * (ch == 0 ? -20.92 : (ch == 1 ? 0.0 : 11.91));
    float h = lensH(au) + off * smoothstep(289.8, 344.9, au);
    float h0 = lensH(au - 0.5) + off * smoothstep(289.8, 344.9, au - 0.5);
    float h1 = lensH(au + 0.5) + off * smoothstep(289.8, 344.9, au + 0.5);
    float fx = px * max(abs(h1 - h0), 0.02) * blur;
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
  vec3 col = render(pu, halfH, 0);
  if (uMix > 0.0) col = mix(col, render(pu, halfH, 4), uMix);
  outColor = vec4(col, 1.0);
}`;

interface GLState {
  gl: WebGL2RenderingContext;
  prog: WebGLProgram;
  vs: WebGLShader;
  fs: WebGLShader;
  buf: WebGLBuffer;
  tex: WebGLTexture;
  loc: Record<string, WebGLUniformLocation | null>;
  layers: number;
  texW: number;
}

function createGL(canvas: HTMLCanvasElement): GLState | null {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const sh = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  };

  const vs = sh(gl.VERTEX_SHADER, VERT);
  const fs = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const prog = gl.createProgram();
  if (!prog) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.bindAttribLocation(prog, 0, "aPos");
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  const buf = gl.createBuffer();
  const tex = gl.createTexture();
  if (!buf || !tex) {
    if (buf) gl.deleteBuffer(buf);
    if (tex) gl.deleteTexture(tex);
    gl.deleteProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const loc: Record<string, WebGLUniformLocation | null> = {};
  for (const n of ["uTex", "uRes", "uUnit", "uPose", "uGlowCol", "uGlowShape", "uBg", "uWarp", "uMix"]) {
    loc[n] = gl.getUniformLocation(prog, n);
  }
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  (tex as unknown as { aniso: unknown }).aniso = aniso;

  return { gl, prog, vs, fs, buf, tex, loc, layers: 0, texW: 0 };
}

function disposeGL(st: GLState) {
  const { gl } = st;
  gl.deleteTexture(st.tex);
  gl.deleteBuffer(st.buf);
  gl.deleteProgram(st.prog);
  gl.deleteShader(st.vs);
  gl.deleteShader(st.fs);
}

function uploadCards(st: GLState, canvases: HTMLCanvasElement[]) {
  if (!canvases.length) return;
  const { gl, tex } = st;
  const w = canvases[0].width;
  const h = canvases[0].height;
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
  if (st.layers !== canvases.length || st.texW !== w) {
    gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA8, w, h, canvases.length, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  }
  canvases.forEach((cv, i) => {
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, cv);
  });
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const an = (tex as unknown as { aniso: { TEXTURE_MAX_ANISOTROPY_EXT: number } | null }).aniso;
  if (an) gl.texParameterf(gl.TEXTURE_2D_ARRAY, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  st.layers = canvases.length;
  st.texW = w;
}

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
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const gH = Math.min(h / 2 / unit, 272);
  for (const p of poses) {
    if (p.layer < 0) continue;
    const [mu, r, amp] = glowShape(p.pose);
    const a = Math.min(1, amp) * 0.42;
    if (a < 0.01) continue;
    const rx = r * 1.35 * unit;
    const col = glows[p.layer] || [127, 208, 240];
    const rgb = `${col[0]}, ${col[1]}, ${col[2]}`;
    for (const yy of [h / 2 - (gH - 12) * unit, h / 2 + (gH - 12) * unit]) {
      ctx.save();
      ctx.translate(w / 2 + mu * unit, yy);
      ctx.scale(1, (20 * unit) / rx);
      const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      rg.addColorStop(0, `rgba(${rgb}, ${a})`);
      rg.addColorStop(0.55, `rgba(${rgb}, ${a * 0.5})`);
      rg.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = rg;
      ctx.fillRect(-rx, -rx, rx * 2, rx * 2);
      ctx.restore();
    }
  }

  const proj = (X: number, Zb: number, Y: number) => {
    const D = FOCAL + Zb;
    return [w / 2 + ((X * FOCAL) / D) * unit, h / 2 - ((Y * FOCAL) / D) * unit];
  };
  const items = poses
    .filter((p) => p.layer >= 0)
    .map((p) => ({ ...p, depth: p.pose[1] }))
    .sort((a, b) => b.depth - a.depth);
  const strips = 32;
  const eps = 1.5 / Math.max(unit, 0.25);
  const half = CW / 2;
  const edgeY = (sv: number) => {
    const dx = Math.abs(sv) - (half - CR);
    if (dx <= 0) return CH / 2;
    return CH / 2 - CR + Math.sqrt(Math.max(0, CR * CR - Math.min(dx, CR) ** 2));
  };
  for (const it of items) {
    const [cx, zb, psi] = it.pose;
    const cv = canvases[it.layer];
    if (!cv) continue;
    const tpu = cv.width / CW;
    const cs = Math.cos(psi);
    const sn = Math.sin(psi);
    const at = (sv: number, y: number) => proj(cx + sv * cs, zb + sv * sn, y);
    for (let i = 0; i < strips; i++) {
      const s0 = -half + (CW * i) / strips - (i > 0 ? eps : 0);
      const s1 = -half + (CW * (i + 1)) / strips + (i < strips - 1 ? eps : 0);
      if (FOCAL + zb + s0 * sn < 10 || FOCAL + zb + s1 * sn < 10) continue;
      const n = Math.abs(s0) > half - CR - 1 || Math.abs(s1) > half - CR - 1 ? 6 : 1;
      ctx.save();
      ctx.beginPath();
      for (let k = 0; k <= n; k++) {
        const sv = Math.max(-half, Math.min(half, s0 + ((s1 - s0) * k) / n));
        const pt = at(sv, edgeY(sv));
        if (k === 0) ctx.moveTo(pt[0], pt[1]);
        else ctx.lineTo(pt[0], pt[1]);
      }
      for (let k = n; k >= 0; k--) {
        const sv = Math.max(-half, Math.min(half, s0 + ((s1 - s0) * k) / n));
        const pt = at(sv, -edgeY(sv));
        ctx.lineTo(pt[0], pt[1]);
      }
      ctx.closePath();
      ctx.clip();
      const sm = (s0 + s1) / 2;
      const tl = at(s0, CH / 2);
      const tr = at(s1, CH / 2);
      const mt = at(sm, CH / 2);
      const mb = at(sm, -CH / 2);
      const sx0 = (s0 + half) * tpu;
      const sw = (s1 - s0) * tpu;
      const ov = 1.025;
      const a = (tr[0] - tl[0]) / sw;
      const b = (tr[1] - tl[1]) / sw;
      const c = ((mb[0] - mt[0]) / cv.height) * ov;
      const d = ((mb[1] - mt[1]) / cv.height) * ov;
      const smx = (sm + half) * tpu;
      const ox = (mt[0] + mb[0]) / 2 - a * smx - c * (cv.height / 2);
      const oy = (mt[1] + mb[1]) / 2 - b * smx - d * (cv.height / 2);
      ctx.setTransform(a, b, c, d, ox, oy);
      const x0 = Math.max(0, sx0 - 1);
      const x1 = Math.min(cv.width, sx0 + sw + 1);
      ctx.drawImage(cv, x0, 0, x1 - x0, cv.height, x0, 0, x1 - x0, cv.height);
      ctx.restore();
    }
  }
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return reduced;
}

const mod = (a: number, n: number) => ((a % n) + n) % n;

interface Live {
  P: number;
  from: number;
  to: number;
  t0: number;
  n: number;
  v: number;
  mode: "rest" | "spin" | "drag" | "spring" | "fade";
  nextAuto: number;
  autoPending: boolean;
  fadeFrom: number;
  fadeT0: number;
  dragX: number;
  dragP: number;
  downX: number;
  moved: boolean;
  lastT: number;
  visible: boolean;
  hiddenAt: number;
  hasEntered: boolean;
}

type RenderMode = "webgl" | "canvas2d" | "html";

export function WarpCarousel({
  cards = WARP_CAROUSEL_CARDS,
  index,
  defaultIndex = 0,
  onIndexChange,
  autoplay = false,
  entranceAnimation = true,
  interval = 3.6667,
  step = 1,
  background = "#0b0c0f",
  glow,
  warp = 1,
  font = DEFAULT_FONT,
  seconds,
  ariaLabel = "Hosting plans 3D carousel",
  className,
  style,
}: WarpCarouselProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const glCanvasRef = React.useRef<HTMLCanvasElement>(null);
  const fallbackCanvasRef = React.useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const [renderMode, setRenderMode] = React.useState<RenderMode>("webgl");

  const list = React.useMemo(() => {
    const src = cards && cards.length ? cards : [];
    if (!src.length) return [];
    if (src.length >= 3) return src;
    const out: WarpCard[] = [];
    while (out.length < 3) out.push(...src);
    return out;
  }, [cards]);
  const realCount = cards && cards.length ? cards.length : 1;
  const N = Math.max(1, list.length);
  const stepN = Math.max(1, Math.round(step));
  const gap = Math.max(0.5, interval);

  const controlled = index !== undefined;
  const [inner, setInner] = React.useState(defaultIndex);
  const current = controlled ? mod(index as number, realCount) : mod(inner, realCount);
  const startIdx = React.useRef(current).current;

  const live = React.useRef<Live>({
    P: current,
    from: current,
    to: current,
    t0: 0,
    n: MANUAL_SPIN_FRAMES,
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
    hasEntered: false,
  });

  const propsRef = React.useRef({
    onIndexChange,
    controlled,
    autoplay,
    entranceAnimation,
    gap,
    stepN,
    seconds,
    reduced,
    realCount,
  });
  propsRef.current = {
    onIndexChange,
    controlled,
    autoplay,
    entranceAnimation,
    gap,
    stepN,
    seconds,
    reduced,
    realCount,
  };

  const renderCfgRef = React.useRef({
    list,
    N,
    background,
    glow,
    warp,
    font,
  });
  renderCfgRef.current = { list, N, background, glow, warp, font };

  const handles = React.useRef<{
    kick: () => void;
    draw: () => void;
    refreshTextures: () => void;
  }>({
    kick: () => {},
    draw: () => {},
    refreshTextures: () => {},
  });

  const lastIndex = React.useRef(current);

  const request = React.useCallback((next: number) => {
    const p = propsRef.current;
    const wrapped = mod(next, p.realCount);
    if (p.onIndexChange) p.onIndexChange(wrapped);
    if (!p.controlled) setInner(wrapped);
  }, []);

  React.useEffect(() => {
    const L = live.current;
    const prev = lastIndex.current;
    lastIndex.current = current;
    if (prev === current) return;

    const now = performance.now() / 1000;
    const fromAuto = L.autoPending;
    L.autoPending = false;
    const drift = propsRef.current.autoplay ? DRIFT : 0;
    const cycles = Math.round((L.P - drift - current) / realCount);
    const targetPos = current + cycles * realCount;
    const delta = targetPos - Math.round(L.P - drift);

    if (propsRef.current.reduced) {
      L.fadeFrom = L.P;
      L.P = targetPos;
      L.to = targetPos;
      L.mode = "fade";
      L.fadeT0 = now;
    } else if (L.mode !== "spring") {
      L.from = L.P;
      L.to = targetPos + drift;
      L.t0 = now;
      L.n = fromAuto ? propsRef.current.gap * 30 : Math.min(34, MANUAL_SPIN_FRAMES + Math.min(4, Math.max(0, Math.abs(delta) - 1)) * 3);
      L.mode = "spin";
    }
    if (!fromAuto) L.nextAuto = now + propsRef.current.gap;
    handles.current.kick();
  }, [current, realCount]);

  React.useEffect(() => {
    const wrap = wrapRef.current;
    const glCanvas = glCanvasRef.current;
    const fbCanvas = fallbackCanvasRef.current;
    if (!wrap || !glCanvas || !fbCanvas) return;

    let gls: GLState | null = createGL(glCanvas);
    let ctx2d: CanvasRenderingContext2D | null = null;
    if (gls) {
      setRenderMode("webgl");
    } else {
      ctx2d = fbCanvas.getContext("2d");
      setRenderMode(ctx2d ? "canvas2d" : "html");
    }

    let cardCanvases: HTMLCanvasElement[] = [];
    let texW = 0;
    let raf = 0;
    let disposed = false;
    let W = 0;
    let H = 0;
    let unit = 1;

    const getPalette = () => {
      const cfg = renderCfgRef.current;
      const bg = parseColor(cfg.background, [11, 12, 15]);
      const glowOverride = cfg.glow ? parseColor(cfg.glow) : null;
      const glowCols = cfg.list.map((c) =>
        glowOverride ? glowOverride : parseColor(c.glow || "#7fd0f0")
      );
      return { bg, glowCols };
    };

    let palette = getPalette();

    const paintAll = (w: number) => {
      const cfg = renderCfgRef.current;
      if (!cfg.list.length) return;
      const h = Math.round((w * CH) / CW);
      cardCanvases = cfg.list.map((card, i) => {
        const existing = cardCanvases[i];
        const cv = existing && existing.width === w && existing.height === h ? existing : document.createElement("canvas");
        cv.width = w;
        cv.height = h;
        paintCard(cv, card, cfg.font);
        return cv;
      });
      texW = w;
      palette = getPalette();
      if (gls) uploadCards(gls, cardCanvases);
    };

    const getAdaptiveDpr = (cssWidth: number) => {
      const raw = window.devicePixelRatio || 1;
      const lowPower =
        cssWidth < 640 ||
        (typeof navigator !== "undefined" &&
          typeof navigator.hardwareConcurrency === "number" &&
          navigator.hardwareConcurrency <= 4);
      return Math.min(raw, lowPower ? 1.5 : 2);
    };

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      const dpr = getAdaptiveDpr(r.width);
      W = Math.max(2, Math.round(r.width * dpr));
      H = Math.max(2, Math.round(r.height * dpr));
      const targetCanvas = gls ? glCanvas : fbCanvas;
      if (targetCanvas.width !== W) targetCanvas.width = W;
      if (targetCanvas.height !== H) targetCanvas.height = H;
      unit = Math.min(W / 720, H / 410);
      const want = Math.min(768, Math.max(256, Math.round(CW * unit * 1.15)));
      if (want !== texW) paintAll(want);
    };

    const poseSet = (P: number) => {
      const nCards = renderCfgRef.current.N;
      const ids = Array.from({ length: nCards }, (_, c) => ({
        c,
        q: mod(c - P + nCards / 2, nCards) - nCards / 2,
      }))
        .sort((a, b) => Math.abs(a.q) - Math.abs(b.q))
        .slice(0, 4);
      return ids.map(({ c, q }) =>
        Math.abs(q) > 2.05
          ? { pose: [0, 0, 0] as Pose, layer: -1 }
          : { pose: poseAt(q), layer: c }
      );
    };

    const L = live.current;
    const progressAt = (now: number) => {
      const p = propsRef.current;
      if (p.seconds !== undefined) {
        if (p.reduced) {
          const k = p.seconds < LEAD ? 0 : Math.floor((p.seconds - LEAD) / p.gap) + 1;
          return { P: startIdx + k * p.stepN, Pb: 0, mix: 0 };
        }
        return { P: autoplayProgress(p.seconds, startIdx, p.stepN, p.gap), Pb: 0, mix: 0 };
      }
      if (L.mode === "spin") {
        const f = (now - L.t0) * 30;
        L.P = L.from + (L.to - L.from) * spinN(f, L.n);
        if (f >= L.n) {
          L.P = L.to;
          L.mode = "rest";
        }
      } else if (L.mode === "spring") {
        const dt = Math.min(0.034, Math.max(0, now - L.lastT));
        L.lastT = now;
        const sub = 4;
        for (let i = 0; i < sub; i++) {
          const acc = -72 * (L.P - L.to) - 14.5 * L.v;
          L.v += (acc * dt) / sub;
          L.P += (L.v * dt) / sub;
        }
        if (Math.abs(L.P - L.to) < 4e-4 && Math.abs(L.v) < 3e-3) {
          L.P = L.to;
          L.v = 0;
          L.mode = "rest";
        }
      } else if (L.mode === "fade") {
        const m = Math.min(1, (now - L.fadeT0) / 0.36);
        if (m >= 1) L.mode = "rest";
        return { P: L.P, Pb: L.fadeFrom, mix: 1 - m * m * (3 - 2 * m) };
      }
      return { P: L.P, Pb: 0, mix: 0 };
    };

    const poseArr = new Float32Array(32);
    const glowArr = new Float32Array(24);
    const shapeArr = new Float32Array(24);

    const fill = (set: { pose: Pose; layer: number }[], off: number) => {
      for (let i = 0; i < 4; i++) {
        const j = off + i;
        const s = set[i];
        if (!s || s.layer < 0) {
          poseArr[j * 4] = 0;
          poseArr[j * 4 + 1] = 0;
          poseArr[j * 4 + 2] = 0;
          poseArr[j * 4 + 3] = -1;
          glowArr[j * 3] = 0;
          glowArr[j * 3 + 1] = 0;
          glowArr[j * 3 + 2] = 0;
          shapeArr[j * 3] = 0;
          shapeArr[j * 3 + 1] = 1;
          shapeArr[j * 3 + 2] = 0;
          continue;
        }
        poseArr[j * 4] = s.pose[0];
        poseArr[j * 4 + 1] = s.pose[1];
        poseArr[j * 4 + 2] = s.pose[2];
        poseArr[j * 4 + 3] = s.layer;
        const gc = palette.glowCols[s.layer] ? palette.glowCols[s.layer] : [127, 208, 240];
        glowArr[j * 3] = gc[0] / 255;
        glowArr[j * 3 + 1] = gc[1] / 255;
        glowArr[j * 3 + 2] = gc[2] / 255;
        const gs = glowShape(s.pose);
        shapeArr[j * 3] = gs[0];
        shapeArr[j * 3 + 1] = gs[1];
        shapeArr[j * 3 + 2] = gs[2];
      }
    };

    const draw = (now: number) => {
      if (disposed || W < 2 || H < 2 || !cardCanvases.length) return;
      const { P, Pb, mix } = progressAt(now);
      const setA = poseSet(P);
      const { bg, glowCols } = palette;
      const cfg = renderCfgRef.current;

      if (gls) {
        const { gl, prog, loc } = gls;
        gl.viewport(0, 0, W, H);
        gl.useProgram(prog);
        fill(setA, 0);
        if (mix > 0) fill(poseSet(Pb), 4);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, gls.tex);
        gl.uniform1i(loc.uTex, 0);
        gl.uniform2f(loc.uRes, W, H);
        gl.uniform1f(loc.uUnit, unit);
        gl.uniform4fv(loc.uPose, poseArr);
        gl.uniform3fv(loc.uGlowCol, glowArr);
        gl.uniform3fv(loc.uGlowShape, shapeArr);
        gl.uniform3f(loc.uBg, bg[0] / 255, bg[1] / 255, bg[2] / 255);
        gl.uniform1f(loc.uWarp, Math.max(0, Math.min(1, cfg.warp)));
        gl.uniform1f(loc.uMix, mix);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else if (ctx2d) {
        const css = `rgb(${bg[0]}, ${bg[1]}, ${bg[2]})`;
        drawFallback(ctx2d, W, H, unit, setA, cardCanvases, css, glowCols);
        if (mix > 0) {
          ctx2d.globalAlpha = mix;
          drawFallback(ctx2d, W, H, unit, poseSet(Pb), cardCanvases, css, glowCols);
          ctx2d.globalAlpha = 1;
        }
      }
    };

    const loop = () => {
      raf = 0;
      if (disposed || !L.visible) return;
      const now = performance.now() / 1000;
      const p = propsRef.current;
      if (p.seconds === undefined && p.autoplay && L.mode !== "drag" && L.mode !== "spring" && now >= L.nextAuto) {
        L.nextAuto = Math.max(L.nextAuto + p.gap, now + p.gap * 0.5);
        L.autoPending = true;
        request(lastIndex.current + p.stepN);
      }
      draw(now);
      const busy = p.seconds === undefined && (L.mode !== "rest" || p.autoplay);
      if (busy) raf = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!raf && !disposed && L.visible) raf = requestAnimationFrame(loop);
    };

    const refreshTextures = () => {
      if (disposed) return;
      palette = getPalette();
      if (texW > 0) {
        paintAll(texW);
      } else {
        resize();
      }
      draw(performance.now() / 1000);
    };

    handles.current = {
      kick,
      draw: () => draw(performance.now() / 1000),
      refreshTextures,
    };

    const t0 = performance.now() / 1000;
    if (propsRef.current.autoplay && !propsRef.current.reduced && propsRef.current.seconds === undefined) {
      L.from = current - propsRef.current.stepN + DRIFT;
      L.to = current + DRIFT;
      L.t0 = t0 - REST_PHASE / 30;
      L.n = STEP_FRAMES;
      L.mode = "spin";
      L.P = L.from + (L.to - L.from) * spin(REST_PHASE);
      L.nextAuto = t0 + LEAD;
    } else {
      L.P = current;
      L.to = current;
      L.mode = "rest";
      L.nextAuto = Infinity;
    }

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now() / 1000);
    });
    ro.observe(wrap);

    const setVisible = (vis: boolean) => {
      const now = performance.now() / 1000;
      if (vis === L.visible) return;
      if (!vis) {
        L.hiddenAt = now;
      } else {
        const dt = now - L.hiddenAt;
        L.t0 += dt;
        L.fadeT0 += dt;
        L.nextAuto += dt;
        L.lastT = now;
      }
      L.visible = vis;
      if (vis) kick();
    };

    let inView = false;
    const io = new IntersectionObserver(
      (ents) => {
        inView = ents.some((e) => e.isIntersecting);
        if (
          inView &&
          !L.hasEntered &&
          propsRef.current.entranceAnimation &&
          !propsRef.current.reduced &&
          !propsRef.current.autoplay &&
          propsRef.current.seconds === undefined &&
          L.mode === "rest"
        ) {
          L.hasEntered = true;
          const now = performance.now() / 1000;
          L.from = L.P - 0.52;
          L.to = L.P;
          L.t0 = now;
          L.n = 24;
          L.mode = "spin";
        }
        setVisible(inView && document.visibilityState === "visible");
        if (inView) kick();
      },
      { threshold: 0.08 }
    );
    io.observe(wrap);

    const onVis = () => setVisible(inView && document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);

    let lost = false;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      if (!lost) return;
      lost = false;
      gls = createGL(glCanvas);
      if (gls) {
        setRenderMode("webgl");
        texW = 0;
        resize();
        kick();
      } else {
        ctx2d = fbCanvas.getContext("2d");
        setRenderMode(ctx2d ? "canvas2d" : "html");
        resize();
        draw(performance.now() / 1000);
      }
    };
    glCanvas.addEventListener("webglcontextlost", onLost);
    glCanvas.addEventListener("webglcontextrestored", onRestored);

    const fonts = (document as unknown as { fonts?: FontFaceSet }).fonts;
    const repaint = () => {
      if (disposed) return;
      texW = 0;
      resize();
      draw(performance.now() / 1000);
    };
    fonts?.addEventListener?.("loadingdone", repaint);

    draw(t0);
    kick();

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      glCanvas.removeEventListener("webglcontextlost", onLost);
      glCanvas.removeEventListener("webglcontextrestored", onRestored);
      fonts?.removeEventListener?.("loadingdone", repaint);
      if (gls) {
        disposeGL(gls);
        gls = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    handles.current.refreshTextures();
  }, [list, background, glow, warp, font]);

  React.useEffect(() => {
    if (seconds !== undefined) handles.current.draw();
    else handles.current.kick();
  }, [seconds, autoplay, reduced]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (seconds !== undefined || e.button > 0) return;
    const L = live.current;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    L.mode = "drag";
    L.dragX = e.clientX;
    L.downX = e.clientX;
    L.dragP = L.P;
    L.v = 0;
    L.moved = false;
    L.lastT = performance.now() / 1000;
    handles.current.kick();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const L = live.current;
    if (L.mode !== "drag") return;
    const r = wrapRef.current!.getBoundingClientRect();
    const unitCss = Math.min(r.width / 720, r.height / 410);
    const now = performance.now() / 1000;
    const P = L.dragP - (e.clientX - L.dragX) / (Math.max(0.25, unitCss) * 290);
    const dt = Math.max(1 / 240, now - L.lastT);
    L.v = 0.6 * L.v + 0.4 * ((P - L.P) / dt);
    L.P = P;
    L.lastT = now;
    if (Math.abs(e.clientX - L.downX) > 5) L.moved = true;
    handles.current.draw();
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const L = live.current;
    if (L.mode !== "drag") return;
    const now = performance.now() / 1000;
    L.nextAuto = now + gap;
    if (!L.moved) {
      L.mode = "rest";
      const r = wrapRef.current!.getBoundingClientRect();
      const u = (e.clientX - r.left - r.width / 2) / Math.min(r.width / 720, r.height / 410);
      if (u > 152) request(lastIndex.current + 1);
      else if (u < -152) request(lastIndex.current - 1);
      return;
    }
    if (now - L.lastT > 0.08) L.v = 0;
    const target = Math.round(L.P + L.v * 0.14);
    L.to = target;
    L.mode = "spring";
    L.lastT = now;
    const wrappedTarget = mod(target, propsRef.current.realCount);
    if (wrappedTarget !== lastIndex.current) {
      lastIndex.current = wrappedTarget;
      const p = propsRef.current;
      if (p.onIndexChange) p.onIndexChange(wrappedTarget);
      if (!p.controlled) setInner(wrappedTarget);
    }
    handles.current.kick();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    request(lastIndex.current + (e.key === "ArrowRight" ? 1 : -1));
  };

  const front = list[mod(current, N)];
  const frontLines = front ? front.title.split("\n") : ["", ""];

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
        minHeight: 360,
        overflow: "hidden",
        background,
        touchAction: "pan-y",
        userSelect: "none",
        cursor: "grab",
        ...style,
      }}
    >
      <canvas
        ref={glCanvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: renderMode === "webgl" ? "block" : "none",
        }}
      />

      <canvas
        ref={fallbackCanvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: renderMode === "canvas2d" ? "block" : "none",
        }}
      />

      {renderMode === "html" && front && (
        <div
          className="absolute inset-0 flex items-center justify-center p-6"
          style={{ background }}
        >
          <div
            className="flex h-[320px] w-[256px] flex-col justify-between rounded-xl border border-white/15 p-5 shadow-2xl"
            style={{
              background: `linear-gradient(135deg, ${front.mesh?.[0] || "#12151f"} 0%, ${front.mesh?.[24] || "#1f2937"} 100%)`,
            }}
          >
            <div>
              <p className="font-display text-sm font-bold tracking-wider text-white">
                {frontLines[0]}
              </p>
              <p className="text-[11px] font-medium text-white/75">
                {frontLines[1]}
              </p>
            </div>
            {front.variant === "processor" ? (
              <div className="my-auto flex flex-col items-center justify-center">
                <div
                  className="flex h-28 w-28 items-center justify-center rounded-xl border bg-black/50 shadow-lg"
                  style={{ borderColor: front.accent || "rgba(255,255,255,0.28)" }}
                >
                  <span className="font-display text-sm font-extrabold tracking-widest text-white">
                    {front.processorBrand === "amd-ryzen"
                      ? "RYZEN"
                      : front.processorBrand === "amd"
                        ? "AMD"
                        : "INTEL"}
                  </span>
                </div>
              </div>
            ) : (
              <div className="my-auto flex items-baseline justify-center gap-1.5">
                <span className="font-display text-6xl font-extrabold text-white">
                  {front.value}
                </span>
                {front.unit && (
                  <span className="font-display text-xl font-bold text-white/90">
                    {front.unit}
                  </span>
                )}
              </div>
            )}
            <div className="border-t border-white/15 pt-3">
              {front.variant === "processor" && front.footerMeta && (
                <p className="text-xs text-white/75">{front.footerMeta}</p>
              )}
              <p className="font-display text-2xl font-bold text-white">
                {front.footer}
              </p>
              {front.variant !== "processor" && front.footerMeta && (
                <p className="text-xs text-white/75">{front.footerMeta}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <div
        aria-live="polite"
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          overflow: "hidden",
          clipPath: "inset(50%)",
        }}
      >
        {front
          ? `${frontLines[0]} ${frontLines[1]}: ${front.value} ${front.unit || ""}, ${front.footer || ""}`
          : ""}
      </div>
    </div>
  );
}

export default WarpCarousel;
