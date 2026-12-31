type Props = { kind: "completed" | "ongoing" | "in-progress" | "demo-available" };

const labels: Record<Props["kind"], string> = {
  completed: "Completed",
  ongoing: "Ongoing",
  "in-progress": "In progress",
  "demo-available": "Demo available",
};

export function StatusBadge({ kind }: Props) {
  const live = kind === "ongoing" || kind === "in-progress";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] ${
        live ? "border-accent/60 bg-accent/10 text-accent-ink" : "border-line text-muted"
      }`}
    >
      <span
        aria-hidden
        className={`h-1.5 w-1.5 rounded-full ${live ? "bg-accent-ink" : "bg-muted/60"}`}
      />
      {labels[kind]}
    </span>
  );
}
