import { Card } from "@/components/ui/Card";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { Portrait } from "@/components/hero/Portrait";
import { site } from "@/data/site";

// Only verified facts from the CV / approved brief.
const stats = [
  { value: "2028", label: "Expected Graduation" },
  { value: site.cgpa.split("/")[0], label: "CGPA" },
  { value: "Tech Maker Award", label: "Institute of Engineering and Management, Kolkata" },
  { value: "Top 10%", label: "Academic recognition, 2024–25 and 2025–26" },
];

const focus = ["Generative AI", "LLMs", "RAG", "Machine Learning", "Full-Stack Development", "Cyber Security"];

export function About() {
  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <ImageReveal>
          <Portrait className="max-w-xs lg:max-w-sm" />
        </ImageReveal>

        <div>
          <Reveal>
            <SectionHeading eyebrow="About" title={<>Curious about how <em>intelligent</em> systems are built</>} />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                I am a B.Tech Computer Science Engineering student specialising in AI and Machine Learning at the
                Institute of Engineering and Management, Kolkata, with a minor in Cyber Security.
              </p>
              <p>
                My work centres on Generative AI and Retrieval-Augmented Generation: a document-grounded admission
                assistant built on IBM Granite and Watsonx.ai, and a resume-intelligence platform powered by Llama 3.3.
                I like taking an idea from data preparation and model evaluation through to an interface people can
                actually use.
              </p>
              <p>
                Alongside building, I enjoy technical research and structured problem solving, practised through
                data structures and algorithms and written technical reports.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Areas of focus">
              {focus.map((f) => (
                <li key={f}>
                  <Tag>{f}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.24}>
            <dl className="mt-9 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2">
              {stats.map((s) => (
                <Card key={s.label} interactive className="flex flex-col-reverse justify-end p-5">
                  <dt className="mt-1.5 text-sm leading-snug text-muted">{s.label}</dt>
                  <dd className="display text-3xl text-accent-ink sm:text-4xl">{s.value}</dd>
                </Card>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
