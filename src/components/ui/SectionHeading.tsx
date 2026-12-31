import type { ReactNode } from "react";

type Props = { eyebrow: string; title: ReactNode; description?: string; className?: string };

/** Editorial heading: letter-spaced eyebrow, serif title (wrap the accent phrase in <em>), optional lede. */
export function SectionHeading({ eyebrow, title, description, className = "" }: Props) {
  return (
    <header className={`max-w-2xl ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display mt-3 text-4xl sm:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>}
    </header>
  );
}
