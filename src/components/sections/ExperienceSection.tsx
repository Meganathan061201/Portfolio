"use client";

import React from "react";
import { Briefcase, CheckCircle2, Award, Calendar } from "lucide-react";
import { experienceData } from "@/data/portfolioData";
import { motion } from "framer-motion";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-12 border-t border-border-custom scroll-mt-20">
      <div className="max-w-5xl mx-auto flex flex-col gap-8 w-full">
        {/* Intro Header */}
        <div className="space-y-3">
          <span className="text-base font-bold text-primary uppercase tracking-widest">Career History</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-text-main">
            Professional Experience
          </h2>
          <p className="text-text-muted text-lg max-w-2xl">
            Detailed log of employment, training milestones, and technical achievements.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l border-border-custom ml-3 md:ml-6 space-y-8">
          {experienceData.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Icon Marker */}
              <div className="absolute -left-4 top-1 w-8 h-8 rounded-full bg-bg-card border border-border-custom flex items-center justify-center shadow shadow-black/5 group-hover:border-primary transition-colors">
                <Briefcase className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" />
              </div>

              {/* Content Card */}
              <div className="p-6 rounded-2xl bg-bg-card border border-border-custom hover:border-primary/20 shadow-sm hover:shadow-md transition-all duration-300 space-y-6">
                {/* Header Title Info */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-2xl text-text-main group-hover:text-primary transition-colors">
                      {exp.role}
                    </h3>
                    <h4 className="text-base font-semibold text-primary mt-0.5">{exp.company}</h4>
                  </div>
                  
                  <span className="flex items-center space-x-1.5 text-sm font-mono font-bold text-text-muted px-2.5 py-1 rounded-full bg-bg-base border border-border-custom self-start sm:self-auto">
                    <Calendar className="w-3.5 h-3.5 text-text-muted" />
                    <span>{exp.duration}</span>
                  </span>
                </div>

                {/* Responsibilities */}
                <div className="space-y-2">
                  <h5 className="text-sm font-bold uppercase tracking-wider text-text-muted">Responsibilities</h5>
                  <ul className="space-y-2.5 text-base text-text-muted">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start space-x-2.5 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Achievements */}
                <div className="space-y-2">
                  <h5 className="text-sm font-bold uppercase tracking-wider text-text-muted">Key Achievements</h5>
                  <ul className="space-y-2 text-base text-text-muted">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="flex items-start space-x-2.5 leading-relaxed">
                        <Award className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="font-medium text-text-main">{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Tag Deck */}
                <div className="pt-4 border-t border-border-custom flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-bg-base border border-border-custom text-text-muted hover:border-primary hover:text-primary transition-colors duration-150"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
