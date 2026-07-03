import React from "react";
import { getBlogPost, getBlogPosts } from "@/lib/blog";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, BookOpen, Link2 } from "lucide-react";
import MarkdownRenderer from "@/components/common/MarkdownRenderer";
import ReadingProgressBar from "@/components/common/ReadingProgressBar";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params;
  const post = getBlogPost(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  // Generate Table of Contents from content headings (starting with ## or ###)
  const headingLines = post.content
    .split("\n")
    .filter((line) => line.startsWith("## ") || line.startsWith("### "));

  const toc = headingLines.map((line) => {
    const isH3 = line.startsWith("### ");
    const text = line.replace(/^###?\s+/, "").trim();
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return { text, id, isH3 };
  });

  // Fetch related articles (excluding the current post, taking top 2)
  const allPosts = getBlogPosts();
  const relatedPosts = allPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      {/* Scroll indicator */}
      <ReadingProgressBar />

      <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col gap-8 w-full">
        {/* Back navigation */}
        <div>
          <Link
            href="/blog"
            className="flex items-center space-x-1 text-sm font-semibold text-text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Articles</span>
          </Link>
        </div>

        {/* Article Header */}
        <div className="space-y-4 border-b border-border-custom pb-6">
          <div className="flex items-center space-x-3 text-xs font-mono font-bold text-text-muted">
            <span className="px-2.5 py-0.5 rounded-md bg-bg-card border border-border-custom text-accent">
              {post.category}
            </span>
            <span className="flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{post.date}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readingTime}</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-text-main tracking-tight leading-tight">
            {post.title}
          </h1>
          <p className="text-base text-text-muted leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>
        </div>

        {/* Main Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Article Body */}
          <article className="lg:col-span-8">
            <MarkdownRenderer content={post.content} />
          </article>

          {/* Sidebar (TOC & Related Posts) */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 hidden lg:block no-print">
            {/* Table of Contents */}
            {toc.length > 0 && (
              <div className="p-6 rounded-2xl bg-bg-card border border-border-custom space-y-4">
                <h4 className="font-bold text-text-main text-xs uppercase tracking-wider flex items-center space-x-2 border-b border-border-custom pb-2">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <span>On This Page</span>
                </h4>
                
                <nav className="flex flex-col space-y-2.5">
                  {toc.map((item, idx) => (
                    <a
                      key={idx}
                      href={`#${item.id}`}
                      className={`text-xs text-text-muted hover:text-primary transition-colors hover:underline ${
                        item.isH3 ? "pl-4" : "font-medium"
                      }`}
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div className="p-6 rounded-2xl bg-bg-card border border-border-custom space-y-4">
                <h4 className="font-bold text-text-main text-xs uppercase tracking-wider flex items-center space-x-2 border-b border-border-custom pb-2">
                  <Link2 className="w-4 h-4 text-accent" />
                  <span>Related Articles</span>
                </h4>
                
                <div className="flex flex-col space-y-4">
                  {relatedPosts.map((rp) => (
                    <div key={rp.slug} className="space-y-1">
                      <Link
                        href={`/blog/${rp.slug}`}
                        className="text-xs font-bold text-text-main hover:text-primary transition-colors block line-clamp-2 leading-snug"
                      >
                        {rp.title}
                      </Link>
                      <span className="text-[10px] font-mono text-text-muted">{rp.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Footer Related Posts for Mobile/Print */}
        {relatedPosts.length > 0 && (
          <div className="border-t border-border-custom pt-8 mt-4 lg:hidden no-print">
            <h4 className="font-bold text-text-main text-sm uppercase tracking-wider mb-4">Related Articles</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((rp) => (
                <div key={rp.slug} className="p-4 rounded-xl bg-bg-card border border-border-custom space-y-1">
                  <Link
                    href={`/blog/${rp.slug}`}
                    className="text-xs font-bold text-text-main hover:text-primary transition-colors block leading-snug"
                  >
                    {rp.title}
                  </Link>
                  <span className="text-[10px] font-mono text-text-muted">{rp.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
