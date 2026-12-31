import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/data/types";
import { PlaceholderCover } from "./PlaceholderCover";
import { ProjectLinks } from "./ProjectLinks";

type Props = { project: Project; index: number; onOpen: (id: string) => void };
// `index` drives the left/right alternation; the displayed number is the project's own `order`,
// so it stays stable when a filter hides other projects.

/** Large editorial card; cover side alternates left/right on desktop. */
export function FeaturedProjectCard({ project, index, onOpen }: Props) {
  const flip = index % 2 === 1;
  return (
    <Card className="overflow-hidden">
      <div className="grid lg:grid-cols-2">
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={() => onOpen(project.id)}
          className={`group block min-w-0 overflow-hidden text-left ${flip ? "lg:order-2" : ""}`}
        >
          {project.screenshots[0] ? (
            // Full, uncropped screenshot, framed on a blue panel.
            <span className="grid h-full min-h-64 place-items-center bg-[linear-gradient(160deg,color-mix(in_srgb,var(--accent)_16%,transparent),color-mix(in_srgb,var(--bg)_40%,transparent))] p-5 sm:p-8">
              <img
                src={project.screenshots[0].src}
                alt={project.screenshots[0].alt}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl border border-[var(--glass-border)] shadow-[0_24px_50px_-20px_rgb(0_8_40/0.8)] transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </span>
          ) : (
            <PlaceholderCover
              project={project}
              className="aspect-[16/10] w-full transition-transform duration-500 group-hover:scale-[1.02] lg:aspect-auto lg:h-full lg:min-h-80"
            />
          )}
        </button>
        <div className="flex min-w-0 flex-col p-6 sm:p-10">
          <div className="flex items-center justify-between gap-3">
            <span className="display text-5xl italic text-accent-ink/70">{String(project.order).padStart(2, "0")}</span>
            {project.status && <StatusBadge kind={project.status} />}
          </div>
          <h3 className="display mt-4 text-3xl sm:text-4xl">{project.title}</h3>
          {project.subtitle && <p className="mt-1 text-sm font-semibold text-accent-ink">{project.subtitle}</p>}
          <p className="mt-4 text-base leading-relaxed text-muted">{project.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tags.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
            <Button onClick={() => onOpen(project.id)} icon={<ArrowUpRight size={16} aria-hidden />}>
              View case study
              <span className="sr-only"> for {project.title}</span>
            </Button>
            <ProjectLinks links={project.links} />
          </div>
        </div>
      </div>
    </Card>
  );
}
