import { boot } from "quasar/wrappers";
import { Dark } from "quasar";
import { ref, watch } from "vue";

// Theme preference: follows the operating system ("auto") until the visitor
// picks a theme with the toggle; that choice is then remembered.
const STORAGE_KEY = "theme";

// Random palette: one harmonic set of hues is picked per page load, and a
// light and a dark version are both built from it. The theme toggle only
// switches between the two, so the colours stay the same for the whole visit.
const STYLE_ID = "random-palette";

// WCAG AA contrast for normal-size text. Every text colour, the accent
// included, is pushed darker (light theme) or lighter (dark theme) until it
// reaches this on every background it is drawn on.
const MIN_CONTRAST = 4.5;

// Accent hue relative to the base hue: analogous (±18°, ±32°) or
// complementary / split-complementary (150°, 180°, 210°).
const ACCENT_OFFSETS = [-32, -18, 18, 32, 150, 180, 210];

const WHITE = { r: 255, g: 255, b: 255 };

const randomBetween = (min, max) => min + Math.random() * (max - min);

// hsl(h, s%, l%) as { r, g, b } in 0–255.
function hslToRgb(h, s, l) {
  const sat = s / 100;
  const light = l / 100;
  const a = sat * Math.min(light, 1 - light);
  const channel = (n) => {
    const k = (n + h / 30) % 12;
    return Math.round((light - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255);
  };
  return { r: channel(0), g: channel(8), b: channel(4) };
}

const toHex = ({ r, g, b }) =>
  "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

const toRgba = ({ r, g, b }, alpha) => `rgba(${r}, ${g}, ${b}, ${alpha})`;

// The colour seen when `top` at opacity `alpha` is painted over `bottom`.
const blend = (top, alpha, bottom) => ({
  r: top.r * alpha + bottom.r * (1 - alpha),
  g: top.g * alpha + bottom.g * (1 - alpha),
  b: top.b * alpha + bottom.b * (1 - alpha),
});

function luminance({ r, g, b }) {
  const linear = (v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

function contrast(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

// Starts at hsl(h, s, l) and moves the lightness by `step` (−1 darker,
// +1 lighter) until the colour reaches MIN_CONTRAST on every background
// returned by `backgroundsFor(colour)`.
function readable(h, s, l, step, backgroundsFor) {
  let lightness = l;
  let rgb = hslToRgb(h, s, lightness);
  while (
    lightness > 0 &&
    lightness < 100 &&
    backgroundsFor(rgb).some((bg) => contrast(rgb, bg) < MIN_CONTRAST)
  ) {
    lightness += step;
    rgb = hslToRgb(h, s, lightness);
  }
  return { rgb, lightness };
}

function lightTokens(neutralHue, accentHue) {
  const bg = hslToRgb(neutralHue, 28, 98);
  const surfaceHover = hslToRgb(neutralHue, 25, 96);
  const grounds = [bg, WHITE, surfaceHover];
  const onGrounds = () => grounds;
  // Accent text also sits on its own tint (chips, active nav links), and
  // white button text sits on the accent: WHITE in `grounds` covers that.
  const accent = readable(accentHue, 82, 40, -1, (colour) => [
    ...grounds,
    blend(colour, 0.1, bg),
    blend(colour, 0.1, WHITE),
  ]);

  return {
    "--bg": toHex(bg),
    "--bg-elevated": "#ffffff",
    "--surface": "#ffffff",
    "--surface-hover": toHex(surfaceHover),
    "--border": toHex(hslToRgb(neutralHue, 18, 90)),
    "--text": toHex(readable(neutralHue, 34, 12, -1, onGrounds).rgb),
    "--text-muted": toHex(readable(neutralHue, 24, 32, -1, onGrounds).rgb),
    "--text-subtle": toHex(readable(neutralHue, 18, 42, -1, onGrounds).rgb),
    "--accent": toHex(accent.rgb),
    "--accent-strong": toHex(hslToRgb(accentHue, 72, Math.max(accent.lightness - 8, 0))),
    "--accent-soft": toRgba(accent.rgb, 0.1),
    "--accent-contrast": "#ffffff",
    "--glow": toRgba(accent.rgb, 0.2),
    "--header-bg": toRgba(bg, 0.82),
    "--q-primary": toHex(accent.rgb),
  };
}

function darkTokens(neutralHue, accentHue) {
  const bg = hslToRgb(neutralHue, 34, 9);
  const elevated = hslToRgb(neutralHue, 30, 14);
  const surface = hslToRgb(neutralHue, 25, 18);
  const grounds = [bg, elevated, blend(surface, 0.48, bg), blend(surface, 0.84, bg)];
  const onGrounds = () => grounds;
  const accent = readable(accentHue, 90, 66, 1, (colour) => [
    ...grounds,
    blend(colour, 0.13, bg),
    blend(colour, 0.13, elevated),
  ]);
  const accentContrast = readable(accentHue, 78, 10, -1, () => [accent.rgb]);

  return {
    "--bg": toHex(bg),
    "--bg-elevated": toHex(elevated),
    "--surface": toRgba(surface, 0.48),
    "--surface-hover": toRgba(surface, 0.84),
    "--text": toHex(readable(neutralHue, 18, 91, 1, onGrounds).rgb),
    "--text-muted": toHex(readable(neutralHue, 18, 68, 1, onGrounds).rgb),
    "--text-subtle": toHex(readable(neutralHue, 16, 61, 1, onGrounds).rgb),
    "--accent": toHex(accent.rgb),
    "--accent-strong": toHex(hslToRgb(accentHue, 82, Math.min(accent.lightness + 10, 100))),
    "--accent-soft": toRgba(accent.rgb, 0.13),
    "--accent-contrast": toHex(accentContrast.rgb),
    "--glow": toRgba(accent.rgb, 0.16),
    "--header-bg": toRgba(bg, 0.78),
    "--q-primary": toHex(accent.rgb),
    // Quasar paints the dark page background and dark components with these.
    "--q-dark-page": toHex(bg),
    "--q-dark": toHex(elevated),
  };
}

// Approximate dominant wavelength (nm) of the screen colours, by hue.
const HUE_TO_NM = [
  [0, 611],
  [30, 590],
  [60, 570],
  [120, 549],
  [180, 491],
  [240, 464],
  [255, 440],
];

// Hues past violet (purples, magentas) match no single wavelength: null.
function wavelengthOf(hue) {
  for (let i = 1; i < HUE_TO_NM.length; i++) {
    const [h0, nm0] = HUE_TO_NM[i - 1];
    const [h1, nm1] = HUE_TO_NM[i];
    if (hue <= h1) return Math.round(nm0 + ((hue - h0) / (h1 - h0)) * (nm1 - nm0));
  }
  return null;
}

// One random harmonic palette, as CSS custom properties for each theme.
export function createHarmonicPalette() {
  const baseHue = randomBetween(0, 360);
  const offset = ACCENT_OFFSETS[Math.floor(Math.random() * ACCENT_OFFSETS.length)];
  const accentHue = (baseHue + offset + 360) % 360;
  // Backgrounds and text get a faint tint of a hue close to the base.
  const neutralHue = (baseHue + randomBetween(-8, 8) + 360) % 360;

  return {
    wavelength: wavelengthOf(accentHue),
    light: lightTokens(neutralHue, accentHue),
    dark: darkTokens(neutralHue, accentHue),
  };
}

function cssRule(selector, tokens) {
  const declarations = Object.entries(tokens)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n");
  return `${selector} {\n${declarations}\n}`;
}

// `body.body--light` / `body.body--dark` are more specific than the
// `.body--light` / `.body--dark` defaults in app.scss, so these rules win,
// and Quasar's theme switch picks the matching set with no extra work.
function installPalette(palette) {
  let style = document.getElementById(STYLE_ID);
  if (style === null) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  style.textContent = [
    cssRule("body.body--light", palette.light),
    cssRule("body.body--dark", palette.dark),
  ].join("\n");
}

// Mobile browsers tint their address bar with the theme-color meta tags.
function syncThemeColor(palette) {
  const color = (Dark.isActive ? palette.dark : palette.light)["--bg"];
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", color);
  });
}

let current = null;

// Wavelength of the current accent colour in nm, or null if it has none.
export const tuning = ref(null);

// Draws a new random palette and applies it.
export function retune() {
  current = createHarmonicPalette();
  installPalette(current);
  syncThemeColor(current);
  tuning.value = current.wavelength;
}

export function getStoredTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

export function setTheme(isDark) {
  Dark.set(isDark);
  try {
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // storage unavailable (private mode): the choice lasts for this visit only
  }
}

export default boot(() => {
  const stored = getStoredTheme();
  Dark.set(stored === null ? "auto" : stored === "dark");

  retune();
  watch(
    () => Dark.isActive,
    () => syncThemeColor(current)
  );
});
