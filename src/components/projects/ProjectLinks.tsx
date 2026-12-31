import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/types";

/** Renders only the links that exist. Renders nothing when there are none. */
export function ProjectLinks({ links, size = "md" }: { links: Project["links"]; size?: "sm" | "md" }) {
  if (!links.github && !links.demo) return null;
  const cls = size === "sm" ? "!px-4 !py-2 !text-xs" : "";
  return (
    <>
      {links.github && (
        <Button variant="outline" href={links.github} className={cls} icon={<GithubIcon size={15} />}>
          GitHub
        </Button>
      )}
      {links.demo && (
        <Button variant="outline" href={links.demo} className={cls} icon={<ExternalLink size={15} aria-hidden />}>
          Live Demo
        </Button>
      )}
    </>
  );
}
