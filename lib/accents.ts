import type { Accent } from "@/content/types";

/**
 * Static class maps per accent. Tailwind only detects classes that appear
 * literally in source, so we enumerate every variant we use here.
 */
export const accentHex: Record<Accent, string> = {
  teal: "#01c2bb",
  indigo: "#7678ed",
  coral: "#db5461",
  amber: "#f6ae2d",
  blue: "#1c77c3",
  green: "#8fc93a",
};

export const accentText: Record<Accent, string> = {
  teal: "text-teal",
  indigo: "text-indigo",
  coral: "text-coral",
  amber: "text-amber",
  blue: "text-blue",
  green: "text-green",
};

export const accentBg: Record<Accent, string> = {
  teal: "bg-teal",
  indigo: "bg-indigo",
  coral: "bg-coral",
  amber: "bg-amber",
  blue: "bg-blue",
  green: "bg-green",
};

export const accentBorder: Record<Accent, string> = {
  teal: "border-teal",
  indigo: "border-indigo",
  coral: "border-coral",
  amber: "border-amber",
  blue: "border-blue",
  green: "border-green",
};

/** Soft tinted background (10% via color-mix) + matching text for chips/badges. */
export const accentSoft: Record<Accent, string> = {
  teal: "bg-teal/10 text-teal-ink",
  indigo: "bg-indigo/10 text-indigo",
  coral: "bg-coral/10 text-coral",
  amber: "bg-amber/15 text-amber",
  blue: "bg-blue/10 text-blue",
  green: "bg-green/15 text-green",
};

/** Ring color used on hover/focus. */
export const accentRing: Record<Accent, string> = {
  teal: "ring-teal",
  indigo: "ring-indigo",
  coral: "ring-coral",
  amber: "ring-amber",
  blue: "ring-blue",
  green: "ring-green",
};

/**
 * Foreground to use on a solid accent surface. Light accents (teal, amber,
 * green) fail contrast with white, so they take near-black text; the deeper
 * accents take white text over a slight darkening scrim (see `accentScrim`).
 */
export const accentOn: Record<Accent, "dark" | "light"> = {
  teal: "dark",
  indigo: "light",
  coral: "light",
  amber: "dark",
  blue: "light",
  green: "dark",
};

/** Black scrim opacity laid over accent surfaces that carry white text (AA). */
export const accentScrim: Record<Accent, number> = {
  teal: 0,
  indigo: 0.16,
  coral: 0.14,
  amber: 0,
  blue: 0.06,
  green: 0,
};

/** Darkened accent for small text on paper/white (≥ 4.5:1). */
export const accentInk: Record<Accent, string> = {
  teal: "#00756f",
  indigo: "#5254c7",
  coral: "#b63a48",
  amber: "#8f5b00",
  blue: "#1c6bb0",
  green: "#4a7212",
};
