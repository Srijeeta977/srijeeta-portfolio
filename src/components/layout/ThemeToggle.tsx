import { Moon, Sun } from "lucide-react";
import type { Theme } from "@/hooks/useTheme";

type Props = { theme: Theme; onToggle: () => void };

export function ThemeToggle({ theme, onToggle }: Props) {
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="glass grid h-10 w-10 place-items-center rounded-full text-ink transition-all hover:border-accent hover:text-accent-ink hover:shadow-[var(--glow-shadow)] active:scale-90"
    >
      {theme === "dark" ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  );
}
