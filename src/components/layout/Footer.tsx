import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { site } from "@/data/site";

const links = [
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail, external: false },
  { label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedinIcon, external: true },
  { label: "GitHub", href: site.socials.github, Icon: GithubIcon, external: true },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-[color-mix(in_srgb,var(--bg)_60%,transparent)] px-6 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-serif text-xl">{site.name}</p>
          <p className="mt-1 text-sm text-muted">
            &copy; {new Date().getFullYear()} {site.name}. {site.positioning}.
          </p>
        </div>
        <ul className="flex items-center gap-3">
          {links.map(({ label, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={external ? `${label} (opens in a new tab)` : label}
                className="glass grid h-10 w-10 place-items-center rounded-full text-muted transition-all hover:border-accent hover:text-accent-ink hover:shadow-[var(--glow-shadow)]"
              >
                <Icon size={16} aria-hidden />
              </a>
            </li>
          ))}
          <li>
            <a
              href="#home"
              className="glass ml-2 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-muted transition-all hover:border-accent hover:text-accent-ink hover:shadow-[var(--glow-shadow)]"
            >
              Back to top <ArrowUp size={14} aria-hidden />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
