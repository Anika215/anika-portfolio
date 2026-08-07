import { siteConfig } from "@/site.config";
import { MobileNav } from "./mobile-nav";
import { SocialLinks } from "./social-links";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="size-2.5 rounded-full transition-transform group-hover:scale-125"
            style={{
              background: "linear-gradient(135deg, var(--color-brand), var(--color-accent-cyan))",
            }}
          />
          <span className="font-semibold tracking-tight text-foreground">{siteConfig.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-1 md:flex">
          <SocialLinks />
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
