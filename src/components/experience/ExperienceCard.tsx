import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tag } from "@/components/ui/Tag";
import type { Experience } from "@/data/types";
import { ExternalLink } from "lucide-react";

/** Prominent timeline card for technically central experience. */
export function ExperienceCard({ item }: { item: Experience }) {
  return (
    <Card interactive className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow">{item.period}</p>
        <StatusBadge kind={item.status} />
      </div>
      <h3 className="display mt-3 text-3xl sm:text-4xl">{item.role}</h3>
      <p className="mt-2 text-sm font-semibold">
        {item.organization}
        {item.mode && <span className="font-normal text-muted"> · {item.mode}</span>}
      </p>
      {item.partners && <p className="text-sm text-muted">{item.partners}</p>}

      <p className="mt-4 text-base leading-relaxed text-muted">{item.summary}</p>

      {item.highlights.length > 0 && (
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
          {item.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-ink" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {item.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
        {item.certificateUrl && (
          <a
            href={item.certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
          >
            Certificate <ExternalLink size={14} aria-hidden />
          </a>
        )}
      </div>
    </Card>
  );
}
