import type { Experience } from "./types";

// Each internship is its own entry; never merge by organisation or training partner.
// Dates follow the CV, with the agreed corrections:
//   - EWB AWS & DevOps: completed (started 26 Oct 2026, one-month programme finished Nov 2026). No exact end date is claimed.
//   - ShadowFox UI/UX: ongoing since Dec 2026.
// Add `certificateUrl` only when a real certificate link exists.

export const experience: Experience[] = [
  // ---------- Featured ----------
  {
    id: "ewb-aws-devops",
    role: "AWS & DevOps Intern",
    organization: "EWB Edutech Private Limited",
    partners: "AICTE internship",
    period: "26 Oct 2026 – Nov 2026",
    status: "completed",
    mode: "Virtual",
    tier: "featured",
    order: 1,
    summary:
      "Completed a one-month, mentor-led internship focused on Amazon Web Services (AWS) and DevOps.",
    highlights: [
      "Shortlisted through the National Internship Portal for a mentor-led AWS and DevOps programme.",
      "Programme format: mentor-led sessions, weekly assessments, assigned technical tasks and a final mini-project.",
      "Configured Amazon VPCs, public and private subnets, CIDR addressing and VPC Peering, with bidirectional route tables for private connectivity between two isolated AWS networks.",
      "Deployed Amazon EC2 instances and Security Groups, set up SSH bastion-host access, ran bidirectional ICMP connectivity tests with controlled failure and recovery, and cleaned up AWS resources.",
    ],
    tags: ["AWS", "DevOps", "VPC", "EC2"],
  },
  {
    id: "edunet-ai",
    role: "Artificial Intelligence Intern",
    organization: "Edunet Foundation",
    partners: "IBM SkillsBuild · AICTE internship",
    period: "May 2026 – Jun 2026",
    status: "completed",
    tier: "featured",
    order: 2,
    summary:
      "Built CareerGPT, an AI-powered career guidance and resume intelligence platform, as an independent project.",
    highlights: [
      "Applied Generative AI and LLMs to resume parsing, skill-gap analysis, ATS evaluation and personalised career guidance.",
      "Strengthened AI/ML and Generative AI skills through IBM SkillsBuild learning pathways, expert-led masterclasses, technical sessions and mentor-guided milestones.",
    ],
    tags: ["Generative AI", "LLMs", "Resume Parsing", "IBM SkillsBuild"],
  },
  {
    id: "edunet-ai-cloud",
    role: "AI & Cloud Technologies Intern",
    organization: "Edunet Foundation",
    partners: "IBM SkillsBuild · AICTE internship",
    period: "May 2026 – Jun 2026",
    status: "completed",
    tier: "featured",
    order: 3,
    summary:
      "Built AdmitAI, an individual RAG-based College Admission Assistant, as the internship project.",
    highlights: [
      "Used Python, IBM Granite, Watsonx.ai, LangChain and ChromaDB for semantic search, vector embeddings and document-grounded responses.",
      "Delivered context-aware admission assistance through a Streamlit interface, applying Generative AI, retrieval and vector database concepts end to end.",
    ],
    tags: ["RAG", "IBM Granite", "Watsonx.ai", "LangChain", "ChromaDB"],
  },
  {
    id: "vois-cyber-security",
    role: "Cyber Security Intern",
    organization: "VOIS & Vodafone Idea Foundation",
    partners: "Edunet Foundation · AICTE internship",
    period: "Mar 2026 – Apr 2026",
    status: "completed",
    tier: "featured",
    order: 4,
    summary:
      "Built two Python GUI tools covering network scanning and a safe keystroke-logging demonstration.",
    highlights: [
      "Multithreaded TCP network port scanner (Python, Tkinter, socket programming) with real-time scanning, common service detection, scan control and export of open-port results.",
      "GUI-based keystroke logging demonstration capturing in-app key events only, with start/stop controls, log management and JSON/TXT export.",
    ],
    tags: ["Python", "Tkinter", "Socket Programming", "Multithreading"],
  },

  // ---------- Compact ----------
  {
    id: "shadowfox-ui-ux",
    role: "UI/UX Designer Intern",
    organization: "ShadowFox",
    period: "Dec 2026 – Present",
    status: "ongoing",
    mode: "Virtual",
    tier: "compact",
    order: 5,
    summary:
      "Working through a structured four-week programme of beginner-to-advanced UI/UX project tasks, with weekly submissions and a final project presentation.",
    highlights: [],
    tags: ["UI/UX"],
  },
  {
    id: "vois-data-analytics",
    role: "Data Analytics Intern",
    organization: "VOIS & Vodafone Idea Foundation",
    partners: "Edunet Foundation · AICTE + TIRTC internship",
    period: "Aug 2026 – Oct 2026",
    status: "completed",
    tier: "compact",
    order: 6,
    summary:
      "Cleaned and analysed agriculture, automotive and Airbnb datasets with Python and Pandas, extracting trends through exploratory analysis and visualisation.",
    highlights: [],
    tags: ["Python", "Pandas", "EDA"],
  },
  {
    id: "inamigos-ai-data-analytics",
    role: "AI Data Analytics Intern",
    organization: "InAmigos Foundation",
    period: "Aug 2026",
    status: "completed",
    tier: "compact",
    order: 7,
    summary:
      "Organised and preprocessed data in Excel and interpreted datasets to identify patterns, trends and insights.",
    highlights: [],
    tags: ["Excel", "Data Analysis"],
  },
  {
    id: "inamigos-web-developer",
    role: "Web Developer Intern",
    organization: "InAmigos Foundation",
    period: "Jul 2026",
    status: "completed",
    tier: "compact",
    order: 8,
    summary:
      "Designed a landing-page interface in Figma, evaluated the organisation's website for UI/UX, usability, accessibility and responsiveness, and prototyped AI-assisted NGO website concepts.",
    highlights: [],
    tags: ["Figma", "UI/UX", "Canva", "Lovable"],
  },
  {
    id: "alumnik-application-tester",
    role: "Application Tester Intern",
    organization: "AlumniK",
    period: "Sep 2025 – Jan 2026",
    status: "completed",
    tier: "compact",
    order: 9,
    summary:
      "Evaluated application interfaces and user workflows, identified usability and UI/UX issues and proposed improvements; also supported user outreach and onboarding.",
    highlights: [],
    tags: ["Application Testing", "UI/UX"],
  },
  {
    id: "elexico-technical-researcher",
    role: "Technical Researcher Intern",
    organization: "Elexico Digital",
    period: "Jul 2025 – Aug 2025",
    status: "completed",
    tier: "compact",
    order: 10,
    summary:
      "Researched assigned technology topics, synthesised findings into technical reports and presentations, and presented them in real time.",
    highlights: [],
    tags: ["Technical Research", "Reports"],
  },
];

export const featuredExperience = experience.filter((e) => e.tier === "featured").sort((a, b) => a.order - b.order);
export const compactExperience = experience.filter((e) => e.tier === "compact").sort((a, b) => a.order - b.order);
