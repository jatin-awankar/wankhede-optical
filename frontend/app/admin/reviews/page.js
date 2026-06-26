/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState, useMemo } from "react";
import styles from "../admin.module.css";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [ratingFilter, setRatingFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  const fetchReviews = async () => {
    try {
      const token = localStorage.getItem("admin_token");
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

      const res = await fetch(`${apiHost}/reviews`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error("Failed to load reviews list from server");
      const data = await res.json();
      setReviews(data);
    } catch (err) {
      console.warn("⚠️ API reviews fetch failed. Loading mock reviews database...", err.message);
      
      // Fallback mock reviews
      setReviews([
        {
          _id: "mock-rev-1",
          productId: "wo-101",
          author: "Rajesh Awankar",
          rating: 5,
          comment: "Excellent quality progressive lenses. Fitting is absolute perfection and gold finish looks highly premium. Highly recommended!",
          date: new Date(Date.now() - 3600000 * 2).toISOString(),
          isVerified: true,
          photo: ""
        },
        {
          _id: "mock-rev-2",
          productId: "wo-102",
          author: "Anjali Joshi",
          rating: 4,
          comment: "The clear frame is very lightweight and comfortable to wear. WhatsApp inquiry was resolved in 10 minutes. Will buy again.",
          date: new Date(Date.now() - 86400000).toISOString(),
          isVerified: false,
          photo: ""
        },
        {
          _id: "mock-rev-3",
          productId: "wo-103",
          author: "Karan Johar",
          rating: 2,
          comment: "The tortoiseshell pattern is nice but the frame width felt slightly tight on my temple. Make sure to check specs before ordering.",
          date: new Date(Date.now() - 86400000 * 4).toISOString(),
          isVerified: true,
          photo: ""
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Filter & search
  const filteredReviews = useMemo(() => {
    let result = reviews;

    if (ratingFilter !== "All") {
      const ratingVal = Number(ratingFilter);
      result = result.filter(r => r.rating === ratingVal);
    }

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(r => 
        r.author.toLowerCase().includes(q) || 
        r.comment.toLowerCase().includes(q) || 
        r.productId.toLowerCase().includes(q)
      );
    }

    return result;
  }, [reviews, ratingFilter, searchQuery]);

  const handleToggleVerified = async (review) => {
    try {
      const token = localStorage.getItem("admin_token");
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

      const res = await fetch(`${apiHost}/reviews/${review._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ isVerified: !review.isVerified })
      });

      if (!res.ok) throw new Error("Failed to update review verified tag on server");

      setMessage(`Verified buyer badge updated for ${review.author}!`);
      fetchReviews();
    } catch (err) {
      console.warn("⚠️ API update failed. Modifying in-memory mock review...", err.message);
      // Fallback edit
      setReviews(prev => prev.map(r => r._id === review._id ? { ...r, isVerified: !r.isVerified } : r));
      setMessage(`Verified badge toggled for ${review.author} (Mock Offline Mode)`);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to permanently delete this customer review?")) return;

    try {
      const token = localStorage.getItem("admin_token");
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

      const res = await fetch(`${apiHost}/reviews/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error("Failed to delete review on server");

      setMessage("Customer review deleted successfully!");
      fetchReviews();
    } catch (err) {
      console.warn("⚠️ API delete failed. Modifying in-memory mock review...", err.message);
      setReviews(prev => prev.filter(r => r._id !== id));
      setMessage("Review removed successfully (Mock Offline Mode)");
    }
  };

  const renderStars = (rating) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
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
            placeholder="Search reviews content, author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchBox}
          />

          <div>
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="All">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
        </div>

        {/* Table responsive */}
        <div className={styles.tableResponsive}>
          {loading ? (
            <div className={styles.emptyState}>Loading reviews...</div>
          ) : filteredReviews.length === 0 ? (
            <div className={styles.emptyState}>No customer reviews found matching current filters.</div>
          ) : (
            <table className={styles.adminTable}>
              <thead>
                <tr>
                  <th>Author</th>
                  <th>Product</th>
                  <th>Review Details</th>
                  <th>Verification</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReviews.map((rev) => (
                  <tr key={rev._id}>
                    <td>
                      <strong>{rev.author}</strong>
                      <div style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>{formatDate(rev.date)}</div>
                    </td>
                    <td>
                      <code>{rev.productId}</code>
                    </td>
                    <td>
                      <div style={{ color: "var(--color-accent)", fontSize: "1.1rem", marginBottom: "4px" }}>
                        {renderStars(rev.rating)}
                      </div>
                      <p style={{ maxWidth: "400px", fontSize: "0.85rem", color: "var(--color-text)", whiteSpace: "normal" }}>
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                      {rev.photo && (
                        <div style={{ marginTop: "8px" }}>
                          <img
                            src={rev.photo}
                            alt="Customer attached review"
                            className={styles.reviewImg}
                            onClick={() => window.open(rev.photo, "_blank")}
                          />
                        </div>
                      )}
                    </td>
                    <td>
                      <button
                        onClick={() => handleToggleVerified(rev)}
                        className={`${styles.btn} ${rev.isVerified ? styles.btnPrimary : styles.btnSecondary} ${styles.btnSmall}`}
                      >
                        {rev.isVerified ? "✓ Verified Buyer" : "Set Verified"}
                      </button>
                    </td>
                    <td>
                      <button
                        onClick={() => handleDelete(rev._id)}
                        className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`}
                        title="Delete Review"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
