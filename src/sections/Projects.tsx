import { useMemo, useState } from "react";
import { AnimatePresence } from "motion/react";
import { FeaturedProjectCard } from "@/components/projects/FeaturedProjectCard";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { GithubHeatmap } from "@/components/projects/GithubHeatmap";
import { ProjectFilters, type FilterValue } from "@/components/projects/ProjectFilters";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { additionalProjects, categoryOrder, featuredProjects, getProject, projects } from "@/data/projects";
import { useProjectRoute } from "@/hooks/useProjectRoute";

export function Projects() {
  const { activeId, open, close } = useProjectRoute();
  const active = activeId ? getProject(activeId) : undefined;
  const [filter, setFilter] = useState<FilterValue>("All");

  const options = useMemo(
    () => [
      { value: "All" as const, count: projects.length },
      ...categoryOrder
        .map((c) => ({ value: c, count: projects.filter((p) => p.categories.includes(c)).length }))
        .filter((o) => o.count > 0),
    ],
    [],
  );

  const matches = (cats: string[]) => filter === "All" || cats.includes(filter);
  const featured = featuredProjects.filter((p) => matches(p.categories));
  const additional = additionalProjects.filter((p) => matches(p.categories));
  const total = featured.length + additional.length;

  return (
    <>
      <section id="projects" className="glow-bg px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="Selected work"
              title={<>Projects at the intersection of <em>AI</em> and software</>}
              description="Four featured projects, followed by three more. Each opens a case study."
            />
          </Reveal>

          <Reveal className="mt-10">
            <ProjectFilters options={options} active={filter} onChange={setFilter} />
          </Reveal>
          <p className="sr-only" role="status" aria-live="polite">
            Showing {total} {total === 1 ? "project" : "projects"}
            {filter !== "All" ? ` in ${filter}` : ""}.
          </p>

          {total === 0 && (
            <div className="mt-10 glass rounded-3xl p-10 text-center">
              <p className="display text-2xl">No projects in this category yet</p>
              <div className="mt-5">
                <Button variant="outline" onClick={() => setFilter("All")}>Show all projects</Button>
              </div>
            </div>
          )}

          {featured.length > 0 && (
            <div className="mt-10 space-y-8">
              {featured.map((p, i) => (
                <Reveal key={p.id}>
                  <FeaturedProjectCard project={p} index={i} onOpen={open} />
                </Reveal>
              ))}
            </div>
          )}

          {additional.length > 0 && (
            <>
              <Reveal>
                <h3 className="display mt-24 text-3xl sm:text-4xl">
                  {featured.length > 0 || filter === "All" ? <>More <em>projects</em></> : <>Matching <em>projects</em></>}
                </h3>
              </Reveal>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {additional.map((p, i) => (
                  <Reveal key={p.id} delay={(i % 3) * 0.06}>
                    <ProjectCard project={p} onOpen={open} />
                  </Reveal>
                ))}
              </div>
            </>
          )}

          <Reveal>
            <h3 className="display mt-24 text-3xl sm:text-4xl">GitHub <em>activity</em></h3>
          </Reveal>
          <Reveal>
            <GithubHeatmap />
          </Reveal>
        </div>
      </section>
      {/* Outside the masked section so the fixed overlay is never clipped */}
      <AnimatePresence>{active && <ProjectDetail key={active.id} project={active} onClose={close} />}</AnimatePresence>
    </>
  );
}
