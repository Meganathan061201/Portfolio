import { Skill, Project, Experience, Education } from "@/types";

export const personalInfo = {
  email: "meganathan1206@gmail.com",
  phone: "9597594581",
  phoneDisplay: "+91 95975 94581",
};

export const skillsData: Skill[] = [
  // Frontend
  { name: "Next.js", category: "Frontend", level: 92 },
  { name: "React", category: "Frontend", level: 95 },
  { name: "TypeScript", category: "Frontend", level: 90 },
  { name: "JavaScript", category: "Frontend", level: 95 },
  { name: "Tailwind CSS", category: "Frontend", level: 93 },
  // Backend
  { name: "Node.js", category: "Backend", level: 88 },
  { name: "Express.js", category: "Backend", level: 85 },
  { name: "REST APIs", category: "Backend", level: 90 },
  { name: "GraphQL", category: "Backend", level: 78 },
  // Database
  { name: "PostgreSQL", category: "Database", level: 85 },
  { name: "MongoDB", category: "Database", level: 82 },
  { name: "MySQL", category: "Database", level: 80 },
  // Tools
  { name: "Git & GitHub", category: "Tools", level: 90 },
  { name: "Docker", category: "Tools", level: 75 },
  { name: "Postman & Swagger", category: "Tools", level: 88 },
  // AI
  { name: "OpenAI API", category: "AI", level: 85 },
  { name: "Gemini API", category: "AI", level: 88 },
  { name: "Prompt Engineering", category: "AI", level: 90 },
];

