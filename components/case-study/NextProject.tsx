import Link from "next/link";
import type { Project } from "@/content/types";
import { getPrimaryMedia } from "@/content/projectMedia";
import { accentHex, accentOn, accentScrim } from "@/lib/accents";
import { isPortrait } from "@/lib/caseMedia";
import { cn } from "@/lib/utils";
import { CaseMedia } from "./Frames";

/** Big accent card that previews the next case study and lifts on hover. */
export function NextProject({ next }: { next: Project }) {
  const media = getPrimaryMedia(next.slug);
  const dark = accentOn[next.accent] === "dark";
  const portrait = media ? isPortrait(media) : false;

  return (
    <section aria-label="Next project" className="px-2 pb-2 sm:px-3 sm:pb-3 lg:px-4 lg:pb-4">
      <Link
        href={`/work/${next.slug}`}
        className={cn(
          "group relative isolate block overflow-hidden rounded-[28px] lg:rounded-[44px]",
          "focus-visible:outline-offset-4",
          dark ? "text-[#161616]" : "text-white",
        )}
        style={{ backgroundColor: accentHex[next.accent] }}
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{ backgroundColor: `rgba(0,0,0,${accentScrim[next.accent]})` }}
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_90%_0%,rgba(255,255,255,0.35),transparent_60%)]" />

        <div className="mx-auto grid min-h-[30rem] max-w-7xl gap-10 px-6 pt-12 sm:px-10 sm:pt-16 lg:min-h-[34rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:px-8 lg:pt-0">
          <div className="relative z-10 flex flex-col justify-center lg:py-20">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] opacity-75">
              Next project
            </p>
            <p className="mt-4 font-display text-[clamp(2.5rem,6vw,5.25rem)] font-bold leading-[0.92] tracking-[-0.04em] text-balance">
              {next.name}
            </p>
            <p className="mt-5 max-w-md text-lg opacity-85 text-balance sm:text-xl">
              {next.tagline}
            </p>
            <span
              className={cn(
                "mt-8 inline-flex w-fit items-center gap-3 rounded-full px-5 py-3 text-sm font-semibold transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1",
                dark ? "bg-[#161616] text-white" : "bg-white text-[#161616]",
              )}
            >
              View case study <span aria-hidden>→</span>
            </span>
          </div>

          {media && (
            <div aria-hidden className="relative h-64 sm:h-80 lg:h-auto">
              <div
                className={cn(
                  "absolute transition-transform duration-700 ease-[var(--ease-out-expo)] will-change-transform",
                  portrait
                    ? "left-1/2 top-0 w-[46%] max-w-[260px] -translate-x-1/2 rotate-[-6deg] group-hover:-translate-y-6 group-hover:rotate-[-2deg] lg:top-16"
                    : "left-0 top-0 w-[115%] group-hover:-translate-y-6 lg:top-20 lg:w-[125%]",
                )}
              >
                <CaseMedia
                  media={{ ...media, alt: "" }}
                  sizes={portrait ? "260px" : "(min-width: 1024px) 760px, 100vw"}
                />
              </div>
            </div>
          )}
        </div>
      </Link>
    </section>
  );
}
