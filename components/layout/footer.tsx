import { siteConfig } from "@/site.config";
import { SocialLinks } from "./social-links";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-semibold tracking-tight text-foreground">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-muted-dim">
            {siteConfig.role} · {siteConfig.location}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {siteConfig.nav.map((item) => (
            <a key={item.href} href={item.href} className="text-muted transition-colors hover:text-foreground">
              {item.label}
            </a>
          ))}
        </nav>

        <SocialLinks />
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-8 font-mono text-xs text-muted-dim sm:px-8">
        © {new Date().getFullYear()} {siteConfig.name}
      </div>
    </footer>
  );
}
