import { BarChart3, Brain, Code2, Cpu, Eye, Globe, Layers, PenTool, Wrench } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories, type SkillCategory } from "@/data/skills";

const icons: Record<SkillCategory["icon"], typeof Code2> = {
  code: Code2,
  brain: Brain,
  eye: Eye,
  chart: BarChart3,
  layers: Layers,
  cpu: Cpu,
  globe: Globe,
  wrench: Wrench,
  pen: PenTool,
};

export function Skills() {
  return (
    <section id="skills" className="glow-bg px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Technical skills"
            title={<>The toolkit behind <em>the work</em></>}
            description="Grouped by area. Where my experience is at a basic level, it is labelled as such."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((c, i) => {
            const Icon = icons[c.icon];
            return (
              <Reveal key={c.id} delay={(i % 3) * 0.06}>
                <Card interactive className="h-full p-7">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-accent-ink">
                      <Icon size={18} aria-hidden />
                    </span>
                    <h3 className="display text-2xl leading-tight">{c.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {c.skills.map((s) => (
                      <li key={s} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                        {s}
                      </li>
                    ))}
                  </ul>
                  {c.note && <p className="mt-4 text-xs leading-relaxed text-muted">{c.note}</p>}
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
