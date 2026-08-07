import { siteConfig } from "@/site.config";
import { MobileNav } from "./mobile-nav";

export function Header() {
  // Solid, not translucent: content bleeding through a blurred bar reads as
  // muddy here, and glassmorphism is the wrong register for this site.
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-4 px-6 sm:h-16 sm:px-10">
        <a href="#top" className="group flex items-baseline gap-2.5">
          <span className="display text-[1.0625rem] leading-none">{siteConfig.name}</span>
          <span className="label hidden text-fg-faint sm:inline">Notebook</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="label text-fg-muted transition-colors hover:text-fg">
                  <span className="link-rule">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={siteConfig.social.email}
          className="label hidden text-fg transition-colors hover:text-ai md:inline"
        >
          <span className="link-rule">Say hello</span>
        </a>

        <MobileNav />
      </div>
    </header>
  );
}