export const projectsData: Project[] = [
  {
    slug: "ai-resume-builder",
    title: "AI-Powered Resume Builder",
    description: "A comprehensive SaaS platform that optimizes and tailors resumes based on target job descriptions.",
    longDescription: "An intelligent platform designed to help job seekers bypass automated applicant tracking systems (ATS) by contextually rewriting resumes. Leveraging advanced generative language models, it scans job descriptions, extracts essential keywords, and modifies sections dynamically to match job requirements while maintaining authentic experience records.",
    thumbnail: "/projects/resume-builder.png",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "OpenAI API", "Prisma"],
    githubUrl: "https://github.com/mega/ai-resume-builder",
    liveDemoUrl: "https://resume-builder.mega.dev",
    featured: true,
    category: "AI",
    problemStatement: "Most recruiters use automated ATS screeners that discard over 70% of qualified resumes because they lack specific wording matches. Candidates manually editing resumes for every job application waste hours of tedious editing time.",
    solution: "We built an interactive, web-based builder where users upload standard resumes. Using semantic processing via OpenAI, the engine analyzes the user's career path alongside a job description, then highlights keywords and suggests context-specific bullet points.",
    keyFeatures: [
      "ATS Scoring System: Immediate numerical scoring indicating compliance with target descriptions.",
      "Real-time Editor: WYSIWYG editor highlighting suggested industry verbs and technical keywords.",
      "Instant PDF Generation: Generates highly clean, parser-friendly resumes with modern styling.",
      "Subscription Billing: Integrations for payment management using Stripe."
    ],
    challenges: "Handling nested paragraph flow layouts in React without introducing lag. High API cost and latency for LLM rewrites.",
    learnings: "Implemented dynamic input buffering and custom caching of resume tokens to reduce API invocations by 40%. Learned the value of clean DOM structures for headless PDF generators."
  },
  {
    slug: "neural-orchestrator",
    title: "Neural Agentic Orchestrator",
    description: "An open-source multi-agent system executing collaborative software engineering processes.",
    longDescription: "A developer tool designed to orchestrate cooperative processes among autonomous AI agents. The orchestrator spawns agents specialized in testing, linting, architecture, and coding, resolving errors in real-time by feeding compiler output directly back into the LLM system loops.",
    thumbnail: "/projects/agent-orchestrator.png",
    techStack: ["Node.js", "TypeScript", "Gemini API", "Docker", "Shell scripting"],
    githubUrl: "https://github.com/mega/neural-agent-orchestrator",
    liveDemoUrl: "https://orchestrator.mega.dev",
    featured: true,
    category: "Open Source",
    problemStatement: "Single AI agents often make recursive logic errors or fail when code environments do not match. Manual developer oversight is required to read logs, execute lints, and guide code correction.",
    solution: "A supervisor-worker architectural loop where a supervisor agent compiles plans, delegates files to worker agents, compiles the result, runs checks in sandboxed Docker containers, and passes error dumps back to the editor agent until the build succeeds.",
    keyFeatures: [
      "Sandboxed Executions: Uses short-lived Docker containers to build and compile code safely.",
      "Context Sharding: Dynamically extracts only relevant module definitions to prevent context token overflow.",
      "Mermaid Diagram Generation: Automatically renders architecture paths generated from code modifications."
    ],
    challenges: "Synchronizing state across multiple concurrent agents and avoiding API rate-limiting blocks during intensive loops.",
    learnings: "Created a token bucket rate-limiter wrapper around LLM requests and structured state updates using reactive event queues, resolving asynchronous race conditions."
  },
  {
    slug: "realtime-chat-engine",
    title: "Distributed Chat Engine",
    description: "High-performance messaging pipeline handling hundreds of concurrent rooms and channels.",
    longDescription: "A secure, lightning-fast messaging web app. Implements state persistence, status indicator signals, real-time typing indicators, and image/file sharing over socket pipelines with optimistic frontend state updates for an instantaneous user experience.",
    thumbnail: "/projects/chat-engine.png",
    techStack: ["React", "Express.js", "TypeScript", "MongoDB", "Socket.io", "Redis", "AWS S3"],
    githubUrl: "https://github.com/mega/distributed-chat",
    liveDemoUrl: "https://chat.mega.dev",
    featured: true,
    category: "Full Stack",
    problemStatement: "Typical socket-based chat projects suffer from connection losses, message ordering errors under poor network conditions, and high DB write overhead.",
    solution: "A dual-layer messaging store utilizing Redis as an memory-cache write buffer and MongoDB for persistent historical storage, backed by message sequence IDs to guarantee absolute packet delivery order.",
    keyFeatures: [
      "Optimistic UI Updates: Instantly appends sent items with automatic retry queues for failed sockets.",
      "Connection Recovery: Automatically syncs missed packets upon reconnection utilizing server-side log counters.",
      "Media Processing: Integrates directly with S3 to sign upload urls and dynamically optimize image assets."
    ],
    challenges: "Preventing layout jitter during fast scroll updates and managing Redis connection pools under extreme stress.",
    learnings: "Designed React virtualized lists for chat streams to render only visible nodes, saving heavy DOM paint actions. Leveraged Redis Pub/Sub for scale-out capability across server clusters."
  },
  {
    slug: "analytics-pipeline",
    title: "SaaS Analytics Pipeline",
    description: "Interactive real-time pipeline monitoring visitor analytics, download conversions, and user clicks.",
    longDescription: "A lightweight dashboard tracking clicks and form conversions. Provides detailed conversion charts and graphs without using heavy tracking scripts, respecting visitor privacy while delivering operational conversion insights.",
    thumbnail: "/projects/analytics.png",
    techStack: ["Next.js", "React", "Chart.js", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://github.com/mega/analytics-pipeline",
    liveDemoUrl: "https://analytics.mega.dev",
    featured: false,
    category: "SaaS",
    problemStatement: "Third-party analytics tools are often blocked by adblockers, inject large Javascript scripts, and leak visitor data to ad tracking networks.",
    solution: "A custom API route system counting events with clean, server-side geolocation resolutions and zero-cookie client-side logging. Insights are loaded on an internal dashboard using performant charts.",
    keyFeatures: [
      "Privacy Compliant: Collects analytics without capturing PII or creating user cookie footprints.",
      "Visual Graphs: Utilizes React wrapper around Chart.js to build interactive SVG data widgets.",
      "CSV Exporting: Fast database queries enabling raw event exports."
    ],
    challenges: "Preventing write-locks on PostgreSQL under high traffic spike events.",
    learnings: "Implemented bulk insert queues aggregating rows in serverless function memory, committing in batch sizes rather than single write transactions."
  }
];

export const educationData: Education = {
  degree: "B.E. in Electrical and Electronics Engineering (EEE)",
  institution: "Priyadarshini Engineering College",
  location: "Vaniyambadi",
  duration: "May 2019 - July 2023",
};

export const experienceData: Experience[] = [
  {
    id: "exp-1",
    company: "V-Accel AI Dynamic Pvt Ltd",
    role: "Full Stack Developer",
    duration: "Aug 2025 - Present",
    responsibilities: [
      "Develop and maintain full stack web applications for AI-driven products.",
      "Build responsive frontends with React, Next.js, and TypeScript.",
      "Design and integrate REST APIs with Node.js and database layers.",
    ],
    achievements: [
      "Contributing to production features across the frontend and backend stack.",
      "Working with AI integrations and modern development workflows.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "Git"],
  },
  {
    id: "exp-2",
    company: "Full Stack Developer Course",
    role: "Full Stack Developer",
    duration: "May 2024 - Feb 2025",
    responsibilities: [
      "Completed intensive training in modern full stack web development.",
      "Built responsive frontends with React, Next.js, and Tailwind CSS.",
      "Developed REST APIs with Node.js and worked with PostgreSQL and MongoDB.",
    ],
    achievements: [
      "Delivered multiple full stack portfolio and capstone projects.",
      "Gained hands-on experience with TypeScript, Git, and AI API integrations.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "Tailwind CSS", "Git"],
  },
];
