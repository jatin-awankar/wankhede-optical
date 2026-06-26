/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState, useMemo } from "react";
import styles from "../admin.module.css";

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("success");

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("admin_token");
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

      const res = await fetch(`${apiHost}/appointments`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error("Failed to load appointments from server");
      const data = await res.json();
      setAppointments(data);
    } catch (err) {
      console.warn("⚠️ API appointments fetch failed. Loading mock bookings database...", err.message);
      // Fallback Mock appointments
      setAppointments([
        {
          _id: "mock-appt-1",
          name: "Raj Awankar",
          phone: "9422906969",
          email: "raj@example.com",
          date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
          timeSlot: "11:00 AM - 12:00 PM",
          status: "Pending",
          createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
        },
        {
          _id: "mock-appt-2",
          name: "Amit Sharma",
          phone: "9876543210",
          email: "amit@example.com",
          date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
          timeSlot: "03:00 PM - 04:00 PM",
          status: "Confirmed",
          createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
        },
        {
          _id: "mock-appt-3",
          name: "Pooja Patil",
          phone: "9988776655",
          email: "pooja@example.com",
          date: new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0],
          timeSlot: "10:00 AM - 11:00 AM",
          status: "Completed",
          createdAt: new Date(Date.now() - 86400000 * 7).toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Filter and Search effect
  const filteredAppointments = useMemo(() => {
    let result = appointments;

    if (statusFilter !== "All") {
      result = result.filter(a => a.status === statusFilter);
    }

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(a => 
        a.name.toLowerCase().includes(q) || 
        a.phone.includes(q) || 
        (a.email && a.email.toLowerCase().includes(q))
      );
    }

    return result;
  }, [appointments, statusFilter, searchQuery]);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const token = localStorage.getItem("admin_token");
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

      const res = await fetch(`${apiHost}/appointments/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!res.ok) throw new Error("Failed to update status on server");
      
      setMessage(`Appointment marked as ${newStatus}!`);
      setMessageType("success");
      fetchAppointments();
    } catch (err) {
      console.warn("⚠️ API update failed. Updating in-memory mock appt...", err.message);
      // Local mock state update
      setAppointments(prev => prev.map(a => a._id === id ? { ...a, status: newStatus } : a));
      setMessage(`Appointment marked as ${newStatus} (Mock Offline Mode)`);
      setMessageType("success");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to permanently delete this appointment booking?")) return;

    try {
      const token = localStorage.getItem("admin_token");
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

      const res = await fetch(`${apiHost}/appointments/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error("Failed to delete appointment on server");

      setMessage("Appointment booking removed successfully!");
      setMessageType("success");
      fetchAppointments();
    } catch (err) {
      console.warn("⚠️ API delete failed. Deleting in-memory mock appt...", err.message);
      setAppointments(prev => prev.filter(a => a._id !== id));
      setMessage("Appointment booking removed (Mock Offline Mode)");
      setMessageType("success");
    }
  };

  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div>
      {message && (
        <div className={`${styles.alertMessage} ${messageType === "success" ? styles.alertSuccess : styles.alertError}`}>
          <span>{message}</span>
          <button onClick={() => setMessage(null)} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: "1rem" }}>×</button>
        </div>
      )}

      <div className={styles.card}>
        {/* Filter Controls Row */}
        <div className={styles.controlsRow}>
          <input
            type="text"
            placeholder="Search by name, phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchBox}
          />

          <div style={{ display: "flex", gap: "10px" }}>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="All">All Bookings</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Table list */}
        <div className={styles.tableResponsive}>
          {loading ? (
            <div className={styles.emptyState}>Loading appointments database...</div>
          ) : filteredAppointments.length === 0 ? (
            <div className={styles.emptyState}>No eye test bookings found matching current filters.</div>
          ) : (
            <table className={styles.adminTable}>
              <thead>
                <tr>
                  <th>Customer Information</th>
                  <th>Weekend Date</th>
                  <th>Time Slot</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((appt) => (
                  <tr key={appt._id}>
                    <td>
                      <strong style={{ fontSize: "1.05rem", color: "var(--color-primary)" }}>{appt.name}</strong>
                      <div style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)", marginTop: "4px" }}>
                        📞 {appt.phone} {appt.email && `| ✉️ ${appt.email}`}
                      </div>
                    </td>
                    <td>
                      <strong>{formatDate(appt.date)}</strong>
                    </td>
                    <td>{appt.timeSlot}</td>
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
                    <td>
                      <div style={{ display: "flex", gap: "6px" }}>
                        {appt.status === "Pending" && (
                          <button
                            onClick={() => handleUpdateStatus(appt._id, "Confirmed")}
                            className={`${styles.btn} ${styles.btnPrimary} ${styles.btnSmall}`}
                          >
                            ✓ Confirm
                          </button>
                        )}
                        {appt.status === "Confirmed" && (
                          <button
                            onClick={() => handleUpdateStatus(appt._id, "Completed")}
                            className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`}
                            style={{ background: "#d1fae5", color: "#065f46" }}
                          >
                            ✓ Complete
                          </button>
                        )}
                        {appt.status !== "Completed" && appt.status !== "Cancelled" && (
                          <button
                            onClick={() => handleUpdateStatus(appt._id, "Cancelled")}
                            className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`}
                            style={{ color: "#b91c1c" }}
                          >
                            ✕ Cancel
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(appt._id)}
                          className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`}
                          title="Delete Booking"
                        >
                          🗑️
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
    </div>
  );
}
