import type { CSSProperties } from "react";

export type ColorSchemeId =
  | "default"
  | "ocean"
  | "sunset"
  | "forest"
  | "rose"
  | "midnight";

export interface ColorPalette {
  id: ColorSchemeId;
  label: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accentSecondary: string;
}

export const COLOR_PALETTES: Record<ColorSchemeId, ColorPalette> = {
  default: {
    id: "default",
    label: "Default",
    background: "#fafafa",
    surface: "#ffffff",
    text: "#0f172a",
    muted: "#64748b",
    accent: "#6366f1",
    accentSecondary: "#4f46e5",
  },
  ocean: {
    id: "ocean",
    label: "Ocean",
    background: "#0a1929",
    surface: "#0f2942",
    text: "#e0f2fe",
    muted: "#7dd3fc",
    accent: "#38bdf8",
    accentSecondary: "#0ea5e9",
  },
  sunset: {
    id: "sunset",
    label: "Sunset",
    background: "#1a0f0a",
    surface: "#2d1810",
    text: "#fff7ed",
    muted: "#fdba74",
    accent: "#fb923c",
    accentSecondary: "#f97316",
  },
  forest: {
    id: "forest",
    label: "Forest",
    background: "#0a1a12",
    surface: "#132920",
    text: "#ecfdf5",
    muted: "#86efac",
    accent: "#34d399",
    accentSecondary: "#10b981",
  },
  rose: {
    id: "rose",
    label: "Rose",
    background: "#1a0a14",
    surface: "#2a1220",
    text: "#fdf2f8",
    muted: "#f9a8d4",
    accent: "#f472b6",
    accentSecondary: "#ec4899",
  },
  midnight: {
    id: "midnight",
    label: "Midnight",
    background: "#0a0a14",
    surface: "#12121f",
    text: "#e2e8f0",
    muted: "#94a3b8",
    accent: "#818cf8",
    accentSecondary: "#6366f1",
  },
};

export const COLOR_PALETTE_LIST: ColorPalette[] = Object.values(COLOR_PALETTES);

export function getColorPalette(colorScheme: string): ColorPalette {
  if (colorScheme in COLOR_PALETTES) {
    return COLOR_PALETTES[colorScheme as ColorSchemeId];
  }
  return COLOR_PALETTES.default;
}

export function paletteToCssVars(palette: ColorPalette): CSSProperties {
  return {
    "--df-bg": palette.background,
    "--df-surface": palette.surface,
    "--df-text": palette.text,
    "--df-muted": palette.muted,
    "--df-accent": palette.accent,
    "--df-accent-secondary": palette.accentSecondary,
  } as CSSProperties;
}

export function hexToThreeColor(hex: string): number {
  return Number.parseInt(hex.replace("#", ""), 16);
}
