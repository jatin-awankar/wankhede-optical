/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./admin.module.css";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    const userStr = localStorage.getItem("admin_user");

    if (token) {
      setIsAuthenticated(true);
      if (userStr) {
        setAdminUser(JSON.parse(userStr));
      }
      if (isLoginPage) {
        router.push("/admin/dashboard");
      }
    } else {
      setIsAuthenticated(false);
      setAdminUser(null);
      if (!isLoginPage) {
        router.push("/admin/login");
      }
    }
    setLoading(false);
  }, [pathname, router, isLoginPage]);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    setIsAuthenticated(false);
    setAdminUser(null);
    router.push("/admin/login");
  };

  // If loading, display a simple clean spinner
  if (loading) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "var(--color-bg-warm)",
        fontFamily: "var(--font-body)",
        color: "var(--color-primary)"
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: "40px",
            height: "40px",
            border: "3px solid var(--color-border)",
            borderTopColor: "var(--color-accent)",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto 16px"
          }}></div>
          <p style={{ fontSize: "0.9rem", fontWeight: 500 }}>Verifying Credentials...</p>
          <style dangerouslySetInnerHTML={{
            __html: `
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}} />
        </div>
      </div>
    );
  }

  // If on login page, just render children directly without dashboard sidebar wrappers
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Render Sidebar + Content panel for authenticated admins
  return (
    <div className={styles.layoutWrapper}>
      {/* Sidebar Navigation */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarBrand}>
          <div className={styles.logoIcon}>W</div>
          <div className={styles.logoText}>
            <span className={styles.logoName}>Wankhede</span>
            <span className={styles.logoSub}>OPTICAL</span>
          </div>
        </div>

        <ul className={styles.sidebarMenu}>
          <li className={`${styles.menuItem} ${pathname === "/admin/dashboard" ? styles.menuItemActive : ""}`}>
            <Link href="/admin/dashboard">
              <span className={styles.menuIcon}>📊</span> Dashboard Home
            </Link>
          </li>
          <li className={`${styles.menuItem} ${pathname === "/admin/products" ? styles.menuItemActive : ""}`}>
            <Link href="/admin/products">
              <span className={styles.menuIcon}>👓</span> Products Manager
            </Link>
          </li>
          <li className={`${styles.menuItem} ${pathname === "/admin/appointments" ? styles.menuItemActive : ""}`}>
            <Link href="/admin/appointments">
              <span className={styles.menuIcon}>📅</span> Appointments List
            </Link>
          </li>
          <li className={`${styles.menuItem} ${pathname === "/admin/inquiries" ? styles.menuItemActive : ""}`}>
            <Link href="/admin/inquiries">
              <span className={styles.menuIcon}>📈</span> WhatsApp Inquiries
            </Link>
          </li>
          <li className={`${styles.menuItem} ${pathname === "/admin/reviews" ? styles.menuItemActive : ""}`}>
            <Link href="/admin/reviews">
              <span className={styles.menuIcon}>💬</span> Reviews Queue
            </Link>
          </li>
          <li className={`${styles.menuItem} ${pathname === "/admin/blogs" ? styles.menuItemActive : ""}`}>
            <Link href="/admin/blogs">
              <span className={styles.menuIcon}>📝</span> Blogs & Tips
            </Link>
          </li>
        </ul>

        <div className={styles.sidebarFooter}>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            🚪 Log Out
          </button>
        </div>
      </aside>

      {/* Main dashboard content container */}
      <main className={styles.mainContainer}>
        {/* Top Header Row */}
        <header className={styles.pageHeader}>
          <div className={styles.pageTitle}>
            <h1>
              {pathname === "/admin/dashboard" && "Dashboard Analytics"}
              {pathname === "/admin/products" && "Products Catalog Manager"}
              {pathname === "/admin/appointments" && "Weekend Appointment Bookings"}
              {pathname === "/admin/inquiries" && "WhatsApp Catalog Inquiries"}
              {pathname === "/admin/reviews" && "Review Moderation Queue"}
              {pathname === "/admin/blogs" && "Optical Blog Composer"}
            </h1>
            <p>
              {pathname === "/admin/dashboard" && "Quick business health metrics overview"}
              {pathname === "/admin/products" && "Add, update, or remove optical frames from the store catalog"}
              {pathname === "/admin/appointments" && "Manage Saturday/Sunday computerized eye test schedules"}
              {pathname === "/admin/inquiries" && "Logs and metrics tracking customer WhatsApp catalog click inquiry requests"}
              {pathname === "/admin/reviews" && "Approve or moderate customer review ratings and comment cards"}
              {pathname === "/admin/blogs" && "Compose and edit advice guides, tips, and articles"}
            </p>
          </div>
          <div className={styles.userInfo}>
            Optician Portal | Welcome, <strong>{adminUser?.name || "Administrator"}</strong>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}
