import { GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { education } from "@/data/education";

export function Academics() {
  const primary = education.find((e) => e.prominence === "primary");
  const secondary = education.filter((e) => e.prominence === "secondary");
  return (
    <section id="academics" className="glow-bg px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading eyebrow="Academics" title={<>Academic <em>foundation</em></>} />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {primary && (
            <Reveal>
              <Card tone="raised" className="h-full p-8 sm:p-10">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-line bg-accent/10 text-accent-ink">
                  <GraduationCap size={22} aria-hidden />
                </span>
                {primary.entries.map((e) => (
                  <div key={e.qualification} className="mt-6">
                    <p className="eyebrow">{e.period}</p>
                    <h3 className="display mt-2 text-3xl sm:text-4xl">{e.qualification}</h3>
                    <p className="mt-2 text-base font-semibold">{primary.institution}</p>
                    {e.detail && <p className="mt-1 text-sm text-muted">{e.detail}</p>}
                    {e.result && <p className="display mt-6 text-5xl text-accent-ink">{e.result}</p>}
                  </div>
                ))}
                {primary.coursework && (
                  <div className="mt-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Relevant coursework</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {primary.coursework.map((c) => (
                        <li key={c}><Tag>{c}</Tag></li>
                      ))}
                    </ul>
                  </div>
                )}
              </Card>
            </Reveal>
          )}

          {secondary.map((s) => (
            <Reveal key={s.id} delay={0.1}>
              <Card className="h-full p-8">
                <p className="eyebrow">School</p>
                <h3 className="display mt-2 text-2xl">{s.institution}</h3>
                <dl className="mt-6 space-y-5">
                  {s.entries.map((e) => (
                    <div key={e.qualification} className="grid grid-cols-[1fr_auto] gap-x-4 border-t border-line pt-4">
                      <dt className="col-start-1 row-start-1 text-sm font-semibold">{e.qualification}</dt>
                      {e.period && <dd className="col-start-1 row-start-2 text-xs text-muted">{e.period}</dd>}
                      {e.result && (
                        <dd className="display col-start-2 row-span-2 row-start-1 self-center text-3xl text-accent-ink">{e.result}</dd>
                      )}
                    </div>
                  ))}
                </dl>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
