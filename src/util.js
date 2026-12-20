export const NS = "http://www.w3.org/2000/svg";
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// the card works in V, A, W and Ah: an entity that reports a prefixed unit (mV, kW, mA ...) is converted by its unit_of_measurement
const UNIT_SCALE = { mV: 0.001, kV: 1000, mA: 0.001, kA: 1000, mW: 0.001, kW: 1000, MW: 1e6, mAh: 0.001 };
export const num = (s) => {
  if (!s) return NaN;
  const v = parseFloat(s.state);
  if (isNaN(v)) return NaN;
  const k = UNIT_SCALE[s.attributes && s.attributes.unit_of_measurement];
  return k ? v * k : v;
};
export const fmt = (v, d = 1) => (isNaN(v) ? "–" : v.toFixed(d));
export const fmtW = (w) =>
  isNaN(w) ? "–" : Math.abs(w) >= 1000 ? (w / 1000).toFixed(2) + " kW" : Math.round(w) + " W";
export const socColor = (s) =>
  isNaN(s) ? "#8899aa" : s < 15 ? "#c9695c" : s < 30 ? "#d9a066" : s < 50 ? "#d8b46a" : "#7fb58e";
export const heat = (t) => `hsl(${Math.round(150 - 150 * clamp(t, 0, 1))} 85% 55%)`;
export const mk = (tag, attrs, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
};
export const html = (s) => {
  const t = document.createElement("template");
  t.innerHTML = s.trim();
  return t.content.firstChild;
};
export const hexRgb = (h) => {
  h = h.replace("#", "");
  if (h.length === 3)
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
export const rgbCache = {};
export const rgbOf = (c) => (rgbCache[c] = rgbCache[c] || (c[0] === "#" ? hexRgb(c) : [128, 128, 128]));

export function grpOrder(bs, mi) {
  return [
    mi,
    ...bs
      .map((_, i) => i)
      .filter((i) => i !== mi)
      .sort((a, b) => (bs[a].slave || 999) - (bs[b].slave || 999) || a - b),
  ];
}

// a label of the BMS screen shrinks (down to 60 %) when its translation is wider than the room before its value
let measure = null;
export const fitLabel = (el) => {
  const mw = +el.getAttribute("data-mw");
  if (!mw) return;
  const fs = +el.getAttribute("data-fs") || 12;
  measure = measure || document.createElement("canvas").getContext("2d");
  measure.font = `${fs}px Roboto, Arial, sans-serif`;
  const w = measure.measureText(el.textContent).width;
  el.setAttribute("font-size", w > mw ? Math.max(fs * 0.6, (fs * mw) / w).toFixed(2) : String(fs));
};

// the same JSON for the same content, whatever the order of the keys
export const canon = (o) =>
  JSON.stringify(o, (k, v) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? Object.fromEntries(
          Object.keys(v)
            .sort()
            .map((x) => [x, v[x]]),
        )
      : v,
  );
