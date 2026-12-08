import {
  CUSTOMISE_COLOR_IDS,
  CUSTOMISE_DEFAULTS,
  CUSTOMISE_THEMES,
  getCustomiseColor,
} from "@/constants/customise";

export const ACCENT_COLOR_STORAGE_KEY = "accent-color";
export const CUSTOMISE_THEME_STORAGE_KEY = "customise-theme";

const THEME_IDS = CUSTOMISE_THEMES.map((theme) => theme.id);

export function readStoredAccentColor() {
  if (typeof window === "undefined") return CUSTOMISE_DEFAULTS.color;

  try {
    const stored = localStorage.getItem(ACCENT_COLOR_STORAGE_KEY);
    if (stored && CUSTOMISE_COLOR_IDS.includes(stored)) return stored;
  } catch {
    // ignore storage failures
  }

  return CUSTOMISE_DEFAULTS.color;
}

export function readStoredCustomiseTheme() {
  if (typeof window === "undefined") return CUSTOMISE_DEFAULTS.theme;

  try {
    const stored = localStorage.getItem(CUSTOMISE_THEME_STORAGE_KEY);
    if (stored && THEME_IDS.includes(stored)) return stored;
  } catch {
    // ignore storage failures
  }

  return CUSTOMISE_DEFAULTS.theme;
}

export function resolveDocumentTheme(theme) {
  if (theme === "system") {
    if (typeof window === "undefined") return "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  return theme === "light" ? "light" : "dark";
}

export function applyDocumentTheme(theme) {
  if (typeof document === "undefined") return;

  const next = resolveDocumentTheme(theme);
  document.documentElement.setAttribute("data-theme", next);

  try {
    localStorage.setItem("theme", next);
    localStorage.setItem(CUSTOMISE_THEME_STORAGE_KEY, theme);
  } catch {
    // ignore storage failures
  }
}

export function applyDocumentColor(colorId) {
  if (typeof document === "undefined") return;

  const color = getCustomiseColor(colorId);
  if (!color) return;

  document.documentElement.setAttribute("data-color", color.id);
  document.documentElement.style.setProperty("--accent", color.swatch);
  document.documentElement.style.setProperty("--accent-hover", color.hover);
  document.documentElement.style.setProperty("--accent-soft", color.soft);
  document.documentElement.style.setProperty("--accent-soft-fg", color.softFg);

  try {
    localStorage.setItem(ACCENT_COLOR_STORAGE_KEY, color.id);
  } catch {
    // ignore storage failures
  }
}
