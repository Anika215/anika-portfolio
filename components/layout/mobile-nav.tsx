"use client";

import { useState, useEffect, useId, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { siteConfig } from "@/site.config";

// Portal target isn't available during SSR — reports false on the server and
// first client render, true once hydrated, with no extra render pass.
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
      className="fixed inset-x-0 bottom-0 top-14 z-50 overflow-y-auto bg-paper px-6 pb-10 pt-8"
    >
      <nav aria-label="Mobile primary">
        <ul>
          {siteConfig.nav.map((item, i) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-5 border-b border-rule py-5"
              >
                <span className="label text-fg-faint">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-[2.25rem] leading-none">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a
        href={siteConfig.social.email}
        onClick={() => setOpen(false)}
        className="mt-10 block font-mono text-sm text-fg-muted"
      >
        {siteConfig.email}
      </a>
    </div>
  );

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="label -mr-2 px-2 py-2 text-fg"
      >
        {open ? "Close" : "Menu"}
      </button>

      {/* Portaled to body so the full-screen panel escapes the header's
          stacking context (z-40) and layers above the rest of the page. */}
      {open && mounted && createPortal(panel, document.body)}
    </div>
  );
}
