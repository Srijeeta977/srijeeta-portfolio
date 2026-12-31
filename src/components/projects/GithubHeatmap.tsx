import { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { contributions, type ContributionDay } from "@/data/github";
import { site } from "@/data/site";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Level 0 is an empty cell; 1-4 are increasing tints of the theme accent (works in both themes). */
const levelBg = (level: number) =>
  level === 0 ? "var(--surface-raised)" : `color-mix(in srgb, var(--accent) ${[0, 32, 55, 80, 100][level]}%, var(--surface-raised))`;

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS_LONG[m - 1]} ${y}`;
}

/** Splits days into Sunday-first week columns, padding the first column so rows are weekdays. */
function toWeeks(days: ContributionDay[]) {
  const weeks: (ContributionDay | null)[][] = [];
  let col: (ContributionDay | null)[] = Array(new Date(`${days[0].date}T00:00:00Z`).getUTCDay()).fill(null);
  for (const d of days) {
    col.push(d);
    if (col.length === 7) { weeks.push(col); col = []; }
  }
  if (col.length) weeks.push([...col, ...Array(7 - col.length).fill(null)]);
  return weeks;
}

export function GithubHeatmap() {
  const scroller = useRef<HTMLDivElement>(null);
  // Narrow screens: start at the most recent weeks (the right-hand end).
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);
  const profile = site.socials.github;
  const username = profile.split("/").pop();

  if (!contributions) {
    return (
      <Card className="mt-8 flex flex-col items-start gap-4 p-7 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold">Contribution graph not available in this build</p>
          <p className="mt-1 text-sm text-muted">
            It shows real GitHub activity only, and no data could be loaded when this site was built. See the live graph on GitHub.
          </p>
        </div>
        <Button variant="outline" href={profile} icon={<GithubIcon size={15} />}>View GitHub profile</Button>
      </Card>
    );
  }

  const weeks = toWeeks(contributions.days);
  // Month labels: first column whose first real day starts a new month, kept at least 3 columns apart.
  const labels: { col: number; text: string }[] = [];
  let lastMonth = -1;
  weeks.forEach((w, i) => {
    const first = w.find(Boolean);
    if (!first) return;
    const month = Number(first.date.slice(5, 7)) - 1;
    if (month !== lastMonth) {
      const prev = labels[labels.length - 1];
      if (!prev || i - prev.col >= 3) labels.push({ col: i, text: MONTHS[month] });
      else if (labels.length === 1) labels[0] = { col: i, text: MONTHS[month] }; // drop the cramped partial first month
      lastMonth = month;
    }
  });
  const active = contributions.days.filter((d) => d.count > 0).length;
  const summary = `${contributions.total} contributions in the last year, on ${active} days`;

  return (
    <Card className="mt-8 p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="text-sm">
          <span className="display text-3xl text-accent-ink">{contributions.total}</span>{" "}
          <span className="text-muted">contributions in the last year</span>
        </p>
        <a
          href={profile}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${username} on GitHub (opens in a new tab)`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent-ink hover:underline"
        >
          <GithubIcon size={15} /> @{username} <ExternalLink size={13} aria-hidden />
        </a>
      </div>

      {/* Cells scale with the card; below ~11px per cell it scrolls sideways (starting at the latest weeks) */}
      <div ref={scroller} className="mt-6 overflow-x-auto pb-2" tabIndex={0} role="region" aria-label="GitHub contribution graph (scrollable)">
        <div
          role="img"
          aria-label={`GitHub contribution graph for ${username}: ${summary}.`}
          className="grid gap-[3px] text-[10px] leading-none text-muted"
          style={{ gridTemplateColumns: `auto repeat(${weeks.length}, minmax(11px, 1fr))`, minWidth: weeks.length * 14 + 30 }}
        >
          {/* Row 1: month labels. Rows 2-8: Sunday..Saturday. All decorative: the summary above is the text alternative. */}
          <span aria-hidden style={{ gridRow: 1, gridColumn: 1 }} />
          {labels.map((l) => (
            <span key={l.col} aria-hidden className="whitespace-nowrap pb-1" style={{ gridRow: 1, gridColumn: `${l.col + 2} / span 3` }}>
              {l.text}
            </span>
          ))}
          {["", "Mon", "", "Wed", "", "Fri", ""].map((t, i) => (
            <span key={i} aria-hidden className="flex items-center pr-2" style={{ gridRow: i + 2, gridColumn: 1 }}>
              {t}
            </span>
          ))}
          {weeks.flatMap((w, wi) =>
            w.map((d, di) =>
              d ? (
                <span
                  key={d.date}
                  aria-hidden
                  title={`${d.count === 0 ? "No contributions" : `${d.count} contribution${d.count === 1 ? "" : "s"}`} on ${formatDate(d.date)}`}
                  className="aspect-square rounded-[3px] border border-line/60"
                  style={{ gridRow: di + 2, gridColumn: wi + 2, background: levelBg(d.level) }}
                />
              ) : null,
            ),
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
        <p>
          Snapshot from the public GitHub profile, taken {formatDate(contributions.fetchedAt.slice(0, 10))}. It refreshes whenever the site is rebuilt.
        </p>
        <div aria-hidden className="flex items-center gap-1.5">
          Less
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className="h-3 w-3 rounded-[3px] border border-line/60" style={{ background: levelBg(l) }} />
          ))}
          More
        </div>
      </div>
    </Card>
  );
}
