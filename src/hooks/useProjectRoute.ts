import { useCallback, useEffect, useRef, useState } from "react";

// Deep link format: #/projects/<project-id>. No router library needed.
const PREFIX = "#/projects/";
const read = () =>
  window.location.hash.startsWith(PREFIX) ? decodeURIComponent(window.location.hash.slice(PREFIX.length)) : null;

export function useProjectRoute() {
  const [activeId, setActiveId] = useState<string | null>(read);
  const openedInSession = useRef(false);

  useEffect(() => {
    const sync = () => setActiveId(read());
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const open = useCallback((id: string) => {
    openedInSession.current = true;
    window.location.hash = `/projects/${encodeURIComponent(id)}`;
  }, []);

  const close = useCallback(() => {
    if (openedInSession.current) {
      openedInSession.current = false;
      window.history.back(); // returns to where the visitor was; hashchange closes the overlay
    } else {
      // Arrived via a direct link: no history entry to go back to.
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#projects`);
      setActiveId(null);
    }
  }, []);

  return { activeId, open, close };
}
