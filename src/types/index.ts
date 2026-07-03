export type SkillCategory = "Frontend" | "Backend" | "Database" | "Tools" | "AI";

export interface Skill {
  name: string;
  category: SkillCategory;
  level: number; // 0 - 100
  iconName?: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  thumbnail: string;
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  problemStatement?: string;
  solution?: string;
  keyFeatures?: string[];
  challenges?: string;
  learnings?: string;
  featured: boolean;
  category: "Full Stack" | "Next.js" | "React" | "AI" | "SaaS" | "Open Source";
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // Markdown content string
  date: string;
  readingTime: string;
  tags: string[];
  category: string;
  coverImage?: string;
}
