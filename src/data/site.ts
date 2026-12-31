// Central profile / site configuration. Edit here, not in components.
export const site = {
  name: "Srijeeta Dutta",
  monogram: "SD",
  positioning: "AI/ML & Generative AI Developer",
  // Hero titles represent interests and direction, not job titles.
  roles: ["AI Engineer", "Software Developer", "ML Researcher", "Full-Stack Developer"],
  intro:
    "I build intelligent applications and explore the intersection of Artificial Intelligence, Machine Learning and Software Development, turning ideas into practical technology solutions.",
  cgpa: "8.84/10",
  email: "srijeetadutta9a34@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/srijeeta-dutta-a06b36318/",
    github: "https://github.com/Srijeeta977",
  },
  // The CV (CGPA 8.84/10) is served from public/documents/. Replace the file to update it.
  cvPath: "/documents/Srijeeta_Dutta_CV.pdf",
  cvAvailable: true,
  // Hero photograph (newer, transparent cut-out supplied Dec 2026). Used unaltered; only framed by CSS.
  heroPhoto: "/images/hero-srijeeta.webp",
  heroPhotoSize: { width: 705, height: 648 },
  heroPhotoAlt: "Srijeeta Dutta smiling, in a cream and navy striped polo top with a brown bag strap over one shoulder",
  // About-section photograph (the earlier photo, unaltered). Original is 455x528 px.
  photo: "/images/srijeeta-dutta.jpg",
  photoSize: { width: 455, height: 528 },
  photoAlt:
    "Srijeeta Dutta, smiling and looking to the side, wearing an orange jacket over a maroon embroidered top, photographed outdoors in warm light",
  // Ambient music is OPTIONAL and currently DISABLED: no original or licensed track exists yet, so the
  // control is hidden rather than shown as a dead button. To enable: add the audio file at `src`
  // (public/audio/), set enabled to true, set `credit` if the licence requires it (see docs/AUDIO.md).
  // Never autoplays either way.
  music: {
    enabled: false, // false hides the control entirely
    src: "/audio/ambient-placeholder.mp3",
    volume: 0.3,
    credit: undefined as string | undefined,
  },
} as const;

/** `includes` lists sub-sections that should keep this nav item highlighted. */
export type NavItem = { id: string; label: string; includes?: string[] };

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "academics", label: "Academics" },
  { id: "extracurricular", label: "Extracurricular" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
