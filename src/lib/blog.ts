import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { BlogPost } from "@/types";

const blogDirectory = path.join(process.cwd(), "src/content/blog");

export function getBlogPosts(): BlogPost[] {
  // Ensure the directory exists
  if (!fs.existsSync(blogDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(blogDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(blogDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || "Untitled Post",
        excerpt: data.excerpt || "",
        content,
        date: data.date || "",
        readingTime: data.readingTime || "1 min read",
        tags: data.tags || [],
        category: data.category || "General",
        coverImage: data.coverImage || "",
      } as BlogPost;
    });

  // Sort posts by date
  return allPostsData.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

export function getBlogPost(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(blogDirectory, `${slug}.md`);
    if (!fs.existsSync(fullPath)) return null;

    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title || "Untitled Post",
      excerpt: data.excerpt || "",
      content,
      date: data.date || "",
      readingTime: data.readingTime || "1 min read",
      tags: data.tags || [],
      category: data.category || "General",
      coverImage: data.coverImage || "",
    } as BlogPost;
  } catch (error) {
    console.error("Error reading blog post:", error);
    return null;
  }
}
