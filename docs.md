# PORTFOLIO WEBSITE - AI AGENT SPECIFICATION

## PROJECT OVERVIEW

Build a modern, professional, responsive, SEO-optimized personal portfolio website for a Full Stack Developer using Next.js 15, TypeScript, Tailwind CSS, Shadcn UI, and Framer Motion.

The portfolio should showcase:

- Personal Branding
- Technical Skills
- Professional Experience
- Featured Projects
- Resume
- Technical Blogs
- Contact Information

The website must be production-ready, mobile-first, highly performant, ATS-friendly, and deployable on Vercel.

---

# TECH STACK

## Core

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Shadcn UI
- Framer Motion

## Forms & Validation

- React Hook Form
- Zod

## Content

- MDX Blog System

## Email

- Resend

## Analytics

- Google Analytics
- Vercel Analytics

## Deployment

- Vercel

---

# DESIGN REQUIREMENTS

## Style

- Modern
- Minimal
- Professional
- Clean
- Developer Portfolio

## UI Principles

- Mobile First
- Responsive Design
- Smooth Animations
- Accessibility Compliant
- SEO Optimized

## Color Palette

Primary: #2563EB
Secondary: #0F172A
Accent: #14B8A6
Background: #FFFFFF
Text: #0F172A

## Typography

- Inter Font
- Clear hierarchy
- Readable spacing

---

# APPLICATION ROUTES

/
 /about
 /projects
 /projects/[slug]
 /experience
 /resume
 /blog
 /blog/[slug]
 /contact

---

# HOME PAGE

## Hero Section

Display:

- Profile Image
- Full Name
- Professional Title
- Short Introduction
- CTA Buttons

Buttons:

- Download Resume
- View Projects
- Contact Me

Example:

Hi, I'm Mega

Full Stack Developer

I build scalable web applications using Next.js, TypeScript, Node.js, PostgreSQL, and AI technologies.

---

## Skills Overview

Display skills in categorized cards.

Frontend:
- Next.js
- React
- TypeScript
- JavaScript
- Tailwind CSS

Backend:
- Node.js
- Express.js
- REST APIs

Database:
- PostgreSQL
- MySQL
- MongoDB

Tools:
- Git
- GitHub
- Docker
- Swagger
- Postman

AI:
- OpenAI
- Gemini
- Prompt Engineering

---

## Featured Projects

Display top 3 featured projects.

Each card contains:

- Thumbnail
- Title
- Description
- Technologies
- Live Demo Link
- GitHub Link

---

## Experience Highlights

Display:

- Years of Experience
- Projects Completed
- Technologies Worked With

---

## Contact CTA

Encourage visitors to get in touch.

---

# ABOUT PAGE

## Introduction

Display:

- Personal Biography
- Career Journey
- Professional Goals

---

## Skills Matrix

Categorized Skills:

Frontend
Backend
Database
Cloud
DevOps
AI

---

## Career Timeline

Display:

- Education
- Certifications
- Work Experience
- Major Achievements

---

# PROJECTS PAGE

## Features

Display all projects.

Each project card contains:

- Image
- Title
- Description
- Tech Stack
- GitHub URL
- Live Demo URL

---

## Filters

Filter By:

- Full Stack
- Next.js
- React
- AI
- SaaS
- Open Source

---

## Search

Search projects by:

- Name
- Technology

---

# PROJECT DETAILS PAGE

Route:

/projects/[slug]

Display:

## Hero

- Banner Image
- Project Name

## Overview

Project Description

## Problem Statement

Describe business problem solved.

## Solution

Describe implemented solution.

## Key Features

List all features.

## Tech Stack

Show technologies used.

## Architecture

Display architecture diagram.

## Screenshots

Project gallery.

## Demo Video

Embedded video.

## Challenges

Challenges faced.

## Learnings

Lessons learned.

## Links

- GitHub
- Live Demo

---

# EXPERIENCE PAGE

Display timeline-based experience.

Each experience includes:

- Company Name
- Role
- Duration
- Responsibilities
- Achievements
- Technologies Used

---

# RESUME PAGE

Display:

- Resume Preview
- Download Resume Button

Support PDF Viewer.

---

# BLOG PAGE

Display all blogs.

Each blog contains:

- Cover Image
- Title
- Excerpt
- Date
- Reading Time
- Tags

---

## Search

Search by title or content.

---

## Filter

Filter by category.

---

# BLOG DETAIL PAGE

Render MDX content.

Support:

- Code Blocks
- Syntax Highlighting
- Images
- Tables
- Callouts

Features:

- Table of Contents
- Reading Progress Bar
- Related Articles

---

# CONTACT PAGE

## Contact Form

Fields:

- Name
- Email
- Subject
- Message

Validation:

- Required Fields
- Email Validation

---

## Social Links

Display:

- GitHub
- LinkedIn
- Twitter/X
- Email

---

# GLOBAL FEATURES

## Dark Mode

Support:

- Light Theme
- Dark Theme

Persist user preference.

---

## SEO

Implement:

- Metadata API
- Open Graph
- Twitter Cards
- Robots.txt
- Sitemap.xml
- Canonical URLs

---

## Performance

Requirements:

- Lighthouse Score 95+
- Image Optimization
- Lazy Loading
- Dynamic Imports
- Server Components

---

## Accessibility

Implement:

- Keyboard Navigation
- Screen Reader Support
- ARIA Labels
- Proper Color Contrast

---

# ANIMATIONS

Use Framer Motion.

Animations:

- Fade In
- Slide Up
- Stagger Cards
- Hover Effects
- Page Transitions

Animations must be smooth and professional.

---

# CONTENT MANAGEMENT

Store content in structured format.

Example:

src/data

- projects.ts
- experience.ts
- skills.ts
- testimonials.ts

Blog Content:

src/content/blog

- article-1.mdx
- article-2.mdx

---

# FOLDER STRUCTURE

src/

├── app/
│   ├── about/
│   ├── projects/
│   ├── experience/
│   ├── resume/
│   ├── blog/
│   ├── contact/
│
├── components/
│   ├── ui/
│   ├── common/
│   ├── sections/
│
├── content/
│   └── blog/
│
├── data/
│
├── hooks/
│
├── lib/
│
├── types/
│
├── constants/
│
├── public/
│
└── styles/

---

# OPTIONAL ADVANCED FEATURES

## GitHub Integration

Fetch:

- Public Repositories
- Stars
- Contribution Statistics

---

## Newsletter

Allow email subscriptions.

---

## Analytics Dashboard

Track:

- Resume Downloads
- Contact Form Submissions
- Project Views

---

## AI Portfolio Assistant

Floating AI chat widget.

Visitors can ask:

- Tell me about Mega
- What projects has Mega built?
- What technologies does Mega use?
- How can I contact Mega?

---

# SUCCESS CRITERIA

The portfolio must:

- Be production ready
- Be fully responsive
- Have modern UI/UX
- Be SEO optimized
- Have fast loading times
- Showcase professional skills effectively
- Impress recruiters and clients
- Be deployable on Vercel without modifications

Generate clean, scalable, maintainable code following modern Next.js best practices and TypeScript standards.