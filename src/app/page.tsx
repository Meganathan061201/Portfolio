"use client";

import React from "react";
import { motion } from "framer-motion";
import { skillsData } from "@/data/portfolioData";
import SkillIcon from "@/components/common/SkillIcon";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";
import Link from "next/link";

export default function Home() {

  return (
    <div className="flex flex-col gap-10 px-6 max-w-7xl mx-auto w-full">
      {/* 1. Hero Section */}
      <section id="home" className="min-h-[65vh] flex flex-col justify-center py-2 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Hero text */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                Open to new opportunities
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl xs:text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-text-main leading-tight font-serif">
                Hi, I'm{" "}
                <span className="text-primary font-serif drop-shadow-[0_0_25px_rgba(139,92,246,0.45)] bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Meganathan
                </span>
              </h1>
              
              <div className="space-y-3.5 pt-2">
                <p className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl text-text-main font-semibold leading-relaxed">
                  Full stack developer, 1 year in — building seamless web apps that just feel right.
                </p>
                <p className="text-base xs:text-lg sm:text-xl lg:text-2xl text-text-muted leading-relaxed max-w-2xl">
                  Sleek, snappy, scalable. Because good design doesn't shout — it clicks.
                </p>
                <p className="text-lg font-bold text-text-muted/95 flex items-center gap-1.5 pt-2">
                  <span>👇 Scroll down — it gets better.</span>
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="pt-2"
            >
              <Link
                href="#contact"
                className="inline-block bg-primary hover:bg-primary-hover text-white font-semibold px-10 py-4.5 rounded-full shadow-lg shadow-primary/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-primary/40 text-base sm:text-lg"
              >
                Contact Me
              </Link>
            </motion.div>
          </div>

          {/* Hero Visual (Avatar) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-64 h-64 xs:w-72 xs:h-72 sm:w-85 sm:h-85 rounded-full border-4 border-primary/20 dark:border-primary/30 p-1.5 flex items-center justify-center overflow-hidden shadow-2xl shadow-primary/10 dark:shadow-purple-500/20 bg-bg-card/30 backdrop-blur-sm">
              {/* Decorative radial glows */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent rounded-full" />
              
              <img
                src="/developer-boy.png"
                alt="Meganathan Avatar"
                className="w-full h-full object-cover rounded-full relative z-10"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Key Metrics Summary */}
      <section className="py-4 border-y border-border-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Year of Experience", val: "1+" },
            { label: "Completed Projects", val: "5+" },
            { label: "AI Integrations", val: "3+" },
            { label: "Open Source Contribs", val: "20+" },
          ].map((metric, i) => (
            <div key={i} className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="text-4xl sm:text-5xl font-extrabold text-primary">{metric.val}</span>
              <span className="text-base sm:text-lg text-text-muted mt-1.5 font-medium">{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. About Section */}
      <AboutSection />

      {/* 4. Experience Section */}
      <ExperienceSection />

      {/* 5. Skills Categories */}
      <section id="skills" className="flex flex-col space-y-4 py-1 scroll-mt-20">
        <div className="flex flex-col items-center text-center space-y-2">
          <h2 className="text-4xl font-black tracking-widest text-text-main uppercase">SKILLS</h2>
          <p className="text-text-muted max-w-2xl text-lg leading-relaxed">
            A selection of frameworks, libraries, and utilities that form my core engineering toolkit.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 max-w-5xl mx-auto w-full">
          {skillsData.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              whileHover={{ y: -6 }}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-bg-card border border-border-custom shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 w-28 h-28 sm:w-32 sm:h-32 text-center aspect-square select-none group"
            >
              <div className="flex items-center justify-center w-12 h-12 text-primary group-hover:scale-105 transition-transform duration-200">
                <SkillIcon name={skill.name} className="w-10 h-10 sm:w-12 sm:h-12" />
              </div>
              <span className="text-sm sm:text-base font-bold text-text-main mt-4 leading-snug group-hover:text-primary transition-colors">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. Contact Section */}
      <ContactSection />
    </div>
  );
}
