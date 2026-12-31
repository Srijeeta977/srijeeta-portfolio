import type { Project, ProjectCategory } from "./types";

// Single source of truth for projects. Reorder with `order`; move between tiers with `tier`.
// Add `links.github` / `links.demo` only once a URL is verified. Add real screenshots to `screenshots`.
// Screenshots are the real ones supplied by Srijeeta (Dec 2026), matched to their own project.
// Links below were supplied and confirmed by Srijeeta. All seven displayed projects are completed.
// Not every project has a demo: show a button only for the URLs listed here (AdmitAI is GitHub-only on purpose,
// because its deployment is not reliable enough to present as a live demo).

export const projects: Project[] = [
  // ---------- Featured (order as agreed) ----------
  {
    id: "digital-twin",
    status: "completed",
    title: "Digital Twin",
    subtitle: "Federated Learning-Based Geospatial Simulation Platform",
    summary:
      "A Digital Twin platform integrating five MLP models through a Federated Learning workflow, enabling collaborative model training, predictive analysis and backend integration.",
    tier: "featured",
    order: 1,
    categories: ["Machine Learning"],
    tags: ["Python", "MLP", "Federated Learning", "SHAP", "Geospatial Analytics"],
    features: [
      "Geospatial Workspace",
      "What-If Simulation for scenario analysis",
      "SHAP-based Explainable AI",
      "Feature importance interpretation",
      "Predictive analysis",
    ],
    implementation: [
      "Five MLP models integrated through a Federated Learning workflow for collaborative model training.",
      "Backend integration, with an interactive web platform built around the models.",
      "SHAP used to interpret model predictions and feature importance.",
    ],
    links: { demo: "https://ai-climate-digital-twin.onrender.com/" },
    screenshots: [
      {
        src: "/images/shot-digital-twin.webp",
        alt: "Screenshot of the Digital Twin (ClimateTwin) landing page: the headline 'A Safer, More Resilient India with AI and Digital Twins' over a satellite view of India, with cards for 5 Hazard Models, Interactive GIS, Digital Twin and AI Assistant.",
      },
    ],
    coverMotif: "network",
  },
  {
    id: "admitai",
    status: "completed",
    title: "AdmitAI",
    subtitle: "RAG-Based College Admission Assistant",
    summary: "A document-grounded AI assistant that provides context-aware admission assistance.",
    tier: "featured",
    order: 2,
    categories: ["GenAI", "NLP"],
    tags: ["Python", "IBM Granite", "Watsonx.ai", "LangChain", "ChromaDB", "Streamlit"],
    features: [
      "Semantic search",
      "Vector embeddings",
      "Document retrieval",
      "Context-aware response generation",
      "College admission assistance",
    ],
    contribution:
      "Built individually as the project for the AI & Cloud Technologies internship (Edunet Foundation, IBM SkillsBuild).",
    implementation: [
      "Retrieval-Augmented Generation pipeline using LangChain and ChromaDB for semantic search over admission documents.",
      "IBM Granite foundation models on Watsonx.ai generate responses grounded in the retrieved documents.",
      "Streamlit interface for context-aware admission assistance.",
    ],
    links: { github: "https://github.com/Srijeeta977/AdmitAI-College-Admission-Agent" },
    screenshots: [
      {
        src: "/images/shot-admitai.webp",
        alt: "Screenshot of the AdmitAI Streamlit app: a sidebar listing the technologies used (IBM Watsonx AI, RAG, ChromaDB, LangChain, Streamlit, Sentence Transformers) and a chat box reading 'Ask your admission-related question'.",
      },
    ],
    coverMotif: "documents",
  },
  {
    id: "careergpt",
    status: "completed",
    title: "CareerGPT",
    subtitle: "AI Career Guidance & Resume Intelligence Platform",
    summary:
      "An AI-powered career guidance platform that analyses resumes and provides personalised career recommendations.",
    tier: "featured",
    order: 3,
    categories: ["GenAI", "NLP"],
    tags: ["Python", "Streamlit", "Groq API", "Llama 3.3 70B", "PyPDF2"],
    features: [
      "PDF resume parsing",
      "Skill extraction",
      "Skill-gap analysis",
      "Role compatibility",
      "ATS evaluation",
      "Career roadmaps",
      "Interview preparation",
    ],
    contribution:
      "Built as an independent project during the Artificial Intelligence internship (Edunet Foundation, IBM SkillsBuild).",
    implementation: [
      "PDF parsing with PyPDF2 feeding skill extraction, role compatibility, skill-gap detection and ATS evaluation.",
      "LLM-driven Resume Advisor (Llama 3.3 70B via the Groq API) producing career roadmaps, interview questions, learning resources and profile-specific recommendations.",
      "Streamlit interface.",
    ],
    links: {
      github: "https://github.com/Srijeeta977/CareerGPT-AI-Mentor",
      demo: "https://careergpt-ai-mentor-mnwvyxf99bhfsm3hp93jrm.streamlit.app/",
    },
    screenshots: [
      {
        src: "/images/shot-careergpt.webp",
        alt: "Screenshot of the CareerGPT app: a sidebar of platform features and a 'Career Readiness Starts Here' panel with a target-role selector and a resume upload field.",
      },
    ],
    coverMotif: "bars",
  },
  {
    id: "ecopilot-ai",
    status: "completed",
    title: "EcoPilot AI",
    subtitle: "Carbon Footprint Awareness Platform",
    summary:
      "A sustainability platform for carbon footprint estimation, sustainability scoring and personalised environmental recommendations.",
    tier: "featured",
    order: 4,
    categories: ["Web"],
    tags: ["React.js", "Vite", "Tailwind CSS", "Recharts", "JavaScript"],
    features: [
      "Carbon footprint estimation",
      "Sustainability scoring",
      "Reduction tracking",
      "Category-wise visualisation",
      "Lifestyle impact simulator",
      "Personalised recommendations",
      "Gamified challenges",
    ],
    implementation: [
      "CO2e estimation, sustainability scoring and reduction tracking with category-wise data visualisation.",
      "Reusable React components with Local Storage persistence.",
      "Responsive layout, deployed on Vercel.",
    ],
    links: {
      github: "https://github.com/Srijeeta977/EcoPilot-AI",
      demo: "https://ecopilotai-gamma.vercel.app/",
    },
    screenshots: [
      {
        src: "/images/shot-ecopilot.webp",
        alt: "Screenshot of the EcoPilot AI home page with the headline 'Understand your footprint. Reduce it with precision.' and links to Dashboard, Coach, Simulator and Challenges.",
      },
    ],
    coverMotif: "rings",
  },

  // ---------- Additional ----------
  {
    id: "smart-stadium-assistant",
    status: "completed",
    title: "Smart Stadium Assistant",
    summary:
      "A stadium management system simulating real-time crowd monitoring, queue estimation, adaptive crowd scenarios and navigation recommendations.",
    tier: "additional",
    order: 5,
    categories: ["Web"],
    tags: ["HTML", "CSS", "JavaScript", "AI Simulation"],
    features: [
      "Simulated real-time crowd monitoring",
      "Queue estimation",
      "Adaptive crowd scenarios",
      "Navigation recommendations",
      "Live metrics and interactive controls for attendee management",
    ],
    links: {
      github: "https://github.com/Srijeeta977/Smart-Stadium-Assistant",
      demo: "https://srijeeta977.github.io/Smart-Stadium-Assistant/",
    },
    screenshots: [
      {
        src: "/images/shot-smart-stadium.webp",
        alt: "Screenshot of the Smart Stadium AI System dashboard: a Google Maps navigation panel, flow efficiency, system metrics and crowd-congestion readouts.",
      },
    ],
    coverMotif: "grid",
  },
  {
    id: "air-canvas",
    status: "completed",
    title: "Hand Gesture-Based Air Canvas",
    summary:
      "A real-time computer vision application using hand landmark detection and gesture recognition for touch-free drawing.",
    tier: "additional",
    order: 6,
    categories: ["Computer Vision"],
    tags: ["Python", "OpenCV", "MediaPipe"],
    features: ["Hand landmark detection", "Gesture recognition", "Dynamic canvas control", "Multi-colour interaction", "Virtual drawing"],
    links: { github: "https://github.com/Srijeeta977/Air-Canvas-Hand-Gesture" },
    screenshots: [
      {
        src: "/images/shot-air-canvas.webp",
        alt: "Screenshot of the Air Canvas application showing the words 'Air Canvas' drawn in the air on a white board and over the live camera feed, with hand landmarks visible.",
      },
    ],
    coverMotif: "strokes",
  },
  {
    id: "emotion-playlist-generator",
    status: "completed",
    title: "Emotion Detection Playlist Generator",
    summary:
      "An emotion-aware recommendation system that uses facial expression analysis for real-time mood detection and generates personalised mood-based music playlists.",
    tier: "additional",
    order: 7,
    categories: ["Computer Vision"],
    tags: ["Python", "DeepFace"],
    features: ["Facial expression analysis", "Real-time mood detection", "Mood-based playlist generation"],
    links: { github: "https://github.com/Srijeeta977/emotion-detection-playlist-ai" },
    screenshots: [
      {
        src: "/images/shot-emotion-playlist.webp",
        alt: "Screenshot of the emotion-detection playlist notebook in Google Colab, showing a captured image with the detected emotion 'surprise' beside a YouTube search for a matching playlist.",
      },
    ],
    coverMotif: "wave",
  },
];

export const featuredProjects = projects
  .filter((p) => p.tier === "featured")
  .sort((a, b) => a.order - b.order);

export const additionalProjects = projects
  .filter((p) => p.tier === "additional")
  .sort((a, b) => a.order - b.order);

/** Order of the filter chips. A category appears only if at least one project uses it. */
export const categoryOrder: ProjectCategory[] = ["GenAI", "Machine Learning", "NLP", "Computer Vision", "Web"];

export const getProject = (id: string) => projects.find((p) => p.id === id);
