"use client";

import { Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui/Button";

/**
 * Serverless contact form: composes a pre-filled email in the visitor's mail
 * client. No data is sent to or stored by this site.
 */
export function ContactForm({ email }: { email: string }) {
  const id = useId();
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !message) {
      setError("Please add your name and a message.");
      return;
    }
    setError(null);

    const body = `${message}\n\n— ${name}`;
    const href = `mailto:${email}?subject=${encodeURIComponent(subject || `Hello from ${name}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  }

  const field =
    "mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-accent";
  const label = "font-mono text-[0.7rem] tracking-[0.16em] text-muted uppercase";

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby={`${id}-note`} className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Your name
          </label>
          <input id={`${id}-name`} name="name" autoComplete="name" required className={field} placeholder="Jane Doe" />
        </div>
        <div>
          <label htmlFor={`${id}-subject`} className={label}>
            Subject
          </label>
          <input id={`${id}-subject`} name="subject" className={field} placeholder="Role, project or question" />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor={`${id}-message`} className={label}>
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          required
          rows={5}
          className={`${field} resize-y`}
          placeholder="A few lines about what you have in mind"
        />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${id}-note`} className="text-xs leading-relaxed text-muted sm:max-w-xs">
          Opens your email app with the message ready to send. Nothing is stored on this site.
        </p>
        <button type="submit" className={buttonClass("primary")}>
          Compose email
          <Send className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
      </div>
      <p role="alert" aria-live="assertive" className="mt-3 min-h-5 text-sm text-accent">
        {error}
      </p>
    </form>
  );
}
