// No proficiency scores. Where the CV says "Basic", the label says so.
export type SkillCategory = {
  id: string;
  title: string;
  icon: "code" | "brain" | "eye" | "chart" | "layers" | "cpu" | "globe" | "wrench" | "pen";
  skills: string[];
  note?: string;
};

export const skillCategories: SkillCategory[] = [
  { id: "programming", title: "Programming", icon: "code", skills: ["Python", "C", "Java", "HTML"] },
  {
    id: "ai-ml",
    title: "AI / Machine Learning",
    icon: "brain",
    skills: [
      "Machine Learning",
      "Data Preprocessing",
      "Feature Engineering",
      "Model Training and Evaluation",
      "NLP",
      "Generative AI",
      "RAG",
      "LLMs",
    ],
  },
  { id: "vision", title: "Computer Vision", icon: "eye", skills: ["OpenCV", "MediaPipe", "DeepFace"] },
  { id: "data", title: "Data Analytics", icon: "chart", skills: ["Pandas", "NumPy", "Matplotlib"] },
  { id: "frameworks", title: "Frameworks and Libraries", icon: "layers", skills: ["Streamlit", "LangChain"] },
  {
    id: "web",
    title: "Web Development & Project Tools",
    icon: "globe",
    skills: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
    note: "Practical project experience and familiarity, for example in EcoPilot AI.",
  },
  {
    id: "core-cs",
    title: "Core Computer Science",
    icon: "cpu",
    skills: ["Data Structures and Algorithms", "Object-Oriented Programming", "Problem Solving"],
  },
  { id: "dev-tools", title: "Development Tools", icon: "wrench", skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook"] },
  { id: "other", title: "Other Tools", icon: "pen", skills: ["SolidWorks", "Solid Edge", "AutoCAD"] },
];
