export const portfolio = {
  name: "Nandini Amaravadi",
  role: "Full-Stack & AI Systems Engineer | IIITDM Jabalpur '26",
  shortRole: "CSE '26 · Backend & AI Systems",
  location: "Madhya Pradesh, India",
  phone: "+91-8008855349",
  resumeUrl: "/resume.pdf",
  github: "https://github.com/Nandinics04",
  linkedin: "https://www.linkedin.com/in/nandini-amaravadi-5a3092346",
  email: "nandiniamaravadi@gmail.com",
  education: {
    school: "IIITDM Jabalpur",
    degree: "B.Tech — Computer Science and Engineering",
    detail: "2022 – 2026",
    courses: [
      "DSA",
      "DBMS",
      "OOP",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
      "Data Engineering",
    ],
  },
  skills: [
    {
      name: "Programming",
      icon: "code",
      items: ["C", "C++", "Python", "Java", "JavaScript", "HTML", "CSS", "PHP"],
    },
    {
      name: "Frameworks",
      icon: "layers",
      items: ["ReactJS", "Node.js", "NestJS", "Express.js", "LangChain", "LangGraph"],
    },
    {
      name: "AI / LLMs",
      icon: "sparkles",
      items: ["Generative AI", "Agentic AI", "Tool Calling", "RAG", "MCP", "Claude", "Ollama", "AI Guardrails"],
    },
    {
      name: "Cloud & DevOps",
      icon: "cloud",
      items: ["AWS", "Docker", "Kubernetes", "CI/CD", "Git", "GitHub"],
    },
    {
      name: "System Design",
      icon: "network",
      items: ["System Design", "LLD", "Microservices", "Microfrontends"],
    },
    {
      name: "Data & Tools",
      icon: "database",
      items: ["MySQL", "MongoDB", "Qdrant", "Neo4j", "ETL", "Data Modeling"],
    },
  ],
  projects: [
    {
      id: "practiceroom",
      title: "PracticeRoom",
      period: "November 2026",
      description:
        "AI mock interview platform with timed adaptive technical and behavioral interviews, evaluation reports tailored to resume and JD, hexagonal NestJS backend, React UI, and Python voice worker.",
      pipeline: "React UI → Silero VAD → NestJS Hexagonal Core → Whisper & Kokoro TTS",
      tags: ["NestJS", "React", "Whisper", "TTS", "Docker"],
      demoUrl: "https://hirepro-nandini.fly.dev",
      githubUrl: "https://github.com/Nandinics04/PracticeRoom",
      featured: true,
    },
    {
      id: "verbatim",
      title: "Verbatim",
      period: "October 2026",
      description:
        "RAG over policy documents and speaker-attributed meetings with BM25, MiniLM, RRF, cross-encoder reranking, and LangGraph citation checks with missing-evidence abstention.",
      pipeline: "BM25 + MiniLM → RRF → Cross-Encoder → LangGraph",
      tags: ["Python", "LangGraph", "RAG", "LangSmith"],
      demoUrl: "https://verbatim-1jbl.onrender.com",
      githubUrl: "https://github.com/Nandinics04/Verbatim",
      featured: true,
    },
    {
      id: "diagnostic-booking",
      title: "Diagnostic Booking Service",
      period: "September 2026",
      description:
        "FastAPI and PostgreSQL REST backend for diagnostic test discovery, appointment booking, cancellation, and payments with JWT auth and idempotent payment webhooks.",
      pipeline: "FastAPI → PostgreSQL → SQLAlchemy → JWT → Idempotent Webhooks",
      tags: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Pytest"],
      demoUrl: "",
      githubUrl: "https://github.com/Nandinics04/diagnostic-booking-service",
      featured: true,
    },
    {
      id: "squatside",
      title: "SquatSide",
      period: "November 2026",
      description:
        "Local computer-vision coach for side-view barbell squat videos. Detects reps with MediaPipe pose, overlays joint and bar-path annotations, and grades depth against chapter rules from a YAML skill file.",
      pipeline: "Upload Video → MediaPipe Pose → Rep Detection → YAML Skill Rules → Feedback",
      tags: ["Python", "MediaPipe", "Computer Vision", "Pose Estimation"],
      demoUrl: "",
      githubUrl: "https://github.com/Nandinics04/SquatSide",
      featured: true,
    },
    {
      id: "connex",
      title: "ConneX",
      period: "September 2026",
      description:
        "React Native construction companion for project budgets, materials, task progress, catalogs, and nearby plans. Uses Clerk auth, Firebase Firestore/Storage, and Google Places with India turnkey cost estimates.",
      pipeline: "Expo App → Clerk Auth → Firestore Projects → Maps & Cost Estimates",
      tags: ["React Native", "Expo", "TypeScript", "Firebase", "Clerk"],
      demoUrl: "",
      githubUrl: "https://github.com/Nandinics04/Construction_Building_App",
      featured: true,
    },
  ],
  experience: [
    {
      company: "CampX",
      title: "Associate Software Engineer Intern",
      mode: "Onsite · Full-time",
      period: "January 2026 – June 2026",
      highlights: [
        { label: "25+ REST APIs", detail: "Mentors & Mentees module", accent: true },
        { label: "MongoDB → MySQL", detail: "Schema-safe migration", accent: false },
        { label: "10+ Storybook UI", detail: "React Blueprint design system", accent: true },
        { label: "5+ Microservices", detail: "Module Federation", accent: true },
        { label: "i18n Migration", detail: "100+ UI strings localized", accent: false },
        { label: "Attendance Reports", detail: "Aggregate present / absent metrics", accent: true },
      ],
      stack: ["NestJS", "React", "TypeScript", "MongoDB", "MySQL", "RabbitMQ", "Storybook"],
    },
    {
      company: "Hacktoberfest",
      title: "Open Source Contributor",
      mode: "Remote",
      period: "October 2023",
      highlights: [
        { label: "Pull Requests", detail: "Issues resolved across projects", accent: true },
        { label: "Code Reviews", detail: "Git workflows strengthened", accent: false },
      ],
      stack: ["Git", "GitHub", "Open Source"],
    },
  ],
  achievements: [
    { title: "JEE Mains 2022", detail: "96.8 percentile" },
    { title: "Regional Science Competition", detail: "2nd place · ₹2,000 prize · Feb 2019" },
    { title: "NSIT Indian Talent", detail: "Participation certificate" },
    { title: "ROBOXION", detail: "Robotics workshop certificate" },
  ],
  dsa: {
    title: "DSA & Competitive Programming",
    items: [
      {
        label: "LeetCode",
        value: "900+ Solved",
        url: "https://leetcode.com/u/nandini_amara",
      },
      {
        label: "CodeChef",
        value: "1447 Max Rating · 120+",
        url: "https://www.codechef.com/users/nandini_cse",
      },
    ],
  },
  learning: [
    {
      id: "programming-in-python",
      title: "Programming in Python",
      description:
        "Structured notes, examples, and practice programs covering Python fundamentals through OOP and advanced features.",
      tags: ["Python", "Fundamentals", "OOP"],
      githubUrl: "https://github.com/Nandinics04/ProgrammingInPython",
    },
    {
      id: "genai-essentials",
      title: "GenAI Essentials",
      description:
        "Applied generative AI notebooks for document loading, chunking, embeddings, retrieval, RAG prompts, and evaluation.",
      tags: ["LangChain", "RAG", "Embeddings", "Chroma"],
      githubUrl: "https://github.com/Nandinics04/GenAI-Essentials",
    },
    {
      id: "agentic-ai-essentials",
      title: "Agentic AI Essentials",
      description:
        "LangGraph learning path for chatbots, tool calling, MCP clients, checkpointed memory, and multi-agent workflows.",
      tags: ["LangGraph", "Agents", "MCP", "Tool Calling"],
      githubUrl: "https://github.com/Nandinics04/AgenticAI_Essentials",
    },
  ],
} as const;
