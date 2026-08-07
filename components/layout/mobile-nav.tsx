"use client";

import { useState, useEffect, useId, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { SocialLinks } from "./social-links";

// Portal target (document.body) isn't available during SSR — this reports
// `false` on the server and the first client render, then `true` once
// hydrated, without the extra render pass a `useEffect` mount flag costs.
const noopSubscribe = () => () => {};
function useHasMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const mounted = useHasMounted();
  const panelId = useId();

  // Close on Escape, and lock body scroll while the panel is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const panel = (
    <div
      id={panelId}
      className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto bg-background px-6 py-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
      <nav aria-label="Mobile primary" className="relative">
        <ul className="flex flex-col gap-2">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-3xl font-semibold tracking-tight text-foreground transition-colors hover:bg-surface"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="relative mt-10 border-t border-border pt-8">
        <SocialLinks />
      </div>
    </div>
  );

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-surface"
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
      </button>

      {/* Portaled to body: the header uses backdrop-blur, which creates a CSS
          containing block that would otherwise trap this fixed panel inside
          the header's own 64px-tall box instead of the viewport. */}
      {open && mounted && createPortal(panel, document.body)}
    </div>
  );
}
