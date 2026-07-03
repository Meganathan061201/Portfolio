import React from "react";
import { getBlogPosts } from "@/lib/blog";
import BlogList from "@/components/sections/BlogList";

export const metadata = {
  title: "Blog | Meganathan Developer Portfolio",
  description: "Read technical articles on software engineering, Next.js, TypeScript, database optimizations, and AI integrations.",
};

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col gap-10 w-full">
      {/* Header */}
      <div className="space-y-2">
        <span className="text-sm font-bold text-primary uppercase tracking-widest">Articles</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-text-main">
          Technical Writing
        </h1>
        <p className="text-text-muted text-base max-w-xl">
          Deep dives into framework design, client state syncing, database latency tuning, and agentic workflows.
        </p>
      </div>

      {/* Interactive List */}
      <BlogList posts={posts} />
    </div>
  );
}
