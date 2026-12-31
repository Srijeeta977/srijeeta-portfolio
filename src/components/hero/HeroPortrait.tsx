import { site } from "@/data/site";

/**
 * Hero image: the newer transparent cut-out photograph, shown unaltered inside a glass frame with a blue halo.
 * The photo is only positioned (bottom-anchored, scaled by width); it is never stretched, retouched or recoloured.
 * The rings, halo and slow float are decorative (aria-hidden) and stop for reduced-motion visitors.
 */
export function HeroPortrait() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* halo behind the glass */}
      <div aria-hidden className="pulse-glow absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(closest-side,var(--glow-1),transparent)]" />

      <div className="glass-strong relative aspect-[1/1.02] overflow-hidden rounded-[2.5rem]">
        {/* decorative rings */}
        <svg aria-hidden viewBox="0 0 400 400" className="spin-slow absolute inset-0 h-full w-full opacity-70">
          <circle cx="200" cy="215" r="150" fill="none" stroke="var(--accent)" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 9" />
          <circle cx="200" cy="215" r="188" fill="none" stroke="var(--accent-text)" strokeOpacity="0.22" strokeWidth="1" />
          <circle cx="350" cy="215" r="4" fill="var(--accent-text)" />
        </svg>
        <div aria-hidden className="absolute inset-x-[12%] bottom-0 top-[18%] rounded-t-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_38%,transparent),transparent)]" />

        <img
          src={site.heroPhoto}
          alt={site.heroPhotoAlt}
          width={site.heroPhotoSize.width}
          height={site.heroPhotoSize.height}
          decoding="async"
          fetchPriority="high"
          className="float-y-slow absolute inset-x-0 bottom-0 mx-auto h-auto w-[104%] max-w-none -translate-x-[2%] select-none drop-shadow-[0_18px_30px_rgb(0_8_40/0.45)]"
        />
        {/* soft base shine so the cut-out sits on the glass rather than on a hard edge */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-[color-mix(in_srgb,var(--bg)_55%,transparent)] to-transparent" />
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10" />
      </div>

      {/* floating accents */}
      <span aria-hidden className="float-y absolute -right-3 top-10 hidden h-3 w-3 rounded-full bg-accent shadow-[0_0_18px_4px_rgb(79_125_255/0.7)] sm:block" />
      <span aria-hidden className="float-y-slow absolute -left-4 bottom-24 hidden h-2 w-2 rounded-full bg-accent-ink shadow-[0_0_14px_3px_rgb(143_178_255/0.6)] sm:block" />
    </div>
  );
}
