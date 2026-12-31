import { ExternalLink } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tag } from "@/components/ui/Tag";
import type { Experience } from "@/data/types";

/** Lighter row for secondary experience. */
export function CompactExperienceRow({ item }: { item: Experience }) {
  return (
    <li className="grid gap-3 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
      <div>
        <p className="text-sm font-semibold text-accent-ink">{item.period}</p>
        <div className="mt-2">
          <StatusBadge kind={item.status} />
        </div>
      </div>
      <div>
        <h4 className="display text-2xl">{item.role}</h4>
        <p className="mt-1 text-sm">
          <span className="font-semibold">{item.organization}</span>
          {item.partners && <span className="text-muted"> · {item.partners}</span>}
          {item.mode && <span className="text-muted"> · {item.mode}</span>}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {item.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
          {item.certificateUrl && (
            <a
              href={item.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
            >
              Certificate <ExternalLink size={14} aria-hidden />
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
