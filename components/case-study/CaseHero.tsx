import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/content/types";
import type { HeroPlan } from "@/lib/caseMedia";
import { accentHex, accentOn, accentScrim } from "@/lib/accents";
import { cn } from "@/lib/utils";
import { Browser, CaseMedia, Mockup } from "./Frames";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/**
 * Case-study hero: a rounded accent stage with a big title and a media
 * composition that overlaps the stage's lower edge. All entrance motion is
 * CSS (transform only on the title and media) so the server HTML paints the
 * final layout immediately — no JS needed, no layout shift.
 */
export function CaseHero({
  project,
  plan,
  url,
}: {
  project: Project;
  plan: HeroPlan;
  url?: string;
}) {
  const dark = accentOn[project.accent] === "dark";
  const wide = plan.kind === "screen" || plan.kind === "wide";
  const portrait = plan.kind === "fan" || plan.kind === "single";

  const fg = dark ? "text-[#161616]" : "text-white";
  const fgSoft = dark ? "text-[#161616]/80" : "text-white/90";
  const chip = dark
    ? "bg-black/[0.08] text-[#161616] ring-black/10"
    : "bg-white/15 text-white ring-white/20";

  const meta = (
    <div className={cn("cs-fade flex flex-wrap items-center gap-2 text-sm font-medium", fg)} style={delay(80)}>
      {[project.industry, String(project.year), ...project.platforms].map((t) => (
        <span key={t} className={cn("rounded-full px-3 py-1 ring-1 ring-inset backdrop-blur-sm", chip)}>
          {t}
        </span>
      ))}
    </div>
  );

  const backLink = (
    <Link
      href="/work"
      className={cn(
        "group inline-flex items-center gap-2 rounded-full text-sm font-semibold transition-opacity hover:opacity-100",
        fg,
        "opacity-80",
      )}
    >
      <span aria-hidden className="transition-transform group-hover:-translate-x-0.5">
        ←
      </span>
      All work
    </Link>
  );

  const title = (
    <h1
      className={cn(
        "cs-rise font-display font-bold tracking-[-0.04em] text-balance break-words",
        fg,
        wide
          ? "text-[clamp(2.9rem,9vw,8.5rem)]"
          : "text-[clamp(2.9rem,7.4vw,7.25rem)]",
        "leading-[0.95]",
      )}
      style={delay(40)}
    >
      {project.name}
    </h1>
  );

  const tagline = (
    <p
      className={cn(
        "cs-rise max-w-2xl text-xl leading-snug text-balance sm:text-2xl lg:text-[1.75rem]",
        fgSoft,
      )}
      style={delay(120)}
    >
      {project.tagline}
    </p>
  );

  const cta = project.link ? (
    <a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "cs-fade inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-lg transition-transform hover:-translate-y-0.5",
        dark ? "bg-[#161616] text-white" : "bg-white text-[#161616]",
      )}
      style={delay(200)}
    >
      {/play\.google|apps\.apple/.test(project.link) ? "Get the app" : "Visit live"}
      <span aria-hidden>↗</span>
    </a>
  ) : null;

  return (
    <header className="relative isolate pt-2 sm:pt-3">
      {/* Accent stage */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-x-2 top-2 -z-10 overflow-hidden rounded-[28px] sm:inset-x-3 sm:top-3 lg:inset-x-4 lg:rounded-[44px]",
          wide && "bottom-[clamp(5rem,24vw,23rem)]",
          portrait && "bottom-[clamp(3.5rem,8vw,4.5rem)]",
          plan.kind === "none" && "bottom-0",
        )}
        style={{ backgroundColor: accentHex[project.accent] }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: `rgba(0,0,0,${accentScrim[project.accent]})` }} />
        <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_85%_0%,rgba(255,255,255,0.38),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_0%_100%,rgba(0,0,0,0.12),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      </div>

      {wide || plan.kind === "none" ? (
        <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 sm:pt-12 lg:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {backLink}
            {meta}
          </div>
          <div className="mt-8 sm:mt-12">{title}</div>
          <div className="mt-6 flex flex-col gap-6 sm:mt-8 lg:flex-row lg:items-end lg:justify-between">
            {tagline}
            {cta}
          </div>

          {plan.kind === "screen" && (
            <div className="relative mx-auto mt-10 max-w-[1140px] sm:mt-14 lg:mt-16">
              <div className={cn("cs-rise-lg", plan.side && "pr-[11%] sm:pr-[9%] lg:pr-[7%]")} style={delay(160)}>
                <div className="cs-drift">
                  <Browser
                    media={plan.main}
                    url={url}
                    eager
                    sizes="(min-width: 1280px) 1060px, 92vw"
                  />
                </div>
              </div>
              {plan.side && (
                <div className="absolute -bottom-[7%] right-0 w-[30%] sm:w-[24%] lg:w-[21%]">
                  <div className="cs-rise-lg" style={delay(320)}>
                    <div className="cs-drift-fast">
                      <CaseMedia
                        media={plan.side}
                        eager
                        sizes="(min-width: 1280px) 240px, 30vw"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {plan.kind === "wide" && (
            <div className="cs-rise-lg mx-auto mt-12 max-w-[1140px] sm:mt-16" style={delay(160)}>
              <Mockup media={plan.main} eager sizes="(min-width: 1280px) 1140px, 94vw" />
            </div>
          )}
          {plan.kind === "none" && <div className="h-16 sm:h-24" />}
        </div>
      ) : (
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-8 sm:px-8 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8 lg:pt-14">
          <div className="lg:pb-32">
            {backLink}
            <div className="mt-8">{meta}</div>
            <div className="mt-6 sm:mt-8">{title}</div>
            <div className="mt-6 sm:mt-8">{tagline}</div>
            {cta && <div className="mt-8 sm:mt-10">{cta}</div>}
          </div>
          <PortraitStage plan={plan} />
        </div>
      )}
    </header>
  );
}

/** 2–3 portrait screens fanned out, or a single one, tilted. */
function PortraitStage({ plan }: { plan: HeroPlan }) {
  const sizes = "(min-width: 1024px) 300px, 52vw";

  if (plan.kind === "single") {
    return (
      <div className="relative mx-auto w-[62%] max-w-[330px] sm:w-[46%] lg:w-[50%]">
        <div className="cs-rise-lg" style={delay(160)}>
          <div className="rotate-[4deg]">
            <CaseMedia media={plan.main} eager sizes={sizes} />
          </div>
        </div>
      </div>
    );
  }
  if (plan.kind !== "fan") return null;

  const [front, second, third] = plan.items;

  if (!third) {
    // Two screens: one in front, one leaning behind to the right.
    return (
      <div className="relative mx-auto w-full max-w-[600px] pb-[6%]">
        <div className="relative z-10 ml-[6%] w-[52%] sm:w-[48%]">
          <div className="cs-rise-lg" style={delay(160)}>
            <div className="cs-drift">
              <CaseMedia media={front} eager sizes={sizes} />
            </div>
          </div>
        </div>
        <div className="absolute right-[2%] top-[9%] w-[45%] rotate-[8deg] sm:right-[4%] sm:w-[42%]">
          <div className="cs-fan-r" style={delay(260)}>
            <div className="cs-drift-fast">
              <CaseMedia media={second} sizes={sizes} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-[640px] pb-[4%]">
      <div className="absolute -left-[2%] top-[11%] w-[39%] -rotate-[9deg] sm:left-0 sm:w-[37%]">
        <div className="cs-fan-l" style={delay(260)}>
          <div className="cs-drift-fast">
            <CaseMedia media={second} sizes={sizes} />
          </div>
        </div>
      </div>
      <div className="absolute -right-[2%] top-[11%] w-[39%] rotate-[9deg] sm:right-0 sm:w-[37%]">
        <div className="cs-fan-r" style={delay(300)}>
          <div className="cs-drift-fast">
            <CaseMedia media={third} sizes={sizes} />
          </div>
        </div>
      </div>
      <div className="relative z-10 mx-auto w-[50%] sm:w-[45%]">
        <div className="cs-rise-lg" style={delay(160)}>
          <div className="cs-drift">
            <CaseMedia media={front} eager sizes={sizes} />
          </div>
        </div>
      </div>
    </div>
  );
}
