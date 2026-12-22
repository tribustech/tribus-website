import type { Project } from "@/content/types";
import { getMedia } from "@/content/projectMedia";
import { getCaseStudy } from "@/content/caseStudies";
import { accentHex, accentInk } from "@/lib/accents";
import { planMedia } from "@/lib/caseMedia";
import { techIcon } from "@/lib/techIcons";
import { cn } from "@/lib/utils";
import { CaseHero } from "@/components/case-study/CaseHero";
import { CaseGallery } from "@/components/case-study/CaseGallery";
import { CountUp } from "@/components/case-study/CountUp";
import { NextProject } from "@/components/case-study/NextProject";

/** Hostname for the browser address bar, only for real websites. */
function siteHost(link?: string) {
  if (!link) return undefined;
  try {
    const host = new URL(link).hostname.replace(/^www\./, "");
    return /play\.google|apps\.apple/.test(host) ? undefined : host;
  } catch {
    return undefined;
  }
}

export function CaseStudy({
  project,
  next,
}: {
  project: Project;
  next: Project;
}) {
  const media = getMedia(project.slug);
  const plan = planMedia(media);
  const study = getCaseStudy(project.slug);
  const url = siteHost(project.link);
  const ink = accentInk[project.accent];
  const hex = accentHex[project.accent];

  const chapters = study
    ? [
        { kicker: "Context", ...study.challenge },
        { kicker: "Goal", ...study.goal },
        { kicker: "What we built", ...study.built },
        { kicker: "Outcome", ...study.outcome },
      ]
    : [];

  const hasImpact = Boolean(project.metrics?.length || project.testimonial);

  return (
    <article>
      <CaseHero project={project} plan={plan.hero} url={url} />

      {/* Overview: the one-paragraph story + what it's built with */}
      <section aria-label="Overview" className="mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="cs-reveal lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.18em]" style={{ color: ink }}>
              Overview
            </p>
            <p className="mt-6 font-display text-[clamp(1.3rem,1.9vw,1.75rem)] font-medium leading-[1.35] tracking-[-0.015em] text-ink text-pretty">
              {project.description}
            </p>
          </div>

          <aside className="cs-reveal lg:col-span-4 lg:col-start-9">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-soft/80">
              Built with
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-2.5">
              {project.tech.map((t) => (
                <TechChip key={t} name={t} />
              ))}
            </ul>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="group mt-8 flex items-center justify-between gap-4 border-t border-ink/10 pt-5 text-ink transition-colors hover:text-ink/70"
              >
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft/80">
                    {url ? "Live at" : "Available on"}
                  </span>
                  <span className="mt-1 block font-display text-lg font-semibold">
                    {url ?? (project.link.includes("apps.apple") ? "the App Store" : "Google Play")}
                  </span>
                </span>
                <span aria-hidden className="text-xl transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            )}
          </aside>
        </div>
      </section>

      {/* Story: four numbered chapters in an editorial grid */}
      {chapters.length > 0 && (
        <section aria-label="Case study" className="mx-auto max-w-7xl px-5 pb-8 sm:px-8 sm:pb-12">
          <ol className="grid gap-x-16 gap-y-14 md:grid-cols-2 lg:gap-y-20">
            {chapters.map((c, i) => (
              <li key={c.kicker} className="cs-reveal border-t border-ink/12 pt-7">
                <p className="flex items-baseline gap-3 text-sm font-semibold uppercase tracking-[0.18em]">
                  <span className="font-display tabular-nums" style={{ color: ink }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-ink-soft">{c.kicker}</span>
                </p>
                <h2 className="mt-5 font-display text-[clamp(1.6rem,2.6vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.025em] text-ink text-balance">
                  {c.title}
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft text-pretty">
                  {c.body}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Impact: big numbers + client quote */}
      {hasImpact && (
        <section aria-label="Impact" className="px-2 pt-16 sm:px-3 sm:pt-20 lg:px-4">
          <div className="relative overflow-clip rounded-[28px] bg-[#161616] px-6 py-16 text-white sm:px-10 sm:py-20 lg:rounded-[44px] lg:py-24">
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: `radial-gradient(60% 80% at 15% 0%, ${hex}40, transparent 70%)` }}
            />
            <div className="relative mx-auto max-w-6xl">
              {project.metrics && project.metrics.length > 0 && (
                <dl className={cn("grid gap-4 sm:gap-8", project.metrics.length === 1 ? "grid-cols-1" : project.metrics.length === 2 ? "grid-cols-2" : "grid-cols-3")}>
                  {project.metrics.map((m) => (
                    <div key={m.label} className="cs-reveal border-t border-white/15 pt-6">
                      <dt className="sr-only">{m.label}</dt>
                      <dd>
                        <span
                          className="block font-display text-[clamp(2rem,7.5vw,6.5rem)] font-bold leading-none tracking-[-0.04em]"
                          style={{ color: hex }}
                        >
                          <CountUp value={m.value} prefix={m.prefix} suffix={m.suffix} />
                        </span>
                        <span aria-hidden className="mt-3 block text-sm font-medium leading-snug text-white/75 sm:mt-4 sm:text-base">
                          {m.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {project.testimonial && (
                <figure className={project.metrics?.length ? "cs-reveal mt-20 lg:mt-24" : "cs-reveal"}>
                  <span aria-hidden className="block font-display text-7xl leading-none sm:text-8xl" style={{ color: hex }}>
                    “
                  </span>
                  <blockquote className="-mt-4 max-w-4xl font-display text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium leading-[1.15] tracking-[-0.025em] text-balance">
                    {project.testimonial.quote}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span
                      aria-hidden
                      className="grid h-12 w-12 place-items-center rounded-full font-display text-lg font-bold text-[#161616]"
                      style={{ backgroundColor: hex }}
                    >
                      {project.testimonial.author.slice(0, 1)}
                    </span>
                    <span>
                      <span className="block font-semibold">{project.testimonial.author}</span>
                      <span className="block text-sm text-white/70">{project.testimonial.role}</span>
                    </span>
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </section>
      )}

      <CaseGallery media={plan.rest} url={url} tint={hex} name={project.name} />

      {plan.rest.length === 0 && <div className="h-16 sm:h-24" />}

      <NextProject next={next} />
    </article>
  );
}

function TechChip({ name }: { name: string }) {
  const icon = techIcon(name);
  return (
    <li className="flex min-w-0 items-center gap-3 rounded-2xl border border-ink/8 bg-white px-3.5 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-paper">
        {icon?.kind === "path" ? (
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill={`#${icon.hex}`}>
            <path d={icon.path} />
          </svg>
        ) : icon?.kind === "src" ? (
          // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG
          <img src={icon.src} alt="" className="h-[18px] w-[18px]" />
        ) : (
          <span className="font-display text-xs font-bold text-ink-soft">
            {name.slice(0, 2)}
          </span>
        )}
      </span>
      <span className="min-w-0 break-words text-sm font-medium leading-tight text-ink">{name}</span>
    </li>
  );
}
