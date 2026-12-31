import { Volume2, VolumeX } from "lucide-react";
import { site } from "@/data/site";
import { useAmbientAudio } from "@/hooks/useAmbientAudio";

export function MusicToggle() {
  const { status, resumeHint, toggle } = useAmbientAudio({ src: site.music.src, volume: site.music.volume });

  const unavailable = status === "unavailable" || status === "checking";
  const playing = status === "playing";

  const label = unavailable
    ? "Ambient music unavailable"
    : playing
      ? "Pause ambient music"
      : resumeHint
        ? "Resume ambient music"
        : "Play ambient music";

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={unavailable}
      aria-pressed={unavailable ? undefined : playing}
      aria-label={label}
      title={label}
      className={`relative grid h-10 w-10 place-items-center rounded-full border transition-colors ${
        playing
          ? "border-accent text-accent-ink"
          : "border-line text-ink hover:border-accent hover:text-accent-ink"
      } disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink`}
    >
      {playing ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
      {/* Gentle dot when the visitor had music on last time and can resume it with one click */}
      {resumeHint && !playing && !unavailable && (
        <span aria-hidden className="absolute right-0.5 top-0.5 h-2 w-2 rounded-full bg-accent-ink" />
      )}
    </button>
  );
}
