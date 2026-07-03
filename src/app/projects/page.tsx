"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ExternalLink, ArrowRight } from "lucide-react";
import { Github } from "@/components/common/Icons";
import { projectsData } from "@/data/portfolioData";
import Link from "next/link";

type ProjectCategory = "All" | "Full Stack" | "Next.js" | "React" | "AI" | "SaaS" | "Open Source";

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const categories: ProjectCategory[] = ["All", "Full Stack", "Next.js", "React", "AI", "SaaS", "Open Source"];

  // Filter projects by both search query and active tab
  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesSearch = 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = 
        activeCategory === "All" || 
        project.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col gap-8 w-full">
      {/* Page Header */}
      <div className="space-y-3">
        <span className="text-base font-bold text-primary uppercase tracking-widest">Showcase</span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-text-main">
          Project Case Studies
        </h1>
        <p className="text-text-muted text-lg max-w-2xl">
          Search and inspect architectural layouts, custom generative integrations, and core utility services.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border-custom">
        {/* Search Input */}
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by name, stack, or context..."
            className="w-full bg-bg-card text-base text-text-main pl-10 pr-4 py-2.5 rounded-xl border border-border-custom focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold border transition-all ${
                activeCategory === cat
                  ? "bg-primary border-primary text-white shadow"
                  : "bg-bg-card border-border-custom text-text-muted hover:border-text-main"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, i) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              key={project.slug}
              className="group flex flex-col bg-bg-card border border-border-custom rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
            >
              {/* Graphic Banner */}
              <div className="h-44 bg-gradient-to-br from-primary/5 via-accent/5 to-purple-500/5 border-b border-border-custom relative flex items-center justify-center p-6 overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />
                <div className="absolute top-2 left-2 flex gap-1">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-bg-card border border-border-custom text-accent font-bold">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-primary font-bold">
                      Featured
                    </span>
                  )}
                </div>

                <div className="text-center space-y-2 relative">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-bg-card border border-border-custom flex items-center justify-center text-primary font-bold shadow-sm group-hover:scale-110 transition-transform">
                    {project.title.charAt(0)}
                  </div>
                  <span className="text-xs font-mono text-text-muted tracking-wide block">
                    {project.slug}.dev
                  </span>
                </div>
              </div>

              {/* Details Info */}
              <div className="p-6 flex flex-col flex-1 space-y-3">
                <div className="space-y-1.5">
                  <h3 className="font-bold text-xl text-text-main group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-base text-text-muted line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-bg-base border border-border-custom text-text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer Links */}
                <div className="pt-3 mt-auto border-t border-border-custom flex items-center justify-between">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-sm font-bold text-primary hover:text-primary-hover flex items-center space-x-1"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <div className="flex items-center space-x-3 text-text-muted">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-text-main transition-colors"
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-text-main transition-colors"
                        aria-label="Live Demo Link"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="col-span-full py-16 text-center">
            <p className="text-text-muted text-sm font-medium">No projects found matching the filters or query.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
