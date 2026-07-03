"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import { Sun, Moon, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", path: "#home" },
  { name: "About", path: "#about" },
  { name: "Experience", path: "#experience" },
  { name: "Skills", path: "#skills" },
  { name: "Contact", path: "#contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  // Listen to scroll events to apply active nav highlighting
  useEffect(() => {
    const sections = ["home", "about", "experience", "skills", "contact"];
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px",
      threshold: 0,
    };
     
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu when page changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-effect py-4 shadow-lg shadow-black/5"
          : "bg-transparent py-6"
      } no-print`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="header-logo font-logo text-3xl sm:text-4xl md:text-5xl font-bold leading-none hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          Meganathan
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const sectionId = link.path.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <Link
                key={link.path}
                href={link.path}
                className="relative text-base sm:text-lg font-semibold transition-colors hover:text-primary py-1"
              >
                <span className={isActive ? "text-primary" : "text-text-muted hover:text-text-main"}>
                  {link.name}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          {/* Theme Toggle Switch */}
          <button
            onClick={toggleTheme}
            className="relative w-12 h-6 rounded-full bg-slate-200 dark:bg-purple-950/40 border border-slate-300 dark:border-purple-800/40 p-0.5 transition-colors duration-300 cursor-pointer flex items-center"
            aria-label="Toggle Theme"
          >
            <div
              className={`w-4.5 h-4.5 rounded-full bg-white dark:bg-purple-500 shadow-md flex items-center justify-center transition-transform duration-300 ${
                theme === "dark" ? "translate-x-6" : "translate-x-0.5"
              }`}
            >
              {theme === "light" ? (
                <Sun className="w-2.5 h-2.5 text-yellow-500" />
              ) : (
                <Moon className="w-2.5 h-2.5 text-white fill-white" />
              )}
            </div>
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center space-x-4 md:hidden">
          {/* Mobile Theme Toggle Switch */}
          <button
            onClick={toggleTheme}
            className="relative w-11 h-5.5 rounded-full bg-slate-200 dark:bg-purple-950/40 border border-slate-300 dark:border-purple-800/40 p-0.5 transition-colors duration-300 cursor-pointer flex items-center"
            aria-label="Toggle Theme"
          >
            <div
              className={`w-4 h-4 rounded-full bg-white dark:bg-purple-500 shadow-md flex items-center justify-center transition-transform duration-300 ${
                theme === "dark" ? "translate-x-5.5" : "translate-x-0.5"
              }`}
            >
              {theme === "light" ? (
                <Sun className="w-2 h-2 text-yellow-500" />
              ) : (
                <Moon className="w-2 h-2 text-white fill-white" />
              )}
            </div>
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full border border-border-custom hover:bg-bg-card"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden glass-effect border-t border-border-custom shadow-xl overflow-hidden mt-4"
          >
            <nav className="flex flex-col py-6 px-8 space-y-4">
              {navLinks.map((link) => {
                const sectionId = link.path.substring(1);
                const isActive = activeSection === sectionId;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`text-lg font-medium py-2 transition-colors ${
                      isActive ? "text-primary border-l-2 border-primary pl-3" : "text-text-muted hover:text-text-main"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

            
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
