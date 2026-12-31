import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navItems, site } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";
import { MusicToggle } from "./MusicToggle";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { theme, toggle } = useTheme();
  const active = useActiveSection(navItems);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 sm:px-6 ${
          scrolled || open
            ? "border-[var(--glass-border)] bg-[var(--nav-bg)] shadow-[var(--shadow),inset_0_1px_0_var(--glass-shine)]"
            : "border-[color-mix(in_srgb,var(--glass-border)_55%,transparent)] bg-[color-mix(in_srgb,var(--nav-bg)_45%,transparent)]"
        }`}
      >
        <a href="#home" className="flex items-center gap-2" aria-label={`${site.monogram} ${site.name}, home`}>
          <span className="display text-2xl italic text-accent-ink">{site.monogram}</span>{" "}
          <span className="hidden text-xs font-semibold uppercase tracking-[0.22em] 2xl:inline">
            {site.name}
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
                    isActive ? "text-accent-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full border border-[var(--glass-border)] bg-accent/15 shadow-[0_0_20px_-4px_rgb(79_125_255/0.55)]"
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          {site.music.enabled && <MusicToggle />}
          <ThemeToggle theme={theme} onToggle={toggle} />
          <button
            type="button"
            className="glass grid h-10 w-10 place-items-center rounded-full transition-all hover:border-accent active:scale-90 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass-strong mx-auto mt-2 max-w-7xl rounded-3xl p-3 xl:hidden"
          >
            <ul className="grid gap-1 sm:grid-cols-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={`block rounded-2xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.16em] ${
                      active === item.id ? "bg-accent/10 text-accent-ink" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
