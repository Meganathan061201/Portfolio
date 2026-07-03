---
title: "Deep Dive into Next.js App Router and Server Components"
excerpt: "Learn how the Next.js App Router works, how React Server Components (RSC) improve performance, and how to structure your routes."
date: "May 24, 2026"
readingTime: "5 min read"
tags: ["Next.js", "React", "Web Dev"]
category: "Frontend"
coverImage: "/blog/nextjs-router.jpg"
---

# Deep Dive into Next.js App Router

Next.js has completely revolutionized the way we build React applications. The introduction of the **App Router** built on React Server Components (RSC) provides a paradigm shift in performance, SEO, and developer experience.

In this article, we will examine the core differences between the classic Pages Router and the modern App Router, and how you can leverage Server Components to deliver lightweight, highly-interactive web applications.

---

## 1. Pages Router vs. App Router

In the past, every page was a client-side bundle by default, loaded via static generation or server-side rendering. With the App Router, files inside the `app` directory are **React Server Components** by default.

Here's a quick comparison of the routing structures:

| Feature | Pages Router | App Router |
| :--- | :--- | :--- |
| Core Directory | `/pages` | `/app` (or `/src/app`) |
| Default Component | Client Component | React Server Component |
| Data Fetching | `getStaticProps`, `getServerSideProps` | Native `fetch` with caching controls |
| Layout Pattern | Custom `_app.js` wrapper | Nested `layout.tsx` files |

---

## 2. React Server Components (RSC)

Server Components allow you to render components on the server and stream only the resulting HTML to the browser. This eliminates the need to download large React bundles for static elements, decreasing your bundle size and accelerating the initial page interactive timing.

### Example Server Component

You can fetch database records directly inside your component since it runs on the server!

```tsx
import { db } from "@/lib/db";

// This runs entirely on the server
export default async function ProjectList() {
  const projects = await db.project.findMany();

  return (
    <div className="space-y-4">
      {projects.map((project) => (
        <div key={project.id} className="p-4 border rounded">
          <h2 className="text-xl font-bold">{project.title}</h2>
          <p>{project.description}</p>
        </div>
      ))}
    </div>
  );
}
```

### When to use Client Components?

If you need user interactions, hooks (`useState`, `useEffect`), or browser-only APIs, you must explicitly mark the file as a client component by placing the `"use client"` directive at the very top of the file:

```tsx
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button 
      onClick={() => setCount(count + 1)}
      className="px-4 py-2 bg-blue-600 text-white rounded-md"
    >
      Clicked {count} times
    </button>
  );
}
```

---

## 3. Nesting Layouts

Nested routing is a cornerstone of the App Router. You can define a layout at any folder level, and it will wrap all nested subfolders, preserving layout states (like search inputs or scroll positions) during route transitions.

```
src/app/
├── layout.tsx         # Global Layout (Navbar, Footer)
├── page.tsx           # Home Page
├── dashboard/
│   ├── layout.tsx     # Dashboard Sidebar Layout
│   └── page.tsx       # Dashboard Main View
```

By understanding these fundamentals, you can build scalable, fast applications that load instantly and provide seamless interactivity where it matters.
