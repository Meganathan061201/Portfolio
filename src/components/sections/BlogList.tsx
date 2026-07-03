"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Calendar, Clock, Tag } from "lucide-react";
import { BlogPost } from "@/types";
import { motion, AnimatePresence } from "framer-motion";

export default function BlogList({ posts }: { posts: BlogPost[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const cats = new Set(posts.map((post) => post.category));
    return ["All", ...Array.from(cats)];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch = 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = 
        selectedCategory === "All" || 
        post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, posts]);

  return (
    <div className="flex flex-col gap-8">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border-custom">
        {/* Search */}
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles by title, content, or tags..."
            className="w-full bg-bg-card text-base text-text-main pl-10 pr-4 py-2.5 rounded-xl border border-border-custom focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold border transition-all ${
                selectedCategory === cat
                  ? "bg-primary border-primary text-white shadow"
                  : "bg-bg-card border-border-custom text-text-muted hover:border-text-main"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredPosts.map((post) => (
            <motion.article
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              key={post.slug}
              className="p-6 rounded-2xl bg-bg-card border border-border-custom hover:border-primary/20 flex flex-col space-y-4 hover:shadow-lg transition-all duration-300 group"
            >
              {/* Category & Tags */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-bg-base border border-border-custom text-accent">
                  {post.category}
                </span>

                <div className="flex items-center space-x-3 text-sm font-mono font-semibold text-text-muted">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.date}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readingTime}</span>
                  </span>
                </div>
              </div>

              {/* Title & Excerpt */}
              <div className="space-y-2">
                <Link href={`/blog/${post.slug}`} className="block">
                  <h3 className="text-2xl font-bold text-text-main group-hover:text-primary transition-colors leading-snug">
                    {post.title}
                  </h3>
                </Link>
                <p className="text-base text-text-muted leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              {/* Tag List */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center space-x-1 text-xs font-mono px-2 py-0.5 rounded bg-bg-base border border-border-custom text-text-muted"
                  >
                    <Tag className="w-2.5 h-2.5 text-text-muted" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              {/* Read More Link */}
              <div className="pt-4 mt-auto border-t border-border-custom flex justify-end">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-sm font-bold text-primary group-hover:underline flex items-center space-x-1"
                >
                  <span>Read Article</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>

        {filteredPosts.length === 0 && (
          <div className="col-span-full py-16 text-center">
            <p className="text-text-muted text-sm font-medium">No articles found matching the query.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
