"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const decimalsOf = (n: number) => (String(n).split(".")[1] ?? "").length;

/**
 * Counts up to `value` the first time it scrolls into view. The final value is
 * what the server renders (and what stays if JS never runs or the user prefers
 * reduced motion); only numbers still below the fold are reset to 0 to count
 * up, so nothing on screen ever flashes. Updates go straight to the DOM node
 * — no React re-render per frame. Keeps decimals (4.9★ stays 4.9, not 5).
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const armed = useRef(false);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const decimals = decimalsOf(value);
  const format = (v: number) => `${prefix}${v.toFixed(decimals)}${suffix}`;

  // Arm only if the number hasn't been seen yet (below the fold on mount).
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (el.getBoundingClientRect().top > window.innerHeight) {
      armed.current = true;
      el.textContent = format(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || !armed.current) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = format(v);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- format is derived from props
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {format(value)}
    </span>
  );
}
