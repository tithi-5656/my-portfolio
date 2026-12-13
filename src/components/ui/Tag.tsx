import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Tag({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: "default" | "accent" | "dashed";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.7rem] leading-none tracking-wide",
        tone === "default" && "border-line bg-surface text-ink/80",
        tone === "accent" && "border-accent/30 bg-accent-soft text-accent",
        tone === "dashed" && "border-dashed border-line-strong text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
