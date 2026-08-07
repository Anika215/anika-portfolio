import { siteConfig } from "@/site.config";
import { FooterNote } from "./footer-note";

export function Footer() {
  return (
    <footer className="border-t border-rule bg-paper-warm">
      <div className="mx-auto max-w-[1240px] px-6 py-12 sm:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-6">
          <p className="display max-w-[20ch] text-[1.375rem] leading-snug">{siteConfig.premise}</p>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {siteConfig.nav.map((item) => (
              <a key={item.href} href={item.href} className="label text-fg-muted hover:text-fg">
                <span className="link-rule">{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4 border-t border-rule pt-6">
          <FooterNote />
          <p className="label text-fg-faint">
            © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
