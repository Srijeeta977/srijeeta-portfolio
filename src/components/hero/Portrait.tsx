import { site } from "@/data/site";
import { NeuralArt } from "./NeuralArt";

/**
 * About-section portrait: the earlier photograph, unaltered, in an arch-shaped glass frame.
 * Falls back to a clearly-labelled placeholder if site.photo is unset.
 */
export function Portrait({ className = "" }: { className?: string }) {
  return (
    <figure
      className={`glass-strong relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-[999px] rounded-b-[2rem] p-2 ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[1.5rem]">
        {site.photo ? (
          <img
            src={site.photo}
            alt={site.photoAlt}
            width={site.photoSize.width}
            height={site.photoSize.height}
            decoding="async"
            loading="lazy"
            // Original photo, unaltered: only framed by the arch. Anchored high so the face stays centred in the frame.
            className="h-full w-full object-cover object-[50%_22%]"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-gradient-to-b from-raised to-surface">
            <NeuralArt className="absolute inset-0 h-full w-full p-6 opacity-70" />
            <div className="relative text-center">
              <p className="display text-7xl italic text-accent-ink">{site.monogram}</p>
              <p className="eyebrow mt-3">Portrait placeholder</p>
            </div>
          </div>
        )}
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--bg)_30%,transparent)] via-transparent to-transparent" />
      </div>
    </figure>
  );
}
