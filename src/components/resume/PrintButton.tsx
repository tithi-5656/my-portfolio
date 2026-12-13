"use client";

import { Printer } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className={buttonClass("primary")}>
      <Printer className="size-4" aria-hidden="true" /> Print / Save as PDF
    </button>
  );
}
