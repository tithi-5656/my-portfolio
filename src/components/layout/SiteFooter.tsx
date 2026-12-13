import { ArrowUp } from "lucide-react";

export function SiteFooter({ name, location }: { name: string; location: string }) {
  return (
    <footer className="no-print border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          <span className="text-ink">{name}</span>
          <span aria-hidden="true"> · </span>
          {location}
        </p>
        <p className="font-mono text-xs">Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion</p>
        <a href="#home" className="inline-flex items-center gap-1.5 hover:text-ink">
          Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
