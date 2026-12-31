import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-[color-mix(in_srgb,var(--accent)_62%,var(--bronze))] to-[color-mix(in_srgb,var(--accent)_30%,var(--bronze))] text-on-accent shadow-[0_10px_28px_-10px_rgb(47_91_255/0.7),inset_0_1px_0_rgb(255_255_255/0.28)] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgb(47_91_255/0.85),inset_0_1px_0_rgb(255_255_255/0.3)] hover:brightness-110 active:translate-y-0 active:scale-[0.97]",
  outline:
    "glass text-ink hover:border-accent hover:bg-accent/10 hover:-translate-y-0.5 hover:shadow-[var(--glow-shadow)] active:translate-y-0 active:scale-[0.97]",
  ghost: "text-ink hover:text-accent-ink",
};

type Common = { variant?: Variant; icon?: ReactNode; children: ReactNode; className?: string };
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Button(props: AsButton | AsLink) {
  const { variant = "primary", icon, children, className = "", ...rest } = props;
  const cls = `${base} ${variants[variant]} ${className}`;

  if ("href" in rest && rest.href) {
    const external = /^https?:/.test(rest.href);
    return (
      <a
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        {icon}
      </a>
    );
  }
  return (
    <button type="button" {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} className={cls}>
      {children}
      {icon}
    </button>
  );
}
