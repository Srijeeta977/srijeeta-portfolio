import { useEffect, useState } from "react";
import type { NavItem } from "@/data/site";

/**
 * Returns the id of the nav item whose section currently contains a probe line 40% down the viewport:
 * the last section (in page order) whose top has passed that line. Sub-sections listed in `includes`
 * count towards their parent. At the very bottom of the page the last item is active, so a short final
 * section (Contact) can still be highlighted. Recomputed from scratch on scroll/resize (rAF-throttled),
 * so the result never depends on the order in which sections were entered.
 * `items` must be a stable reference (module-level constant).
 */
export function useActiveSection(items: NavItem[]) {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const parentOf = new Map<string, string>();
    items.forEach((item) => {
      parentOf.set(item.id, item.id);
      item.includes?.forEach((child) => parentOf.set(child, item.id));
    });
    const els = [...parentOf.keys()]
      .map((id) => document.getElementById(id))
      .filter((e): e is HTMLElement => !!e);
    const last = items[items.length - 1].id;

    let raf = 0;
    const compute = () => {
      raf = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) return setActive(last);
      const probe = window.innerHeight * 0.4;
      let current = items[0].id;
      let bestTop = -Infinity;
      for (const el of els) {
        const top = el.getBoundingClientRect().top;
        if (top <= probe && top > bestTop) {
          bestTop = top;
          current = parentOf.get(el.id) ?? current;
        }
      }
      setActive(current);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return active;
}
