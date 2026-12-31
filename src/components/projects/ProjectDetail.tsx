import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/data/types";
import { PlaceholderCover } from "./PlaceholderCover";
import { ProjectLinks } from "./ProjectLinks";

type Props = { project: Project; onClose: () => void };

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="eyebrow">{title}</h3>
      <div className="mt-3 text-base leading-relaxed text-muted">{children}</div>
    </section>
  );
}

/** Case-study overlay. Sections render only when the project data has content for them. */
export function ProjectDetail({ project, onClose }: Props) {
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // Lock page scroll, focus the dialog, restore focus on close, close on Escape, keep Tab inside.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  const hasLinks = project.links.github || project.links.demo;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? undefined : { opacity: 0 }}
      transition={{ duration: 0.25 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl border border-[var(--glass-border)] bg-bg shadow-[var(--glow-shadow)] sm:rounded-3xl"
        initial={reduce ? false : { y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={reduce ? undefined : { y: 24, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full glass transition-all hover:border-accent hover:shadow-[var(--glow-shadow)]"
        >
          <X size={18} aria-hidden />
        </button>

        {project.screenshots[0] ? (
          // Case study shows the whole screenshot, uncropped.
          <div className="grid place-items-center bg-raised">
            <img
              src={project.screenshots[0].src}
              alt={project.screenshots[0].alt}
              decoding="async"
              className="max-h-[26rem] w-full object-contain object-top"
            />
          </div>
        ) : (
          <PlaceholderCover project={project} className="aspect-[16/8] w-full" />
        )}

        <div className="space-y-9 p-6 sm:p-10">
          <header>
            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow">{project.tier === "featured" ? "Featured project" : "Additional project"}</p>
              {project.status && <StatusBadge kind={project.status} />}
            </div>
            <h2 id="project-title" className="display mt-3 text-4xl sm:text-5xl">{project.title}</h2>
            {project.subtitle && <p className="mt-2 text-base font-semibold text-accent-ink">{project.subtitle}</p>}
            <p className="mt-4 text-lg leading-relaxed text-muted">{project.summary}</p>
          </header>

          {project.problem && <Block title="Problem statement"><p>{project.problem}</p></Block>}
          {project.solution && <Block title="Solution"><p>{project.solution}</p></Block>}
          {project.contribution && <Block title="My contribution"><p>{project.contribution}</p></Block>}

          <Block title="Features">
            <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent-ink" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Block>

          {project.implementation && project.implementation.length > 0 && (
            <Block title="Technical implementation">
              <ul className="space-y-2">
                {project.implementation.map((l) => (
                  <li key={l} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent-ink" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          <Block title="Technologies">
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li key={t}><Tag>{t}</Tag></li>
              ))}
            </ul>
          </Block>

          {project.screenshots.length > 1 && (
            <Block title="Screenshots">
              <div className="grid gap-4 sm:grid-cols-2">
                {project.screenshots.slice(1).map((s) => (
                  <img key={s.src} src={s.src} alt={s.alt} loading="lazy" className="rounded-2xl border border-line" />
                ))}
              </div>
            </Block>
          )}

          {hasLinks && (
            <div className="flex flex-wrap gap-3">
              <ProjectLinks links={project.links} />
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
