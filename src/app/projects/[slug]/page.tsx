import React from "react";
import { projectsData } from "@/data/portfolioData";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, ShieldAlert, CheckCircle, Lightbulb, Blocks } from "lucide-react";
import { Github } from "@/components/common/Icons";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static parameters for build pre-rendering
export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetail({ params }: PageProps) {
  const resolvedParams = await params;
  const project = projectsData.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col gap-10 w-full">
      {/* Back Link */}
      <div>
        <Link
          href="/projects"
          className="flex items-center space-x-1 text-sm font-semibold text-text-muted hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Project Header Card */}
      <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-accent/5 to-purple-500/10 border border-primary/20 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="space-y-3 relative">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-bg-card border border-border-custom text-accent font-bold">
            {project.category}
          </span>
          <h1 className="text-3xl font-extrabold text-text-main tracking-tight">{project.title}</h1>
          <p className="text-sm text-text-muted max-w-xl leading-relaxed">{project.description}</p>
        </div>

        <div className="flex items-center space-x-3 relative">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 bg-bg-card border border-border-custom hover:border-text-muted text-text-main font-semibold px-4 py-2.5 rounded-xl text-xs transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 bg-primary hover:bg-primary-hover text-white font-semibold px-4 py-2.5 rounded-xl text-xs transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>

      {/* Case Study Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        {/* Left 2 Columns: Problem, Solution, Features, Learnings */}
        <div className="md:col-span-2 space-y-8">
          {/* Overview */}
          {project.longDescription && (
            <div className="space-y-2.5">
              <h2 className="text-xl font-bold text-text-main">Project Overview</h2>
              <p className="text-sm text-text-muted leading-relaxed">{project.longDescription}</p>
            </div>
          )}

          {/* Problem Statement */}
          {project.problemStatement && (
            <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/10 space-y-3">
              <h3 className="font-bold text-red-500 flex items-center space-x-2 text-sm uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" />
                <span>The Problem</span>
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">{project.problemStatement}</p>
            </div>
          )}

          {/* Solution */}
          {project.solution && (
            <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 space-y-3">
              <h3 className="font-bold text-emerald-500 flex items-center space-x-2 text-sm uppercase tracking-wider">
                <CheckCircle className="w-4 h-4" />
                <span>The Solution</span>
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">{project.solution}</p>
            </div>
          )}

          {/* Key Features */}
          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-text-main">Key Features</h3>
              <ul className="space-y-3">
                {project.keyFeatures.map((feat, i) => {
                  const [title, desc] = feat.split(":");
                  return (
                    <li key={i} className="flex items-start space-x-3 text-sm text-text-muted leading-relaxed">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>
                        <strong className="text-text-main">{title}</strong>
                        {desc ? `:${desc}` : ""}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Challenges & Learnings */}
          {(project.challenges || project.learnings) && (
            <div className="space-y-6 pt-4 border-t border-border-custom">
              {project.challenges && (
                <div className="space-y-2.5">
                  <h3 className="text-lg font-bold text-text-main">Engineering Challenges</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{project.challenges}</p>
                </div>
              )}
              {project.learnings && (
                <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10 space-y-2.5">
                  <h3 className="font-bold text-primary flex items-center space-x-2 text-sm uppercase tracking-wider">
                    <Lightbulb className="w-4 h-4" />
                    <span>Key Learnings</span>
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">{project.learnings}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right 1 Column: Tech Stack & Architecture metadata */}
        <div className="space-y-6">
          {/* Tech Stack */}
          <div className="p-6 rounded-2xl bg-bg-card border border-border-custom space-y-4">
            <h3 className="font-bold text-text-main text-sm uppercase tracking-wider flex items-center space-x-2 border-b border-border-custom pb-2">
              <Blocks className="w-4 h-4 text-primary" />
              <span>Technology Stack</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono font-medium px-2.5 py-1 rounded bg-bg-base border border-border-custom text-text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Live Deployment Details */}
          <div className="p-6 rounded-2xl bg-bg-card border border-border-custom space-y-3">
            <h4 className="font-bold text-text-main text-xs uppercase tracking-wider">Project Logistics</h4>
            <div className="space-y-2 text-xs text-text-muted">
              <div className="flex justify-between">
                <span>Repository:</span>
                <span className="font-semibold text-text-main">Public</span>
              </div>
              <div className="flex justify-between">
                <span>License:</span>
                <span className="font-semibold text-text-main">MIT</span>
              </div>
              <div className="flex justify-between">
                <span>Deployment:</span>
                <span className="font-semibold text-text-main">Vercel Edge</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
