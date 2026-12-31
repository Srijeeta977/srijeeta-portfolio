import { ExperienceCard } from "@/components/experience/ExperienceCard";
import { CompactExperienceRow } from "@/components/experience/CompactExperienceRow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { compactExperience, featuredExperience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title={<>Hands-on learning across <em>AI, cloud</em> and security</>}
            description="Internships and training programmes, with the most technically central ones first."
          />
        </Reveal>

        {/* Featured: vertical timeline */}
        <ol className="relative mt-14 space-y-8 border-l border-line pl-6 sm:pl-10">
          {featuredExperience.map((item, i) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden
                className="absolute -left-[1.9rem] top-9 h-3 w-3 rounded-full border-2 border-accent bg-bg sm:-left-[2.9rem]"
              />
              <Reveal delay={Math.min(i * 0.06, 0.2)}>
                <ExperienceCard item={item} />
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Compact: secondary experience */}
        <Reveal>
          <h3 className="eyebrow mt-20">Additional experience</h3>
        </Reveal>
        <ul className="mt-2 divide-y divide-[var(--border)] border-b border-t border-line">
          {compactExperience.map((item) => (
            <CompactExperienceRow key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </section>
  );
}
