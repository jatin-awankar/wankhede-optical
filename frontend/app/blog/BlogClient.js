"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import styles from "./blog.module.css";

const CATEGORIES = ["All", "Eye Health", "Style Guide", "Lens Technology"];

const fallbackPosts = [
  {
    title: "How Often Should You Get Your Eyes Checked?",
    summary: "Regular eye exams are crucial for maintaining good vision. Learn the recommended schedule for different age groups.",
    category: "Eye Health",
    readTime: "4 min read",
    slug: "how-often-eye-check",
    date: "June 24, 2026",
    image: "/images/blog/blog1.jpg"
  },
  {
    title: "Choosing the Right Frame for Your Face Shape",
    summary: "Round, oval, square, or heart — discover which frame shapes complement your unique facial features.",
    category: "Style Guide",
    readTime: "5 min read",
    slug: "right-frame-face-shape",
    date: "June 18, 2026",
    image: "/images/blog/blog2.jpg"
  },
  {
    title: "Blue Light Glasses: Do You Really Need Them?",
    summary: "With increased screen time, blue light protection has become essential. Here's what you need to know.",
    category: "Lens Technology",
    readTime: "3 min read",
    slug: "blue-light-glasses-guide",
    date: "June 10, 2026",
    image: "/images/blog/blog3.jpg"
  }
];

export default function BlogClient() {
  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  // Fetch blog articles on mount
  useEffect(() => {
    const fetchBlogs = async () => {
      setIsLoading(true);
      try {
        const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
        const res = await fetch(`${apiHost}/blog`);
        if (!res.ok) throw new Error("Blog API server returned error status");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.warn("⚠️ Blog API fetch failed. Using fallback articles.", err.message);
        setPosts(fallbackPosts);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // Filter logic calculated in-memory
  const filteredPosts = useMemo(() => {
    let result = [...posts];

    // Filter by Category tag
    if (selectedCategory !== "All") {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const searchLower = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(searchLower) ||
          p.summary.toLowerCase().includes(searchLower)
      );
    }

    return result;
  }, [posts, selectedCategory, searchQuery]);

  return (
    <div className={styles.container}>
      {/* Header */}
      <section className={styles.header}>
        <h1 className={styles.title}>Optics Blog</h1>
        <p className={styles.subtitle}>
          Expert guides on eye diagnostics, lens technology, and finding the perfect frame style.
        </p>
      </section>

      {/* Toolbar */}
      <div className={styles.toolbar}>
        {/* Search */}
        <div className={styles.searchWrapper}>
          <svg
            className={styles.searchIcon}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search articles..."
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Categories */}
        <div className={styles.tags}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`${styles.tagBtn} ${
                selectedCategory === cat ? styles.tagBtnActive : ""
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Cards Grid */}
      {isLoading ? (
        <div style={{ textAlign: "center", padding: "60px 24px", color: "var(--color-text-secondary)" }}>
          <div
            style={{
              border: "3px solid rgba(196, 163, 90, 0.1)",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              borderLeftColor: "var(--color-accent)",
              animation: "spin 0.8s linear infinite",
              margin: "0 auto 16px",
            }}
          ></div>
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          Loading articles...
        </div>
      ) : filteredPosts.length > 0 ? (
        <div className={styles.grid}>
          {filteredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={styles.card}
            >
              <div className={styles.cardImage}>
                <div className={styles.imagePlaceholder}>
                  <svg
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                  </svg>
                </div>
                <span className={styles.categoryTag}>{post.category}</span>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{post.title}</h3>
                <p className={styles.cardExcerpt}>{post.summary}</p>
                <div className={styles.cardMeta}>
                  <span className={styles.date}>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {post.date}
                  </span>
                  <span className={styles.readTime}>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <h3 className={styles.emptyTitle}>No articles found</h3>
          <p className={styles.emptyText}>
            Try searching for another keyword or check another filter tag.
          </p>
          <button
            type="button"
            className={styles.resetBtn}
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
