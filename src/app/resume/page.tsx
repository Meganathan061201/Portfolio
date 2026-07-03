"use client";

import React from "react";
import { Download, Printer, ArrowLeft, Mail, Phone, MapPin, Globe } from "lucide-react";
import { Github, Linkedin } from "@/components/common/Icons";
import Link from "next/link";
import { experienceData, educationData, personalInfo, skillsData } from "@/data/portfolioData";

export default function ResumePage() {
  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col gap-8 w-full">
      {/* Page Header (Hidden when printing) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border-custom pb-6 no-print">
        <div className="space-y-1.5">
          <Link
            href="/"
            className="flex items-center space-x-1 text-sm text-text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>Back to Home</span>
          </Link>
          <h1 className="text-4xl font-extrabold text-text-main tracking-tight">Curriculum Vitae</h1>
          <p className="text-base text-text-muted">
            Inspect my career record or export a clean, printer-friendly layout directly to PDF.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={triggerPrint}
            className="flex items-center space-x-2 bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-4.5 py-2.5 rounded-lg transition-colors shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Resume Document Wrapper (White sheet style in print, responsive container in screen) */}
      <div className="bg-bg-card border border-border-custom shadow-lg rounded-2xl p-6 sm:p-12 text-slate-800 dark:text-slate-200 print-card print:p-0 print:border-none print:shadow-none print:text-black">
        
        {/* Name and Title Header */}
        <div className="border-b-2 border-slate-300 dark:border-slate-700 pb-6 text-center sm:text-left print:border-slate-400">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight print:text-black print:text-4xl">
            Meganathan
          </h2>
          <h3 className="text-xl font-semibold text-primary mt-1.5 print:text-slate-800">
            Full Stack Developer & AI Engineer
          </h3>
          <p className="text-base text-text-muted mt-2.5 max-w-3xl leading-relaxed print:text-slate-700">
            Detail-oriented Full Stack Developer at V-Accel AI Dynamic Pvt Ltd with a B.E. in EEE. Experienced building performant React layouts, Node.js APIs, and AI-integrated web applications with TypeScript.
          </p>
        </div>

        {/* Contact/Bio Metadata */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 text-sm text-text-muted mt-4 border-b border-border-custom pb-4 print:text-slate-800 print:grid-cols-3">
          <div className="flex items-center space-x-2">
            <Mail className="w-4 h-4 text-text-muted print:text-black" />
            <span>{personalInfo.email}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="w-4 h-4 text-text-muted print:text-black" />
            <span>{personalInfo.phoneDisplay}</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-text-muted print:text-black" />
            <span>Vaniyambadi, Tamil Nadu</span>
          </div>
          <div className="flex items-center space-x-2">
            <Globe className="w-4 h-4 text-text-muted print:text-black" />
            <span>mega.dev</span>
          </div>
          <div className="flex items-center space-x-2">
            <Github className="w-4 h-4 text-text-muted print:text-black" />
            <span>github.com/mega</span>
          </div>
          <div className="flex items-center space-x-2">
            <Linkedin className="w-4 h-4 text-text-muted print:text-black" />
            <span>linkedin.com/in/mega</span>
          </div>
        </div>

        {/* Main Resume Content Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-6">
          
          {/* Left Side: Experience */}
          <div className="md:col-span-8 space-y-6">
            <h4 className="text-base font-bold uppercase tracking-wider text-slate-900 dark:text-slate-50 border-b border-slate-300 dark:border-slate-700 pb-1 print:text-black print:border-slate-400">
              Work Experience
            </h4>

            <div className="space-y-6">
              {experienceData.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h5 className="font-bold text-base text-slate-900 dark:text-slate-100 print:text-black">
                      {exp.role}
                    </h5>
                    <span className="text-sm font-mono font-bold text-text-muted print:text-slate-800">
                      {exp.duration}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-primary">{exp.company}</div>
                  
                  <ul className="space-y-1.5 text-sm text-text-muted list-disc list-inside leading-relaxed print:text-slate-800">
                    {exp.responsibilities.slice(0, 2).map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="font-semibold text-slate-800 dark:text-slate-300 print:text-black">
                        Achievement: {ach}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Skills, Certifications, Education */}
          <div className="md:col-span-4 space-y-6">
            
            {/* Technical Skills Summarized */}
            <div className="space-y-3">
              <h4 className="text-base font-bold uppercase tracking-wider text-slate-900 dark:text-slate-50 border-b border-slate-300 dark:border-slate-700 pb-1 print:text-black print:border-slate-400">
                Skills Profile
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {skillsData.map((skill) => (
                  <span
                    key={skill.name}
                    className="text-xs font-semibold px-2 py-0.5 rounded bg-bg-base border border-border-custom text-text-muted print:border-slate-400 print:text-black"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Academic Background */}
            <div className="space-y-3">
              <h4 className="text-base font-bold uppercase tracking-wider text-slate-900 dark:text-slate-50 border-b border-slate-300 dark:border-slate-700 pb-1 print:text-black print:border-slate-400">
                Education
              </h4>
              <div className="space-y-2 text-sm">
                <div>
                  <div className="font-bold text-slate-900 dark:text-slate-100 print:text-black">
                    {educationData.degree}
                  </div>
                  <div className="text-text-muted print:text-slate-800">
                    {educationData.institution}, {educationData.location} · {educationData.duration}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
