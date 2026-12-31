import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  /** Gentle lift plus a soft blue glow on hover. */
  interactive?: boolean;
  tone?: "surface" | "raised";
};

/** Glass card: translucent blue gradient, backdrop blur, fine border and a top-edge reflection. */
export function Card({ interactive = false, tone = "surface", className = "", ...rest }: Props) {
  const glass = tone === "raised" ? "glass-strong" : "glass";
  return (
    <div {...rest} className={`rounded-3xl ${glass} ${interactive ? "glass-lift" : ""} ${className}`} />
  );
}
