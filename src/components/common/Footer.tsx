"use client";

import React from "react";
import Link from "next/link";
import { Mail, ArrowUp } from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/common/Icons";
import { personalInfo } from "@/data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-custom bg-bg-card py-12 px-6 mt-auto no-print">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side: Brand */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-primary hover:opacity-90 transition-opacity"
          >
            &lt;Meganathan<span className="text-accent">.dev</span> /&gt;
          </Link>
          <p className="text-sm text-text-muted mt-2 max-w-sm">
            Building reliable, high-performance web applications and integration layers.
          </p>
        </div>

        {/* Middle: Socials */}
        <div className="flex items-center space-x-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full border border-border-custom text-text-muted hover:text-primary hover:border-primary hover:bg-bg-base transition-all duration-200"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full border border-border-custom text-text-muted hover:text-primary hover:border-primary hover:bg-bg-base transition-all duration-200"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full border border-border-custom text-text-muted hover:text-primary hover:border-primary hover:bg-bg-base transition-all duration-200"
            aria-label="Twitter Profile"
          >
            <Twitter className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-2.5 rounded-full border border-border-custom text-text-muted hover:text-primary hover:border-primary hover:bg-bg-base transition-all duration-200"
            aria-label="Send Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        {/* Right Side: Back to Top */}
        <div className="flex flex-col items-center md:items-end gap-2">
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 text-sm font-semibold text-primary hover:text-primary-hover group transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
          <span className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Meganathan. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
