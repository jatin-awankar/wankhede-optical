/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState, useMemo } from "react";
import styles from "../admin.module.css";

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  const fetchInquiries = async () => {
    try {
      const token = localStorage.getItem("admin_token");
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

      const res = await fetch(`${apiHost}/inquiries`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error("Failed to load inquiries list from server");
      const data = await res.json();
      setInquiries(data);
    } catch (err) {
      console.warn("⚠️ API inquiries fetch failed. Loading mock inquiries database...", err.message);
      
      // Fallback mock logs
      setInquiries([
        {
          _id: "mock-inq-1",
          productId: "wo-101",
          productName: "Classic Aviator Gold",
          selectedColor: "Gold",
          price: 2499,
          timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() // 30 mins ago
        },
        {
          _id: "mock-inq-2",
          productId: "wo-103",
          productName: "Round Tortoiseshell Style",
          selectedColor: "Demi Brown",
          price: 2199,
          timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString() // 2 hours ago
        },
        {
          _id: "mock-inq-3",
          productId: "wo-102",
          productName: "Clear Crystal Square",
          selectedColor: "Crystal Clear",
          price: 1999,
          timestamp: new Date(Date.now() - 86400000).toISOString() // 1 day ago
        },
        {
          _id: "mock-inq-4",
          productId: "wo-101",
          productName: "Classic Aviator Gold",
          selectedColor: "Silver Chrome",
          price: 2499,
          timestamp: new Date(Date.now() - 86400000 * 2).toISOString() // 2 days ago
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  // Filter inquiries
  const filteredInquiries = useMemo(() => {
    let result = inquiries;

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(inq => 
        inq.productName.toLowerCase().includes(q) || 
        inq.productId.toLowerCase().includes(q) || 
        inq.selectedColor.toLowerCase().includes(q)
      );
    }

    return result;
  }, [inquiries, searchQuery]);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this analytics inquiry log entry?")) return;

    try {
      const token = localStorage.getItem("admin_token");
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

      const res = await fetch(`${apiHost}/inquiries/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error("Failed to delete inquiry log on server");

      setMessage("Inquiry log entry deleted!");
      fetchInquiries();
    } catch (err) {
      console.warn("⚠️ API delete failed. Deleting in-memory mock inquiry...", err.message);
      setInquiries(prev => prev.filter(inq => inq._id !== id));
      setMessage("Inquiry log entry removed (Mock Offline Mode)");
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

  const formatTime = (timeStr) => {
    try {
      const d = new Date(timeStr);
      return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return timeStr;
    }
  };

  // Aggregate stats: which product gets the most clicks
  const topProducts = inquiries.reduce((acc, current) => {
    const key = current.productName;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const sortedTopProducts = Object.entries(topProducts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <div>
      {message && (
        <div className={`${styles.alertMessage} ${styles.alertSuccess}`}>
          <span>{message}</span>
          <button onClick={() => setMessage(null)} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: "1rem" }}>×</button>
        </div>
      )}

      {/* Analytics Card */}
      {!loading && inquiries.length > 0 && (
        <div className={styles.card} style={{ marginBottom: "30px", background: "var(--color-bg-warm)", border: "1px solid var(--color-border)", padding: "20px 24px" }}>
          <h3 style={{ color: "var(--color-primary)", fontSize: "1.1rem", fontWeight: 600, marginBottom: "12px" }}>🔥 Most Popular Frames by WhatsApp Interest</h3>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {sortedTopProducts.map(([name, count], index) => (
              <div key={name} style={{ background: "#fff", padding: "10px 16px", borderRadius: "var(--radius-sm)", border: "1px solid var(--color-border)", flex: 1, minWidth: "200px" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--color-accent)", fontWeight: 700 }}>#{index + 1} POPULAR</span>
                <h4 style={{ fontSize: "0.95rem", color: "var(--color-primary)", margin: "4px 0" }}>{name}</h4>
                <p style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}><strong>{count}</strong> inquiry click events</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={styles.card}>
        <div className={styles.controlsRow}>
          <input
            type="text"
            placeholder="Search by product name, code, color..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchBox}
          />
          <div style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}>
            Total Click Events Logged: <strong>{filteredInquiries.length}</strong>
          </div>
        </div>

        <div className={styles.tableResponsive}>
          {loading ? (
            <div className={styles.emptyState}>Loading inquiry logs...</div>
          ) : filteredInquiries.length === 0 ? (
            <div className={styles.emptyState}>No WhatsApp inquiry logs found matching your query.</div>
          ) : (
            <table className={styles.adminTable}>
              <thead>
                <tr>
                  <th>Product Frame Name</th>
                  <th>Product Code</th>
                  <th>Variant Color</th>
                  <th>Frame Cost</th>
                  <th>Time Logged</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInquiries.map((inq) => (
                  <tr key={inq._id}>
                    <td>
                      <strong>{inq.productName}</strong>
                    </td>
                    <td><code>{inq.productId}</code></td>
                    <td>{inq.selectedColor}</td>
                    <td style={{ color: "var(--color-accent)", fontWeight: 600 }}>₹{inq.price?.toLocaleString("en-IN")}</td>
                    <td>
                      <div>{formatDate(inq.timestamp)}</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>{formatTime(inq.timestamp)}</div>
                    </td>
                    <td>
                      <button
                        onClick={() => handleDelete(inq._id)}
                        className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`}
                        title="Delete Log Entry"
                      >
                        🗑️ Remove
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
