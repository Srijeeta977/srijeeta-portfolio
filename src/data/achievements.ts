// One list for everything the Achievements section shows, in the exact order supplied:
// four NPTEL certificates, two IBM SkillsBuild certificates, then five other achievements.
// Certificates are achievements too, so they live together. Nothing here is invented: IBM entries carry
// no score or date because none was supplied. Verification URLs were supplied by Srijeeta.

export type Certificate = {
  kind: "certificate";
  id: string;
  /** Issuer line, e.g. "NPTEL · IIT Kharagpur". */
  issuer: string;
  title: string;
  /** Award level and score, only where supplied (NPTEL). */
  result?: string;
  /** Extra line, e.g. "Issued by IBM SkillsBuild". */
  detail?: string;
  verifyUrl: string;
};

export type Honour = {
  kind: "achievement";
  id: string;
  /** Large display figure on the card. */
  figure: string;
  title: string;
  description: string;
};

export type AchievementItem = Certificate | Honour;

export const certificates: Certificate[] = [
  {
    kind: "certificate",
    id: "programming-java",
    issuer: "NPTEL · IIT Kharagpur",
    title: "Programming in Java",
    result: "Elite + Gold · 96%",
    verifyUrl: "https://beta.nptel.ac.in/verify/NOC-KKPZ-PZHB-2G7EW",
  },
  {
    kind: "certificate",
    id: "joy-of-computing",
    issuer: "NPTEL · IIT Madras",
    title: "The Joy of Computing Using Python",
    result: "Elite + Gold · 90%",
    verifyUrl: "https://nptel.ac.in/noc/E_Certificate/NPTEL26CS84S45870339304944550",
  },
  {
    kind: "certificate",
    id: "ai-industrial-management",
    issuer: "NPTEL · IIT Kanpur",
    title: "AI in Industrial and Management Engineering",
    result: "Elite + Silver · 75%",
    verifyUrl: "https://nptel.ac.in/noc/E_Certificate/NPTEL25GE44S116080187410894789",
  },
  {
    kind: "certificate",
    id: "soft-skills",
    issuer: "NPTEL · IIT Madras",
    title: "Developing Soft Skills and Personality",
    result: "Elite + Silver · 75%",
    verifyUrl: "https://nptel.ac.in/noc/E_Certificate/NPTEL24HS176S65230318904330219",
  },
  {
    kind: "certificate",
    id: "ibm-ai-fundamentals",
    issuer: "IBM SkillsBuild",
    title: "Artificial Intelligence Fundamentals",
    detail: "Issued by IBM SkillsBuild",
    verifyUrl: "https://www.credly.com/badges/89681a0f-5e96-4b2e-87b4-bd14e7714e7d/public_url",
  },
  {
    kind: "certificate",
    id: "ibm-cybersecurity",
    issuer: "IBM SkillsBuild",
    title: "Getting Started with Cybersecurity",
    detail: "Issued by IBM SkillsBuild",
    verifyUrl: "https://www.credly.com/badges/45940902-2f16-422b-8fcf-d4f9e343cf14/public_url",
  },
];

export const honours: Honour[] = [
  {
    kind: "achievement",
    id: "tech-maker",
    figure: "Award",
    title: "Tech Maker Award",
    description: "Awarded by the Institute of Engineering and Management, Kolkata, for excellence in technical fields.",
  },
  {
    kind: "achievement",
    id: "top-10",
    figure: "Top 10%",
    title: "Top 10% Toppers",
    description: "Academic recognition for the sessions 2024–2025 and 2025–2026.",
  },
  {
    kind: "achievement",
    id: "sih-2025",
    figure: "Top 50",
    title: "Smart India Hackathon 2025",
    description: "Led a team that reached the pre-final stage, ranking among the Top 50 college teams.",
  },
  {
    kind: "achievement",
    id: "dsa",
    figure: "60+",
    title: "DSA Problems Solved",
    description: "Across LeetCode, HackerRank and GeeksforGeeks.",
  },
  {
    kind: "achievement",
    id: "badminton",
    figure: "3rd",
    title: "Intra-University Badminton Championship",
    description: "Secured third position.",
  },
];

/** Display order: certificates first, then the other achievements. */
export const achievementItems: AchievementItem[] = [...certificates, ...honours];
