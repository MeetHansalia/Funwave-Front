export const CUSTOMISE_THEMES = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "system", label: "System" },
];

export const CUSTOMISE_COLORS = [
  {
    id: "emerald",
    label: "Emerald",
    swatch: "#10b981",
    hover: "#059669",
    soft: "#d1fae5",
    softFg: "#065f46",
  },
  {
    id: "blue",
    label: "Blue",
    swatch: "#0099f5",
    hover: "#0082dd",
    soft: "#dbeafe",
    softFg: "#0b4f8a",
  },
  {
    id: "violet",
    label: "Violet",
    swatch: "#8b5cf6",
    hover: "#7c3aed",
    soft: "#ede9fe",
    softFg: "#5b21b6",
  },
  {
    id: "rose",
    label: "Rose",
    swatch: "#f43f5e",
    hover: "#e11d48",
    soft: "#ffe4e6",
    softFg: "#9f1239",
  },
  {
    id: "orange",
    label: "Orange",
    swatch: "#f97316",
    hover: "#ea580c",
    soft: "#ffedd5",
    softFg: "#9a3412",
  },
  {
    id: "slate",
    label: "Slate",
    swatch: "#64748b",
    hover: "#475569",
    soft: "#e2e8f0",
    softFg: "#334155",
  },
];

export const CUSTOMISE_DENSITIES = [
  { id: "compact", label: "Compact" },
  { id: "comfortable", label: "Comfortable" },
  { id: "spacious", label: "Spacious" },
];

export const CUSTOMISE_LAYOUTS = [
  { id: "sidebar", label: "Sidebar" },
  { id: "mini", label: "Mini" },
  { id: "compact", label: "Compact" },
  { id: "floating", label: "Floating" },
  { id: "topnav", label: "Top nav" },
  { id: "hybrid", label: "Hybrid" },
];

export const CUSTOMISE_CONTAINERS = [
  { id: "fluid", label: "Fluid" },
  { id: "boxed", label: "Boxed" },
];

export const CUSTOMISE_DIRECTIONS = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
];

export const CUSTOMISE_DEFAULTS = {
  isOpen: false,
  theme: "dark",
  color: "blue",
  density: "comfortable",
  layout: "sidebar",
  container: "fluid",
  direction: "ltr",
};

export const CUSTOMISE_COLOR_IDS = CUSTOMISE_COLORS.map((color) => color.id);

export function getCustomiseColor(colorId) {
  return (
    CUSTOMISE_COLORS.find((color) => color.id === colorId) ||
    CUSTOMISE_COLORS.find((color) => color.id === CUSTOMISE_DEFAULTS.color)
  );
}
