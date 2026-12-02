export const currentProject = {
    name: "Poiesis",
    tagline: "Local-First, Voice-First Personal AI Execution Layer",
    status: "In Active Development",
    description: "A local-first, voice-first personal execution layer that turns spoken thoughts into deterministic actions without breaking workflow. Powered by sub-second voice interaction, fast System-1 routing, and an autonomous multi-agent hierarchy.",
    tech: ["Silero VAD", "WebSockets", "Fast Intent Routing", "Multi-Agent Loop", "Local SQLite", "Python", "React"],
    github: "https://github.com/axioluma/poiesis-ai.git",
    progressPath: "/poiesis",
    image: "/projects/poiesis/poiesis-hud.png",
    architectureImage: "",
    demoMedia: "",
    gallery: [
        { src: "/projects/poiesis/poiesis-hud.png", label: "Desktop HUD" }
    ]
};

// Non-AI / Full-Stack & Systems projects (Upper carousel)
export const FullStackProjects = [
    "Sweety-Blood-Glucose-Tracker",
    "qualify",
    "backkit",
    "slate",
    "pabble",
    "tinybreak",
    "MiniTree",
    "Recipe-app",
    "Floodsensing_site",
    "EatoMoji",
    "RPS-Duel",
    "currency-converter"
];

// AI & Machine Learning projects (Lower carousel)
export const AIProjects = [
    "pawsense",
    "VideoGen-Studio",
    "Business-AI-Chatbot",
    "Image-Classification-project",
    "Genetic-Algorithm-and-ML"
];

export const ProjectName = [
    ...FullStackProjects,
    ...AIProjects
];

export const GitHUB_UserName = "avinashboruah";

// Optional: Override any project's description locally here anytime.
// If empty, it automatically pulls the description from your GitHub repo.
export const ProjectDescriptions = {
    // Example:
    // "pawsense": "AI-powered dog breed detector built with FastAPI, Next.js, and PyTorch.",
};

// Fallback metadata used when GitHub repo description or topics are empty/offline.
export const ProjectFallbacks = {
    "sweety-blood-glucose-tracker": {
        description: "Personal glucose logbook for structured daily check-ins, post-meal tracking, and daily/monthly glucose trend reports.",
        tech: ["React", "Node.js", "PostgreSQL", "Recharts", "Docker"]
    },
    "business-ai-chatbot": {
        description: "Multi-tenant AI chatbot backend and embeddable widget for small businesses with an isolated RAG knowledge engine.",
        tech: ["Node.js", "Express", "RAG", "JavaScript", "Nodemailer"]
    },
    "pabble": {
        description: "Client-side neo-brutalist notebook and community board that turns scattered thoughts into soft notebook-style cards.",
        tech: ["React", "Vite", "Firebase", "Tailwind CSS", "localStorage"]
    },
    "tinybreak": {
        description: "Playful low-poly interactive micro-break and puzzle platform built for quick visual refreshers.",
        tech: ["React", "Vite", "Lottie", "JavaScript", "Lucide"]
    },
    "floodsensing_site": {
        description: "Flood sensing web platform providing environmental monitoring, water-level awareness, and alert visibility.",
        tech: ["React", "Node.js", "Tailwind CSS", "JavaScript"]
    },
    "rps-duel": {
        description: "Interactive Rock-Paper-Scissors duel game with score tracking and clean responsive UI.",
        tech: ["HTML", "CSS", "JavaScript"]
    },
    "currency-converter": {
        description: "Lightweight currency converter web application for quick exchange-rate calculations.",
        tech: ["HTML", "CSS", "JavaScript"]
    },
    "videogen-studio": {
        description: "Local-first AI video generation studio for generating and editing videos on your machine using open-weight models.",
        tech: ["Python", "FastAPI", "TypeScript", "React", "AI Video"]
    },
    "genetic-algorithm-and-ml": {
        description: "Final year project exploring Genetic Algorithms paired with Machine Learning optimization workflows.",
        tech: ["Python", "Machine Learning", "Genetic Algorithm"]
    }
};

// Local screenshots and demo previews keyed by lowercase repo name.
export const ProjectMedia = {
    "sweety-blood-glucose-tracker": {
        thumbnail: "/projects/sweety/02-dashboard.png",
        demo: {
            src: "/projects/sweety/demo.gif",
            label: "App Walkthrough"
        },
        images: [
            { src: "/projects/sweety/02-dashboard.png", label: "Dashboard" },
            { src: "/projects/sweety/03-reports-daily.png", label: "Daily Reports" },
            { src: "/projects/sweety/04-reports-monthly-trend.png", label: "Monthly Trend" },
            { src: "/projects/sweety/01-login.png", label: "Sign In" }
        ]
    }
};
