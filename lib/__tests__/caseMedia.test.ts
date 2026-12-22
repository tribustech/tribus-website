import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { getMedia } from "@/content/projectMedia";
import {
  browserRatio,
  captionFromAlt,
  phoneRatio,
  planMedia,
} from "@/lib/caseMedia";

const heroSrcs = (plan: ReturnType<typeof planMedia>) => {
  const h = plan.hero;
  if (h.kind === "none") return [];
  if (h.kind === "fan") return h.items.map((m) => m.src);
  if (h.kind === "screen") return [h.main.src, h.side?.src].filter(Boolean);
  return [h.main.src];
};

describe("planMedia", () => {
  it.each(projects.map((p) => p.slug))(
    "%s: shows every image exactly once",
    (slug) => {
      const media = getMedia(slug);
      const plan = planMedia(media);
      const shown = [...heroSrcs(plan), ...plan.rest.map((m) => m.src)];
      expect(shown.sort()).toEqual(media.map((m) => m.src).sort());
    },
  );

  it("leads web projects with a browser window", () => {
    expect(planMedia(getMedia("crestem-ong")).hero.kind).toBe("screen");
    const hexret = planMedia(getMedia("hexret")).hero;
    expect(hexret.kind === "screen" && hexret.side?.type).toBe("shot");
  });

  it("fans phones for mobile projects", () => {
    const vic = planMedia(getMedia("vic"));
    expect(vic.hero.kind === "fan" && vic.hero.items.length).toBe(3);
    expect(vic.rest).toHaveLength(3);
    const bluvi = planMedia(getMedia("bluvi"));
    expect(bluvi.rest).toHaveLength(2);
  });
});

describe("ratios", () => {
  it("keeps desktop captures uncropped and caps tall pages", () => {
    expect(browserRatio({ w: 1440, h: 900 })).toBeCloseTo(0.625);
    expect(browserRatio({ w: 1500, h: 744 })).toBeCloseTo(0.496);
    expect(browserRatio({ w: 1200, h: 2042 })).toBe(0.68);
  });
  it("matches phone screens to the screenshot", () => {
    expect(phoneRatio({ w: 600, h: 1200 })).toBe(2);
    expect(phoneRatio({ w: 393, h: 1444 })).toBe(2.2);
  });
  it("derives captions from alt text", () => {
    expect(captionFromAlt("Bluvi — fishing spot detail")).toBe(
      "Fishing spot detail",
    );
  });
});
