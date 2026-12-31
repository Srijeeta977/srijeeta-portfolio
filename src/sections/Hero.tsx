import { ArrowUpRight, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { HeroPortrait } from "@/components/hero/HeroPortrait";
import { RoleRotator } from "@/components/hero/RoleRotator";
import { site } from "@/data/site";

const social = [
  { href: site.socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon, external: true },
  { href: site.socials.github, label: "GitHub", Icon: GithubIcon, external: true },
  { href: `mailto:${site.email}`, label: "Email", Icon: Mail, external: false },
];

export function Hero() {
  const [first, ...rest] = site.name.split(" ");
  return (
    <section id="home" className="glow-bg relative overflow-hidden px-6 pb-20 pt-32 sm:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <p className="eyebrow">{site.positioning}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="display mt-4 text-6xl sm:text-7xl lg:text-8xl">
              {first} <em>{rest.join(" ")}</em>
            </h1>
          </Reveal>
          <Reveal delay={0.16} className="mt-7">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-muted">Career direction</p>
            <div className="mt-2">
              <RoleRotator roles={site.roles} />
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{site.intro}</p>
          </Reveal>
          <Reveal delay={0.32} className="mt-9">
            <div className="flex flex-wrap items-center gap-3">
              {site.cvAvailable ? (
                <Button href={site.cvPath} download icon={<Download size={16} aria-hidden />}>
                  Download CV
                </Button>
              ) : (
                <Button disabled title="CV will be available soon" icon={<Download size={16} aria-hidden />}>
                  CV coming soon
                </Button>
              )}
              <Button variant="outline" href="#projects" icon={<ArrowUpRight size={16} aria-hidden />}>
                Explore Projects
              </Button>
              <Button variant="outline" href="#contact" icon={<Mail size={16} aria-hidden />}>
                Contact Me
              </Button>
            </div>
            <ul className="mt-7 flex items-center gap-3">
              {social.map(({ href, label, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={external ? `${label} (opens in a new tab)` : `Email ${site.email}`}
                    className="glass grid h-11 w-11 place-items-center rounded-full text-ink transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent-ink hover:shadow-[var(--glow-shadow)] active:scale-90"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="px-2">
          <HeroPortrait />
        </Reveal>
      </div>
    </section>
  );
}
