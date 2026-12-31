// Shared content types. Optional fields stay empty until real information is supplied;
// components render a field only when it has a value.

export type ProjectStatus = "completed" | "in-progress" | "demo-available";
export type ProjectCategory = "GenAI" | "Machine Learning" | "NLP" | "Computer Vision" | "Web";
export type CoverMotif =
  | "network" | "documents" | "bars" | "rings" | "grid"
  | "strokes" | "text" | "wave" | "chat";

export type Project = {
  id: string; // used in the deep link: #/projects/<id>
  title: string;
  subtitle?: string;
  summary: string;
  tier: "featured" | "additional";
  order: number; // lower = earlier within its tier
  /** Shown as a badge only when set. Not set where the CV does not say. */
  status?: ProjectStatus;
  categories: ProjectCategory[];
  tags: string[];
  features: string[];
  // Case-study fields: rendered only when present.
  problem?: string;
  solution?: string;
  contribution?: string;
  implementation?: string[];
  /** Leave undefined until a verified URL exists. Buttons hide automatically. */
  links: { github?: string; demo?: string };
  /** Real screenshots only. Until supplied, an illustrative placeholder cover is used. */
  screenshots: { src: string; alt: string }[];
  coverMotif: CoverMotif;
};

export type Experience = {
  id: string;
  role: string;
  organization: string;
  /** Training / programme partners as stated in the CV. */
  partners?: string;
  period: string;
  status: "completed" | "ongoing";
  mode?: string;
  tier: "featured" | "compact";
  order: number; // lower = shown first within its tier
  summary: string;
  highlights: string[];
  tags: string[];
  certificateUrl?: string;
};
