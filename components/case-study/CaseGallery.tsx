import type { Media } from "@/content/types";
import { captionFromAlt, isPortrait } from "@/lib/caseMedia";
import { cn } from "@/lib/utils";
import { Browser, CaseMedia, Mockup } from "./Frames";

/**
 * Everything the hero didn't show, at a size you can actually read:
 * - browser captures in full-width windows (pairs side by side on desktop)
 * - phone/store screens in a swipeable strip on mobile, a row on desktop
 * - wide renders at their natural ratio
 */
export function CaseGallery({
  media,
  url,
  tint,
  name,
}: {
  media: Media[];
  url?: string;
  /** Accent hex, used for the soft panel behind the phone row. */
  tint: string;
  name: string;
}) {
  const browsers = media.filter((m) => m.type === "browser");
  const portraits = media.filter(isPortrait);
  const wides = media.filter((m) => m.type === "mockup-wide");
  if (media.length === 0) return null;

  return (
    <section aria-labelledby="gallery-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="cs-reveal flex flex-wrap items-end justify-between gap-4">
          <h2
            id="gallery-title"
            className="font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl"
          >
            Inside {name}
          </h2>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ink-soft/70">
            {media.length} {media.length === 1 ? "screen" : "screens"}
          </p>
        </div>

        {browsers.length > 0 && (
          <div className="mt-12 grid gap-8 sm:mt-16 sm:gap-10 lg:grid-cols-2">
            {browsers.map((m, i) => {
              // First is full width; later ones pair up; a lone last one spans.
              const full = i === 0 || (i === browsers.length - 1 && i % 2 === 1);
              return (
                <figure key={m.src} className={cn("cs-reveal", full && "lg:col-span-2")}>
                  <Browser
                    media={m}
                    url={url}
                    sizes={full ? "(min-width: 1280px) 1216px, 92vw" : "(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 92vw"}
                  />
                  <figcaption className="mt-4 text-sm font-medium text-ink-soft">
                    {captionFromAlt(m.alt)}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        )}

        {wides.map((m) => (
          <figure key={m.src} className="cs-reveal mt-12 sm:mt-16">
            <Mockup media={m} sizes="(min-width: 1280px) 1216px, 94vw" />
          </figure>
        ))}
      </div>

      {portraits.length > 0 && (
        <PortraitRow items={portraits} tint={tint} />
      )}
    </section>
  );
}

function PortraitRow({ items, tint }: { items: Media[]; tint: string }) {
  const n = items.length;
  // Desktop column width so 1–4 screens fill the row at a generous size.
  const desktopW =
    n === 1 ? "lg:w-[340px]" : n === 2 ? "lg:w-[330px]" : n === 3 ? "lg:w-[300px]" : "lg:w-[260px]";

  return (
    <div className="mx-auto mt-12 max-w-7xl sm:mt-16 sm:px-8">
      <div
        className="cs-reveal relative overflow-clip py-12 sm:rounded-[36px] sm:py-16 lg:py-20"
        style={{
          background: `radial-gradient(80% 90% at 50% 0%, ${tint}38, transparent 70%), linear-gradient(180deg, ${tint}1f, ${tint}0a)`,
        }}
      >
        <ul
          className={cn(
            "cs-strip flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[16vw] px-[16vw] sm:scroll-px-10 sm:px-10",
            "lg:snap-none lg:justify-center lg:gap-10 lg:overflow-visible lg:px-12",
            n > 4 && "lg:flex-wrap",
          )}
          aria-label="Screens"
        >
          {items.map((m, i) => (
            <li
              key={m.src}
              className={cn(
                "w-[68vw] max-w-[300px] shrink-0 snap-center sm:w-[260px] lg:max-w-none",
                desktopW,
                // A gentle stagger in the row on desktop.
                n > 1 && i % 2 === 1 && "lg:translate-y-12",
              )}
            >
              <figure>
                <CaseMedia media={m} sizes="(min-width: 1024px) 340px, 68vw" />
                <figcaption className="mt-5 text-center text-sm font-medium text-ink-soft">
                  {captionFromAlt(m.alt)}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
