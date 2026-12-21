type RGB = readonly [number, number, number];

/** Surface accent text sits on — the lightest of our backgrounds, so the safe reference. */
const SURFACE = '#171717';
const INK_DARK = '#0E0E0E';
const INK_LIGHT = '#FFFFFF';
/** WCAG AA for normal-size text. The accent is used at 10–12px, so AA large (3:1) doesn't apply. */
const AA = 4.5;

function hexToRgb(hex: string): RGB {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex([r, g, b]: RGB): string {
  const hex = (v: number) => Math.round(v).toString(16).padStart(2, '0');
  return `#${hex(r)}${hex(g)}${hex(b)}`.toUpperCase();
}

function luminance([r, g, b]: RGB): number {
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(a: string, b: string): number {
  const la = luminance(hexToRgb(a));
  const lb = luminance(hexToRgb(b));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function rgbToHsl([r, g, b]: RGB): RGB {
  const [rn, gn, bn] = [r / 255, g / 255, b / 255];
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h =
    max === rn ? ((gn - bn) / d + (gn < bn ? 6 : 0)) :
    max === gn ? ((bn - rn) / d + 2) :
    ((rn - gn) / d + 4);
  return [h / 6, s, l];
}

function hslToRgb([h, s, l]: RGB): RGB {
  if (s === 0) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const toChannel = (t: number) => {
    const tc = t < 0 ? t + 1 : t > 1 ? t - 1 : t;
    if (tc < 1 / 6) return p + (q - p) * 6 * tc;
    if (tc < 1 / 2) return q;
    if (tc < 2 / 3) return p + (q - p) * (2 / 3 - tc) * 6;
    return p;
  };
  return [toChannel(h + 1 / 3) * 255, toChannel(h) * 255, toChannel(h - 1 / 3) * 255];
}

/**
 * Lighten `color` in HSL — preserving hue and saturation — until it clears `AA`
 * against SURFACE. Returns the color untouched when it already passes.
 */
function liftToAA(color: string): string {
  if (contrastRatio(color, SURFACE) >= AA) return color;

  const [h, s, l] = rgbToHsl(hexToRgb(color));
  for (let step = 1; step <= 100; step++) {
    const candidate = rgbToHex(hslToRgb([h, s, Math.min(1, l + step / 100)]));
    if (contrastRatio(candidate, SURFACE) >= AA) return candidate;
  }
  return '#FFFFFF';
}

/**
 * Accessible companions to a raw accent. `--accent` stays untouched for fills,
 * borders and large display type; these two carry small text.
 */
export function accentTokens(accent: string): { text: string; on: string } {
  return {
    text: liftToAA(accent),
    on: contrastRatio(accent, INK_DARK) >= contrastRatio(accent, INK_LIGHT) ? INK_DARK : INK_LIGHT,
  };
}
