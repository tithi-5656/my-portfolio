"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

/** Staggered entrance for the hero copy. */
export function HeroIntro({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } }}
      className="[&>*]:will-change-transform"
    >
      {(Array.isArray(children) ? children : [children]).map((child, i) => (
        <m.div
          key={i}
          variants={{
            hidden: { opacity: 0, y: 22 },
            show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
          }}
        >
          {child}
        </m.div>
      ))}
    </m.div>
  );
}
