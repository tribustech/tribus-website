import Image from "next/image";
import type { CSSProperties } from "react";
import type { Media } from "@/content/types";
import { browserRatio, phoneRatio } from "@/lib/caseMedia";
import { cn } from "@/lib/utils";

interface FrameProps {
  media: Media;
  sizes: string;
  /** Above-the-fold hero media: load eagerly with high fetch priority. */
  eager?: boolean;
  className?: string;
  style?: CSSProperties;
}

const imgPriority = (eager?: boolean) =>
  eager ? ({ loading: "eager", fetchPriority: "high" } as const) : {};

/**
 * Phone with a screen sized to the screenshot's own ratio, so the capture is
 * never cut at the sides; very tall captures are shown from the top.
 */
export function Phone({ media, sizes, eager, className, style }: FrameProps) {
  return (
    <div
      style={style}
      className={cn(
        "relative w-full rounded-[13.5%/6.4%] bg-[#141414] p-[3.4%] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55),0_18px_36px_-18px_rgba(0,0,0,0.4)] ring-1 ring-white/10",
        className,
      )}
    >
      <div
        className="relative w-full overflow-hidden rounded-[10.5%/4.9%] bg-white"
        style={{ aspectRatio: `1 / ${phoneRatio(media)}` }}
      >
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          {...imgPriority(eager)}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

/** Opaque store/marketing screenshot at its natural ratio. */
export function Shot({ media, sizes, eager, className, style }: FrameProps) {
  return (
    <Image
      src={media.src}
      alt={media.alt}
      width={media.w}
      height={media.h}
      sizes={sizes}
      {...imgPriority(eager)}
      style={style}
      className={cn(
        "block h-auto w-full rounded-[clamp(14px,6%,28px)] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5),0_18px_36px_-18px_rgba(0,0,0,0.35)] ring-1 ring-black/10",
        className,
      )}
    />
  );
}

/** Transparent pre-rendered mockup at its natural ratio. */
export function Mockup({ media, sizes, eager, className, style }: FrameProps) {
  return (
    <Image
      src={media.src}
      alt={media.alt}
      width={media.w}
      height={media.h}
      sizes={sizes}
      {...imgPriority(eager)}
      style={style}
      className={cn(
        "block h-auto w-full drop-shadow-[0_30px_45px_rgba(0,0,0,0.3)]",
        className,
      )}
    />
  );
}

/**
 * Desktop browser window. The viewport keeps the capture's own ratio (no
 * horizontal crop, ever); tall full-page captures are capped to a desktop
 * aspect and shown from the top.
 */
export function Browser({
  media,
  sizes,
  eager,
  className,
  style,
  url,
}: FrameProps & { url?: string }) {
  return (
    <div
      style={style}
      className={cn(
        "overflow-hidden rounded-[clamp(10px,1.2vw,18px)] bg-white shadow-[0_50px_100px_-40px_rgba(0,0,0,0.55),0_20px_40px_-24px_rgba(0,0,0,0.35)] ring-1 ring-black/10",
        className,
      )}
    >
      <div className="flex items-center gap-[clamp(4px,0.5vw,7px)] border-b border-black/[0.06] bg-[#f6f6f7] px-[clamp(10px,1.2vw,16px)] py-[clamp(7px,0.8vw,11px)]">
        <span className="h-[clamp(7px,0.75vw,11px)] w-[clamp(7px,0.75vw,11px)] rounded-full bg-[#ff5f57]" />
        <span className="h-[clamp(7px,0.75vw,11px)] w-[clamp(7px,0.75vw,11px)] rounded-full bg-[#febc2e]" />
        <span className="h-[clamp(7px,0.75vw,11px)] w-[clamp(7px,0.75vw,11px)] rounded-full bg-[#28c840]" />
        <span className="mx-auto hidden h-[clamp(16px,1.6vw,24px)] w-[38%] items-center justify-center truncate rounded-md bg-white px-3 text-[11px] text-black/45 ring-1 ring-black/[0.06] sm:flex">
          {url}
        </span>
        <span className="hidden w-[clamp(29px,3vw,45px)] sm:block" />
      </div>
      <div
        className="relative w-full bg-white"
        style={{ aspectRatio: `1 / ${browserRatio(media)}` }}
      >
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          {...imgPriority(eager)}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

/** Renders any project media with its case-study treatment. */
export function CaseMedia(props: FrameProps & { url?: string }) {
  switch (props.media.type) {
    case "phone":
      return <Phone {...props} />;
    case "shot":
      return <Shot {...props} />;
    case "browser":
      return <Browser {...props} />;
    default:
      return <Mockup {...props} />;
  }
}
