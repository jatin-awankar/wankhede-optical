"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../admin.module.css";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [offlineMode, setOfflineMode] = useState(false);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const token = localStorage.getItem("admin_token");
        const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

        const res = await fetch(`${apiHost}/admin/stats`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });

        if (!res.ok) {
          throw new Error("Failed to load statistics from API server");
        }

        const data = await res.json();
        setStats(data.stats);
        setRecentAppointments(data.recentAppointments);
        setRecentInquiries(data.recentInquiries);
      } catch (err) {
        console.warn("⚠️ API stats fetch failed. Loading local mock analytics dashboard...", err.message);
        setError("Could not connect to API server. Loading offline mock statistics.");
        setOfflineMode(true);

        // Offline mock fallback stats
        setStats({
          products: 30,
          reviews: 14,
          appointments: 8,
          inquiries: 24,
          contacts: 6
        });
        
        setRecentAppointments([
          {
            _id: "mock-appt-1",
            name: "Raj Awankar",
            phone: "9422906969",
            email: "raj@example.com",
            date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
            timeSlot: "11:00 AM - 12:00 PM",
            status: "Pending"
          },
          {
            _id: "mock-appt-2",
            name: "Amit Sharma",
            phone: "9876543210",
            email: "amit@example.com",
            date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
            timeSlot: "03:00 PM - 04:00 PM",
            status: "Confirmed"
          }
        ]);

        setRecentInquiries([
          {
            _id: "mock-inq-1",
            productId: "wo-101",
            productName: "Classic Aviator Gold",
            selectedColor: "Gold",
            price: 2499,
            timestamp: new Date().toISOString()
          },
          {
            _id: "mock-inq-2",
            productId: "wo-103",
            productName: "Round Tortoiseshell Style",
            selectedColor: "Demi Brown",
            price: 2199,
            timestamp: new Date(Date.now() - 3600000 * 3).toISOString()
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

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
      if (isNaN(d.getTime())) return timeStr;
      return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return timeStr;
    }
  };

  if (loading) {
    return <div className={styles.emptyState}>Loading administrative dashboard statistics...</div>;
  }

  return (
    <div>
      {/* Offline Mode Warning */}
      {offlineMode && (
        <div className={`${styles.alertMessage} ${styles.alertError}`}>
          <span>⚠️ <strong>Offline Fallback Active:</strong> Backend API server is unreachable. Displaying mock showroom database statistics.</span>
        </div>
      )}

      {/* KPI Cards Grid */}
      <section className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>👓</div>
          <div className={styles.metricInfo}>
            <h3>Total Products</h3>
            <div className={styles.metricValue}>{stats?.products || 0}</div>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>💬</div>
          <div className={styles.metricInfo}>
            <h3>WhatsApp Inquiries</h3>
            <div className={styles.metricValue}>{stats?.inquiries || 0}</div>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>📅</div>
          <div className={styles.metricInfo}>
            <h3>Eye Test Bookings</h3>
            <div className={styles.metricValue}>{stats?.appointments || 0}</div>
          </div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>⭐</div>
          <div className={styles.metricInfo}>
            <h3>Reviews Logged</h3>
            <div className={styles.metricValue}>{stats?.reviews || 0}</div>
          </div>
        </div>
      </section>

      {/* Dual Tables Split Grid */}
      <div className={styles.dashboardSplit}>
        {/* Left Column: Recent Appointments */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2>Recent Weekend Bookings</h2>
            <Link href="/admin/appointments" className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`}>
              Manage All
            </Link>
          </div>
          <div className={styles.tableResponsive}>
            {recentAppointments.length === 0 ? (
              <p className={styles.emptyState}>No eye test bookings submitted yet.</p>
            ) : (
              <table className={styles.adminTable}>
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Date & Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentAppointments.map((appt) => (
                    <tr key={appt._id}>
                      <td>
                        <strong>{appt.name}</strong>
                        <div style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>{appt.phone}</div>
                      </td>
                      <td>
                        <div>{formatDate(appt.date)}</div>
                        <div style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>{appt.timeSlot}</div>
                      </td>
                      <td>
                        <span className={`${styles.badge} ${
                          appt.status === "Confirmed" ? styles.badgeConfirmed :
                          appt.status === "Completed" ? styles.badgeCompleted :
                          appt.status === "Cancelled" ? styles.badgeCancelled :
                          styles.badgePending
                        }`}>
                          {appt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Right Column: Recent WhatsApp Inquiries */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2>Recent WhatsApp Inquiries</h2>
            <Link href="/admin/inquiries" className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`}>
              View Logs
            </Link>
          </div>
          <div className={styles.tableResponsive}>
            {recentInquiries.length === 0 ? (
              <p className={styles.emptyState}>No WhatsApp inquiries tracked yet.</p>
            ) : (
              <table className={styles.adminTable}>
                <thead>
                  <tr>
                    <th>Frame Product</th>
                    <th>Variant / Cost</th>
                    <th>Inquiry Time</th>
                  </tr>
                </thead>
                <tbody>
                  {recentInquiries.map((inq) => (
                    <tr key={inq._id}>
                      <td>
                        <strong>{inq.productName}</strong>
                        <div style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>Code: {inq.productId}</div>
                      </td>
                      <td>
                        <div>{inq.selectedColor}</div>
                        <div style={{ fontSize: "0.8rem", color: "var(--color-accent)", fontWeight: 600 }}>₹{inq.price?.toLocaleString("en-IN")}</div>
                      </td>
                      <td>
                        <div>{formatDate(inq.timestamp)}</div>
                        <div style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>{formatTime(inq.timestamp)}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
