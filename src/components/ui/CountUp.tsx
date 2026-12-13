"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Counts from 0 to `value` when scrolled into view. The final value is
 * rendered on the server, so the number is correct without JavaScript and
 * for screen readers (the animated text is aria-hidden).
 */
export function CountUp({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = `${prefix}${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, prefix, suffix]);

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {`${prefix}${value}${suffix}`}
      </span>
      <span className="sr-only">{`approximately ${value}${suffix === "%" ? " percent" : suffix}`}</span>
    </>
  );
}
