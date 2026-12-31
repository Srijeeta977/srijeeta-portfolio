export type Activity = {
  id: string;
  label: string;
  icon: "music" | "mic" | "audio" | "pen" | "activity" | "message" | "users";
  /** Which group the activity belongs to. */
  group: "creative" | "participation" | "ability";
  /** Only facts from the CV / approved brief; omit if there is nothing specific to say. */
  note?: string;
};

// Presented in the order supplied, but grouped so the section reads as interests, participation and
// demonstrated abilities rather than a flat list.
export const activities: Activity[] = [
  { id: "singing", label: "Singing", icon: "music", group: "creative" },
  { id: "public-speaking", label: "Public Speaking", icon: "mic", group: "creative" },
  { id: "voice-acting", label: "Voice Acting", icon: "audio", group: "creative" },
  { id: "content-writing", label: "Content Writing", icon: "pen", group: "creative" },
  {
    id: "badminton",
    label: "Badminton",
    icon: "activity",
    group: "participation",
    note: "Third position, Intra-University Championship.",
  },
  { id: "communication", label: "Communication", icon: "message", group: "ability" },
  {
    id: "leadership",
    label: "Leadership & Team Management",
    icon: "users",
    group: "ability",
    note: "Led my team to the SIH 2025 pre-final stage.",
  },
];

export const activityGroups: { id: Activity["group"]; title: string; blurb: string }[] = [
  { id: "creative", title: "Voice & expression", blurb: "Interests I practise for the joy of it." },
  { id: "participation", title: "On the court", blurb: "Competitive participation." },
  { id: "ability", title: "Working with people", blurb: "Abilities shown through teamwork." },
];
