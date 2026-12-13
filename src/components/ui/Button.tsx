import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "accent" | "outline-inverse";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-bg hover:bg-accent hover:text-accent-contrast",
  secondary: "border border-line-strong bg-surface text-ink hover:border-ink",
  ghost: "text-ink hover:text-accent",
  /** For use on the inverted (bg-ink) résumé panel. */
  accent: "bg-accent text-accent-contrast hover:bg-bg hover:text-ink",
  "outline-inverse": "border border-bg/30 text-bg hover:bg-bg hover:text-ink",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

interface LinkButtonProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

/** Internal navigation link styled as a button. */
export function LinkButton({ variant = "primary", className, children, ...props }: LinkButtonProps) {
  return (
    <Link className={buttonClass(variant, className)} {...props}>
      {children}
    </Link>
  );
}

interface AnchorButtonProps extends ComponentProps<"a"> {
  variant?: Variant;
}

/** Plain anchor (mailto:, files, external) styled as a button. */
export function AnchorButton({ variant = "primary", className, children, ...props }: AnchorButtonProps) {
  return (
    <a className={buttonClass(variant, className)} {...props}>
      {children}
    </a>
  );
}
