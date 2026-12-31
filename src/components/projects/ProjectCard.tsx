import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/data/types";
import { PlaceholderCover } from "./PlaceholderCover";
import { ProjectLinks } from "./ProjectLinks";

type Props = { project: Project; onOpen: (id: string) => void };

/** Compact card for the additional-projects gallery. */
export function ProjectCard({ project, onOpen }: Props) {
  return (
    <Card interactive className="flex h-full flex-col overflow-hidden">
      <PlaceholderCover project={project} className="aspect-[16/9]" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="display text-2xl leading-tight">{project.title}</h3>
          {project.status && <StatusBadge kind={project.status} />}
        </div>
        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          <button
            type="button"
            onClick={() => onOpen(project.id)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
          >
            Details <span className="sr-only">for {project.title}</span>
            <ArrowUpRight size={15} aria-hidden />
          </button>
          <ProjectLinks links={project.links} size="sm" />
        </div>
      </div>
    </Card>
  );
}
