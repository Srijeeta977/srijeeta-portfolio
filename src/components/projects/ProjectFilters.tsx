import type { ProjectCategory } from "@/data/types";

export type FilterValue = "All" | ProjectCategory;
type Option = { value: FilterValue; count: number };

type Props = { options: Option[]; active: FilterValue; onChange: (v: FilterValue) => void };

/** Pill filter chips (toggle buttons). Options come from the project data, so they never go stale. */
export function ProjectFilters({ options, active, onChange }: Props) {
  return (
    <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
      {options.map(({ value, count }) => {
        const on = value === active;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(value)}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
              on
                ? "border-transparent bg-gradient-to-b from-[color-mix(in_srgb,var(--accent)_62%,var(--bronze))] to-[color-mix(in_srgb,var(--accent)_30%,var(--bronze))] text-on-accent shadow-[0_8px_22px_-8px_rgb(47_91_255/0.7)]"
                : "glass text-ink hover:-translate-y-0.5 hover:border-accent hover:bg-accent/10"
            }`}
          >
            {value}
            <span className={`text-xs ${on ? "opacity-80" : "text-muted"}`} aria-hidden>
              {count}
            </span>
            <span className="sr-only">, {count} {count === 1 ? "project" : "projects"}</span>
          </button>
        );
      })}
    </div>
  );
}
