"use client";

import React from "react";
import { Briefcase, GraduationCap, CheckCircle2, Heart } from "lucide-react";
import { educationData, experienceData } from "@/data/portfolioData";

export default function AboutSection() {
  const milestones = [
    {
      type: "work",
      title: experienceData[0].role,
      organization: experienceData[0].company,
      date: experienceData[0].duration,
      description: experienceData[0].responsibilities[0],
      icon: <Briefcase className="w-5 h-5 text-purple-500" />,
    },
    {
      type: "training",
      title: experienceData[1].role,
      organization: experienceData[1].company,
      date: experienceData[1].duration,
      description: experienceData[1].responsibilities[0],
      icon: <Briefcase className="w-5 h-5 text-accent" />,
    },
    {
      type: "education",
      title: educationData.degree,
      organization: `${educationData.institution}, ${educationData.location}`,
      date: educationData.duration,
      description: "Completed undergraduate studies in electrical and electronics engineering.",
      icon: <GraduationCap className="w-5 h-5 text-primary" />,
    },
  ];

  return (
    <section id="about" className="py-12 border-t border-border-custom scroll-mt-20">
      <div className="max-w-5xl mx-auto flex flex-col gap-10 w-full">
        {/* Introduction */}
        <div className="flex flex-col space-y-6">
          <div className="space-y-2">
            <span className="text-base font-bold text-primary uppercase tracking-widest">About Me</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-text-main">
              My Journey & Background
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-2 space-y-4 text-text-muted leading-relaxed text-lg">
              <p>
                Hi, I&apos;m Meganathan! I&apos;m a Full Stack Developer at V-Accel AI Dynamic Pvt Ltd, with a B.E. in Electrical and Electronics Engineering from Priyadarshini Engineering College, Vaniyambadi. I build reliable, high-performance web applications across the stack.
              </p>
              <p>
                After completing a Full Stack Developer course in 2024–2025, I joined V-Accel to work on AI-driven products — crafting UIs in React and Next.js, building APIs with Node.js, and integrating modern AI workflows into production software.
              </p>
              <p>
                I believe in writing clean, well-tested TypeScript code, adhering strictly to standards-compliant accessibility guidelines, and prioritizing fast server response cycles.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-bg-card border border-border-custom flex flex-col space-y-4">
              <h3 className="font-bold text-text-main text-lg flex items-center space-x-2">
                <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                <span>Core Values</span>
              </h3>
              <ul className="space-y-2.5 text-base text-text-muted">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Performance First</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Accessibility Compliant</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Type-Safe Codebases</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Continuous Learning</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Career Timeline */}
        <div className="flex flex-col space-y-8 pt-4">
          <h3 className="text-3xl font-bold text-text-main">Milestone Timeline</h3>

          <div className="relative border-l border-border-custom ml-3 md:ml-6 space-y-8">
            {milestones.map((item, i) => (
              <div key={i} className="relative pl-8 md:pl-12">
                {/* Icon Marker */}
                <div className="absolute -left-4 top-1 w-8 h-8 rounded-full bg-bg-card border border-border-custom flex items-center justify-center shadow shadow-black/5">
                  {item.icon}
                </div>

                {/* Box Details */}
                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h4 className="font-bold text-xl text-text-main hover:text-primary transition-colors">
                      {item.title}
                    </h4>
                    <span className="text-sm font-mono font-bold text-text-muted px-2 py-0.5 rounded bg-bg-base border border-border-custom self-start sm:self-auto">
                      {item.date}
                    </span>
                  </div>
                  <h5 className="text-base font-semibold text-primary">
                    {item.organization}
                  </h5>
                  <p className="text-base text-text-muted leading-relaxed max-w-3xl">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
