import { useCallback, useEffect, useState } from "react";

export type Theme = "dark" | "light";
const KEY = "theme";

function current(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

export function useTheme() {
  // index.html already applied the saved/OS theme before first paint.
  const [theme, setTheme] = useState<Theme>(current);

  const apply = useCallback((next: Theme, persist: boolean) => {
    const root = document.documentElement;
    root.classList.add("theme-transition");
    root.setAttribute("data-theme", next);
    setTheme(next);
    if (persist) {
      try { localStorage.setItem(KEY, next); } catch { /* storage unavailable */ }
    }
    window.setTimeout(() => root.classList.remove("theme-transition"), 500);
  }, []);

  const toggle = useCallback(() => apply(theme === "dark" ? "light" : "dark", true), [apply, theme]);

  // Follow OS changes only while the visitor has not chosen a theme.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try { saved = localStorage.getItem(KEY); } catch { /* ignore */ }
      if (!saved) apply(e.matches ? "light" : "dark", false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [apply]);

  return { theme, toggle };
}
