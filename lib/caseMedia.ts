import type { Media } from "@/content/types";

/** Media that reads as a single tall device/screen (phones, store shots, renders). */
export const isPortrait = (m: Media) =>
  m.type === "phone" || m.type === "shot" || m.type === "mockup";

/**
 * How the case-study hero composes its media:
 * - `screen`: a large browser window, optionally with one portrait in front
 * - `fan`:    2–3 portrait screens fanned out
 * - `single`: one portrait screen
 * - `wide`:   a pre-rendered multi-device composite
 * - `none`:   no media at all
 */
export type HeroPlan =
  | { kind: "screen"; main: Media; side?: Media }
  | { kind: "fan"; items: Media[] }
  | { kind: "single"; main: Media }
  | { kind: "wide"; main: Media }
  | { kind: "none" };

export interface MediaPlan {
  hero: HeroPlan;
  /** Everything not already shown in the hero, in content order. */
  rest: Media[];
}

/**
 * Splits a project's media between the hero composition and the gallery so
 * that no image is shown twice on the page.
 */
export function planMedia(media: Media[]): MediaPlan {
  const browsers = media.filter((m) => m.type === "browser");
  const portraits = media.filter(isPortrait);
  const wides = media.filter((m) => m.type === "mockup-wide");

  let hero: HeroPlan;
  if (browsers.length > 0) {
    hero = { kind: "screen", main: browsers[0], side: portraits[0] };
  } else if (wides.length > 0) {
    hero = { kind: "wide", main: wides[0] };
  } else if (portraits.length === 1) {
    hero = { kind: "single", main: portraits[0] };
  } else if (portraits.length === 2 || portraits.length === 4) {
    // Two in the hero leaves a balanced pair for the gallery.
    hero = { kind: "fan", items: portraits.slice(0, 2) };
  } else if (portraits.length > 0) {
    hero = { kind: "fan", items: portraits.slice(0, 3) };
  } else {
    hero = { kind: "none" };
  }

  const used = new Set<string>();
  if (hero.kind === "screen") {
    used.add(hero.main.src);
    if (hero.side) used.add(hero.side.src);
  } else if (hero.kind === "fan") {
    hero.items.forEach((m) => used.add(m.src));
  } else if (hero.kind !== "none") {
    used.add(hero.main.src);
  }

  return { hero, rest: media.filter((m) => !used.has(m.src)) };
}

/**
 * Height/width ratio a browser viewport should use for a screenshot: the
 * image's own ratio, capped so tall full-page captures show their top at a
 * desktop-like aspect instead of becoming a skinny scroll of a page.
 * Never crops horizontally.
 */
export function browserRatio(m: Pick<Media, "w" | "h">, cap = 0.68): number {
  return Math.min(m.h / m.w, cap);
}

/**
 * Height/width ratio for a phone screen: the screenshot's own ratio within a
 * plausible phone range, so screens are never cut at the sides; very tall
 * full-page captures are shown from the top.
 */
export function phoneRatio(m: Pick<Media, "w" | "h">): number {
  return Math.min(Math.max(m.h / m.w, 1.75), 2.2);
}

/** "Bluvi — fishing spot detail" → "Fishing spot detail". */
export function captionFromAlt(alt: string): string {
  const part = alt.split(/\s+[—–-]\s+/).slice(1).join(" — ") || alt;
  return part.charAt(0).toUpperCase() + part.slice(1);
}
