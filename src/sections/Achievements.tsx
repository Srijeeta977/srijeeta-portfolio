import { Award, BadgeCheck, ExternalLink, GraduationCap, Medal, Trophy } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certificates, honours } from "@/data/achievements";

const honourIcons: Record<string, typeof Trophy> = {
  "tech-maker": Award,
  "top-10": GraduationCap,
  "sih-2025": Trophy,
  dsa: Medal,
  badminton: Medal,
};

/**
 * Certificates and other achievements share one section, in one fixed order:
 * four NPTEL, two IBM SkillsBuild, then five achievements.
 */
export function Achievements() {
  return (
    <section id="achievements" className="glow-bg px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Achievements"
            title={<>Certificates, recognition and <em>milestones</em></>}
            description="Verified certificates first, each with a link to its official verification page, followed by awards and other achievements."
          />
        </Reveal>

        <ol className="mt-14 grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-6" aria-label="Certificates and achievements">
          {certificates.map((c, i) => (
            <li key={c.id} className="lg:col-span-2" data-kind="certificate">
              <Reveal delay={(i % 3) * 0.07} className="h-full">
                <Card interactive className="flex h-full flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-line bg-accent/10 text-accent-ink">
                      <BadgeCheck size={22} aria-hidden />
                    </span>
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">Certificate</span>
                  </div>
                  <p className="eyebrow mt-5">{c.issuer}</p>
                  <h3 className="display mt-2 text-[1.55rem] leading-snug">{c.title}</h3>
                  {c.detail && <p className="mt-2 text-sm text-muted">{c.detail}</p>}
                  {c.result && (
                    <p className="mt-4 inline-flex w-fit rounded-full border border-line bg-accent/10 px-3 py-1 text-sm font-semibold text-accent-ink">
                      {c.result}
                    </p>
                  )}
                  <a
                    href={c.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify certificate: ${c.title}, ${c.issuer} (opens in a new tab)`}
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent-ink hover:underline"
                  >
                    Verify certificate <ExternalLink size={14} aria-hidden />
                  </a>
                </Card>
              </Reveal>
            </li>
          ))}

          {honours.map((h, i) => {
            const Icon = honourIcons[h.id] ?? Award;
            // Five cards on a 6-column grid: three of width 2, then two of width 3.
            const span = i < 3 ? "lg:col-span-2" : "lg:col-span-3";
            return (
              <li key={h.id} className={span} data-kind="achievement">
                <Reveal delay={(i % 3) * 0.07} className="h-full">
                  <Card interactive tone="raised" className="flex h-full flex-col p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-full border border-line bg-accent/10 text-accent-ink">
                        <Icon size={20} aria-hidden />
                      </span>
                      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">Achievement</span>
                    </div>
                    <p className="display mt-6 text-5xl text-accent-ink sm:text-6xl">{h.figure}</p>
                    <h3 className="display mt-3 text-2xl">{h.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{h.description}</p>
                  </Card>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
