import { ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Card } from "@/components/ui/Card";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

const links = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, Icon: Mail, external: false },
  { label: "LinkedIn", value: "srijeeta-dutta", href: site.socials.linkedin, Icon: LinkedinIcon, external: true },
  { label: "GitHub", value: "Srijeeta977", href: site.socials.github, Icon: GithubIcon, external: true },
];

export function Contact() {
  return (
    <section id="contact" className="glow-bg px-6 py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Contact"
              title={<>Let's build something <em>intelligent</em> together</>}
              description="Whether it is an opportunity, a collaboration or a question about my work, I would like to hear from you."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-3">
              {links.map(({ label, value, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 glass glass-lift rounded-2xl p-4"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-accent-ink">
                      <Icon size={18} aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-muted">{label}</span>
                      <span className="block truncate text-sm font-semibold">
                        {value}
                        {external && <span className="sr-only"> (opens in a new tab)</span>}
                      </span>
                    </span>
                    <ArrowUpRight size={16} aria-hidden className="ml-auto shrink-0 text-muted transition-colors group-hover:text-accent-ink" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Card tone="raised" className="p-6 sm:p-10">
            <ContactForm />
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
