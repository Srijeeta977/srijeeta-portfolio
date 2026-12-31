// Loads the build-time snapshot written by scripts/fetch-github-contributions.mjs.
// The file may not exist (e.g. a fresh clone with no network): then `contributions` is null and the UI shows
// an honest "not available" card. Nothing here is ever generated or estimated.
export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type ContributionSnapshot = {
  username: string;
  fetchedAt: string;
  source: string;
  total: number;
  days: ContributionDay[];
};

const modules = import.meta.glob<ContributionSnapshot>("./github-contributions.json", { eager: true, import: "default" });
export const contributions: ContributionSnapshot | null = Object.values(modules)[0] ?? null;
