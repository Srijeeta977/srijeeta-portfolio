import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Props = { roles: readonly string[]; interval?: number };

/**
 * Shows one role at a time, looping. Screen readers get the full list once (sr-only);
 * the animated text is aria-hidden so it is not re-announced every cycle.
 * Reduced motion: no cycling, all roles are shown statically.
 */
export function RoleRotator({ roles, interval = 2800 }: Props) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % roles.length), interval);
    return () => window.clearInterval(id);
  }, [reduce, roles.length, interval]);

  return (
    <>
      <span className="sr-only">Career interests: {roles.join(", ")}.</span>
      {reduce ? (
        <ul aria-hidden className="display flex flex-wrap gap-x-4 gap-y-1 text-2xl italic text-accent-ink sm:text-3xl">
          {roles.map((r, idx) => (
            <li key={r} className="flex items-center gap-4">
              {idx > 0 && <span className="text-line">/</span>}
              {r}
            </li>
          ))}
        </ul>
      ) : (
        <span aria-hidden className="relative block h-[1.25em] overflow-hidden text-3xl sm:text-5xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={roles[i]}
              className="display absolute inset-0 block whitespace-nowrap italic text-accent-ink"
              initial={{ opacity: 0, y: "60%", filter: "blur(6px)" }}
              animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
              exit={{ opacity: 0, y: "-60%", filter: "blur(6px)" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {roles[i]}
            </motion.span>
          </AnimatePresence>
        </span>
      )}
    </>
  );
}
