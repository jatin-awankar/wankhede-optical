/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState, useMemo } from "react";
import styles from "../admin.module.css";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  // Editor states
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Eyecare Tips");
  const [readTime, setReadTime] = useState("5 min read");
  const [image, setImage] = useState("");

  const fetchBlogs = async () => {
    try {
      const token = localStorage.getItem("admin_token");
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

      const res = await fetch(`${apiHost}/blog`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error("Failed to load blog articles from server");
      const data = await res.json();
      setBlogs(data);
    } catch (err) {
      console.warn("⚠️ API blog fetch failed. Loading mock articles database...", err.message);
      
      // Fallback mock articles
      setBlogs([
        {
          _id: "mock-blog-1",
          id: "mock-blog-1",
          title: "How Often Should You Get a Computer Eye Checkup?",
          slug: "computer-eye-checkup-frequency",
          summary: "Do you stare at monitors all day? Learn the primary indicators that suggest you are overdue for an optician vision diagnostic exam.",
          content: "### Staring at Screens all day?\n\nIf you work on computer monitors for more than 5 hours daily, your eye muscles are constantly under stress. Optometrists recommend visiting Wankhede Optical at Shivaji Chowk, Arvi once every 12 months for a free computerized eye test diagnostic. Focus fatigue can lead to myopia developments.",
          category: "Eyecare Tips",
          readTime: "4 min read",
          image: "/images/blog/blog-1.jpg",
          date: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
          _id: "mock-blog-2",
          id: "mock-blog-2",
          title: "Top 5 Frame Shapes for Round Faces in 2026",
          slug: "frame-shapes-round-face-2026",
          summary: "Geometric polygons, Wellington rectangles, or sporty frames? Discover the top styles that complement round facial profiles.",
          content: "### Frame Styles for Round Faces\n\nPeople with round faces should look for frames that add sharp angles and defined geometries. Angular polygons, Wellington rectangles, and browline half-rim structures lift the cheeks and elongate facial aesthetics. Stop by our Gaurakshan Complex showroom to try them on!",
          category: "Frame Guides",
          readTime: "5 min read",
          image: "/images/blog/blog-2.jpg",
          date: new Date(Date.now() - 86400000 * 10).toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Filter
  const filteredBlogs = useMemo(() => {
    let result = blogs;

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(b => 
        b.title.toLowerCase().includes(q) || 
        b.category.toLowerCase().includes(q) || 
        b.summary.toLowerCase().includes(q)
      );
    }

    return result;
  }, [blogs, searchQuery]);

  // Handle title change to auto-slugify
  const handleTitleChange = (e) => {
    const val = e.target.value;
    setTitle(val);
    if (!editingPost) {
      const autoSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9\s]+/g, "")
        .replace(/\s+/g, "-");
      setSlug(autoSlug);
    }
  };

  const handleOpenCreate = () => {
    setEditingPost(null);
    setTitle("");
    setSlug("");
    setSummary("");
    setContent("");
    setCategory("Eyecare Tips");
    setReadTime("5 min read");
    setImage("/images/blog/blog-placeholder.jpg");
    setIsEditorOpen(true);
  };

  const handleOpenEdit = (post) => {
    setEditingPost(post);
    setTitle(post.title);
    setSlug(post.slug);
    setSummary(post.summary);
    setContent(post.content);
    setCategory(post.category);
    setReadTime(post.readTime);
    setImage(post.image || "/images/blog/blog-placeholder.jpg");
    setIsEditorOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !slug || !content) return;

    const payload = { title, slug, summary, content, category, readTime, image };
    const token = localStorage.getItem("admin_token");
    const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

    try {
      if (editingPost) {
        // Edit PUT request
        const res = await fetch(`${apiHost}/blog/${editingPost._id || editingPost.slug}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error("Failed to edit blog post on server");
        setMessage("Blog post updated successfully!");
      } else {
        // Create POST request
        const res = await fetch(`${apiHost}/blog`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error("Failed to create blog post on server");
        setMessage("New blog post created successfully!");
      }
      setIsEditorOpen(false);
      fetchBlogs();
    } catch (err) {
      console.warn("⚠️ API save failed. Persisting in-memory mock blog...", err.message);
      
      if (editingPost) {
        // Mock PUT
        setBlogs(prev => prev.map(p => (p._id === editingPost._id || p.id === editingPost.id) ? { ...p, ...payload } : p));
        setMessage("Blog post updated (Mock Offline Mode)");
      } else {
        // Mock POST
        const mockNew = {
          _id: "mock-blog-" + Date.now(),
          id: "mock-blog-" + Date.now(),
          ...payload,
          date: new Date().toISOString()
        };
        setBlogs(prev => [mockNew, ...prev]);
        setMessage("Blog post created (Mock Offline Mode)");
      }
      setIsEditorOpen(false);
    }
  };

  const handleDelete = async (id, slugName) => {
    if (!confirm("Are you sure you want to permanently delete this blog post?")) return;

    const token = localStorage.getItem("admin_token");
    const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

    try {
      const res = await fetch(`${apiHost}/blog/${id || slugName}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error("Failed to delete blog post on server");
      setMessage("Blog article deleted successfully!");
      fetchBlogs();
    } catch (err) {
      console.warn("⚠️ API delete failed. Removing mock item in-memory...", err.message);
      setBlogs(prev => prev.filter(p => p._id !== id && p.id !== id));
      setMessage("Blog post deleted (Mock Offline Mode)");
    }
  };

  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div>
      {message && (
        <div className={`${styles.alertMessage} ${styles.alertSuccess}`}>
          <span>{message}</span>
          <button onClick={() => setMessage(null)} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: "1rem" }}>×</button>
        </div>
      )}

      <div className={styles.card}>
        {/* Controls Row */}
        <div className={styles.controlsRow}>
          <input
            type="text"
            placeholder="Search by article title, category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchBox}
          />
          <button onClick={handleOpenCreate} className={`${styles.btn} ${styles.btnPrimary}`}>
            ＋ Create New Article
          </button>
        </div>

        {/* Listings Table */}
        <div className={styles.tableResponsive}>
          {loading ? (
            <div className={styles.emptyState}>Loading articles database...</div>
          ) : filteredBlogs.length === 0 ? (
            <div className={styles.emptyState}>No blog posts found matching current queries.</div>
          ) : (
            <table className={styles.adminTable}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Read Time</th>
                  <th>Date Published</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBlogs.map((post) => (
                  <tr key={post._id || post.id}>
                    <td>
                      <strong style={{ fontSize: "1.05rem", color: "var(--color-primary)" }}>{post.title}</strong>
                      <div style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)", marginTop: "4px" }}>
                        Slug: <code>{post.slug}</code>
                      </div>
                    </td>
                    <td>
                      <span className={styles.badge} style={{ background: "#f3f4f6", color: "var(--color-primary)" }}>
                        {post.category}
                      </span>
                    </td>
                    <td>{post.readTime}</td>
                    <td>{formatDate(post.date)}</td>
                    <td>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button
                          onClick={() => handleOpenEdit(post)}
                          className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDelete(post._id || post.id, post.slug)}
                          className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`}
                          title="Delete Post"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Editor Modal Sidebar */}
      {isEditorOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsEditorOpen(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>{editingPost ? "Edit Blog Article" : "Compose New Blog Article"}</h2>
              <button onClick={() => setIsEditorOpen(false)} style={{ background: "transparent", border: "none", fontSize: "1.3rem", cursor: "pointer" }}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className={styles.modalBody}>
              <div className={styles.formGrid}>
                <div className={`${styles.inputGroup} ${styles.formFullWidth}`}>
                  <label htmlFor="title">Article Title</label>
                  <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={handleTitleChange}
                    required
                    placeholder="e.g. Caring for Your Reading Lenses"
                  />
                </div>

                <div className={`${styles.inputGroup} ${styles.formFullWidth}`}>
                  <label htmlFor="slug">URL Slug</label>
                  <input
                    id="slug"
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    required
                    placeholder="caring-reading-lenses"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="category">Blog Category</label>
                  <select
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Eyecare Tips">Eyecare Tips</option>
                    <option value="Frame Guides">Frame Guides</option>
                    <option value="Showroom News">Showroom News</option>
                    <option value="Lens Technology">Lens Technology</option>
                  </select>
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="readTime">Read Duration</label>
                  <input
                    id="readTime"
                    type="text"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    placeholder="e.g. 5 min read"
                  />
                </div>

                <div className={`${styles.inputGroup} ${styles.formFullWidth}`}>
                  <label htmlFor="image">Image Asset Path</label>
                  <input
                    id="image"
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="/images/blog/blog-placeholder.jpg"
                  />
                </div>

                <div className={`${styles.inputGroup} ${styles.formFullWidth}`}>
                  <label htmlFor="summary">Brief Abstract Summary</label>
                  <textarea
                    id="summary"
                    rows="3"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="A brief summary showing up on listings cards..."
                  />
                </div>

                <div className={`${styles.inputGroup} ${styles.formFullWidth}`}>
                  <label htmlFor="content">Article Body Content (Markdown Supported)</label>
                  <textarea
                    id="content"
                    rows="10"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                    placeholder="### Enter headers here... &#10;&#10;Write body text here..."
                    style={{ fontFamily: "monospace" }}
                  />
                </div>
              </div>

              <div className={styles.formActions}>
                <button type="button" onClick={() => setIsEditorOpen(false)} className={`${styles.btn} ${styles.btnSecondary}`}>
                  Cancel
                </button>
                <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
                  {editingPost ? "Save Changes" : "Publish Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
