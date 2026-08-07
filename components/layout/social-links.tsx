import { Mail, FileText } from "lucide-react";
import { siteConfig } from "@/site.config";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";

export function SocialLinks({ className }: { className?: string }) {
  const links = [
    { label: "GitHub", href: siteConfig.social.github, Icon: GithubIcon, external: true },
    { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: LinkedinIcon, external: true },
    { label: "Email", href: siteConfig.social.email, Icon: Mail, external: false },
    // Only surfaced once a real PDF exists, so the link is never dead.
    ...(siteConfig.resumeAvailable
      ? [{ label: "Resume", href: siteConfig.resumePath, Icon: FileText, external: false }]
      : []),
  ];

  return (
    <ul className={`flex items-center gap-1 ${className ?? ""}`}>
      {links.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex size-9 items-center justify-center rounded-full text-muted-dim transition-colors hover:bg-surface hover:text-foreground"
          >
            <Icon className="size-[18px]" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
