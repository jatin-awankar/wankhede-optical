"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./BlogPreview.module.css";

const fallbackPosts = [
  {
    title: "How Often Should You Get Your Eyes Checked?",
    excerpt: "Regular eye exams are crucial for maintaining good vision. Learn the recommended schedule for different age groups.",
    category: "Eye Health",
    readTime: "4 min read",
    slug: "how-often-eye-check"
  },
  {
    title: "Choosing the Right Frame for Your Face Shape",
    excerpt: "Round, oval, square, or heart — discover which frame shapes complement your unique facial features.",
    category: "Style Guide",
    readTime: "5 min read",
    slug: "right-frame-face-shape"
  },
  {
    title: "Blue Light Glasses: Do You Really Need Them?",
    excerpt: "With increased screen time, blue light protection has become essential. Here's what you need to know.",
    category: "Lens Technology",
    readTime: "3 min read",
    slug: "blue-light-glasses-guide"
  }
];

export default function BlogPreview() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
        const res = await fetch(`${apiHost}/blog`);
        if (!res.ok) throw new Error("Blog API failed");
        const data = await res.json();
        setPosts(data.slice(0, 3)); // show top 3 articles
      } catch (err) {
        console.warn("⚠️ Blog preview fetch failed. Using fallback articles.", err.message);
        setPosts(fallbackPosts);
      }
    };
    fetchPosts();
  }, []);

  return (
    <section className={`section ${styles.blog}`}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className="section-label">Eye Care Tips</span>
            <h2 className="section-title">From Our Blog</h2>
            <p className="section-subtitle">Expert advice on eye health, frame selection, and lens technology.</p>
          </div>
          <Link href="/blog" className="btn btn--outline">
            View All Articles
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </Link>
        </div>

        <div className={styles.grid}>
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.card}>
              <div className={styles.cardImage}>
                <div className={styles.imagePlaceholder}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
                  </svg>
                </div>
                <span className={styles.category}>{post.category}</span>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{post.title}</h3>
                <p className={styles.cardExcerpt}>{post.excerpt || post.summary}</p>
                <div className={styles.cardMeta}>
                  <span className={styles.readTime}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    {post.readTime}
                  </span>
                  <span className={styles.readMore}>
                    Read More
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
