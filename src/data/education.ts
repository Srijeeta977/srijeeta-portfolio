export type Education = {
  id: string;
  institution: string;
  prominence: "primary" | "secondary";
  entries: { qualification: string; detail?: string; result?: string; period?: string }[];
  coursework?: string[];
};

export const education: Education[] = [
  {
    id: "iem",
    institution: "Institute of Engineering and Management, Kolkata",
    prominence: "primary",
    entries: [
      {
        qualification: "B.Tech in Computer Science Engineering (AI & ML)",
        detail: "Minor in Cyber Security",
        result: "CGPA 8.84/10",
        period: "2024 – 2028",
      },
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Artificial Intelligence & Machine Learning",
      "Database Management Systems",
      "Operating Systems",
      "Software Engineering",
    ],
  },
  {
    id: "holy-child",
    institution: "Holy Child Institute",
    prominence: "secondary",
    entries: [
      { qualification: "Higher Secondary (WBCHSE), PCMC", result: "83%", period: "2024" },
      { qualification: "Secondary (WBBSE)", result: "94%", period: "2022" },
    ],
  },
];
