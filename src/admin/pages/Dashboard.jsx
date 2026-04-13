// admin/pages/Dashboard.jsx — Overview statistics for all content types
import { useEffect, useState } from "react";
import API from "../../services/api";
import "./AdminPages.css";

// ─── Stat Card Component ──────────────────────────────────────────────────────
const StatCard = ({ icon, label, count, color }) => (
  <div className="admin-card admin-stat-card">
    <div className="admin-stat-icon" style={{ background: color + "15", color: color }}>
      {icon}
    </div>
    <div>
      <p className="admin-sub-title">{label}</p>
      <p className="admin-stat-value">{count}</p>
    </div>
  </div>
);

// ─── Dashboard ────────────────────────────────────────────────────────────────
const Dashboard = () => {
  const [stats, setStats] = useState({
    blogs: 0, courses: 0, gallery: 0, stories: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  // Fetch all counts in parallel
  const loadStats = async () => {
    setLoading(true);
    try {
      const [blogs, courses, gallery, stories] = await Promise.all([
        API.get("/blogs"),
        API.get("/courses"),
        API.get("/gallery"),
        API.get("/stories"),
      ]);
      setStats({
        blogs:   blogs.data.length,
        courses: courses.data.length,
        gallery: gallery.data.length,
        stories: stories.data.length,
      });
    } catch (err) {
      setError("Failed to load stats. Is the backend running?");
      console.error("Dashboard error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadStats(); }, []);

  const STAT_CONFIG = [
    { icon: "📝", label: "Blog Posts",     count: stats.blogs,   color: "#8a2be2" }, // Primary
    { icon: "🎓", label: "Courses",        count: stats.courses, color: "#00d2ff" }, // Secondary
    { icon: "🖼️", label: "Gallery Items",  count: stats.gallery, color: "#ff00c1" }, // Accent
    { icon: "📖", label: "Teacher Stories",count: stats.stories, color: "#ff8c00" }, // Warning/Orange
  ];

  return (
    <div>
      <h2 className="admin-page-title">Dashboard</h2>
      <p className="admin-page-subtitle">
        Welcome back! Here's an overview of your content and platform performance.
      </p>

      {/* Error Banner */}
      {error && (
        <div className="admin-error-banner">
          ⚠️ {error}
        </div>
      )}

      {/* Stats Grid */}
      {loading ? (
        <div className="admin-flex-row admin-text-muted">
          <div className="spinner-small" /> Loading platform statistics...
        </div>
      ) : (
        <div className="admin-grid admin-dashboard-stats">
          {STAT_CONFIG.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      )}

      {/* Quick Links Section */}
      <div className="admin-card admin-dashboard-hero">
        <h3 className="admin-section-title" style={{ color: "var(--color-text-dark)" }}>
          Quick Management
        </h3>
        <div className="admin-dashboard-quick-links">
          {[
            { href: "/admin/blogs",   label: "Manage Blogs",   icon: "📝" },
            { href: "/admin/courses", label: "Manage Courses", icon: "🎓" },
            { href: "/admin/gallery", label: "Manage Gallery", icon: "🖼️" },
          ].map(({ href, label, icon }) => (
            <a key={href} href={href} className="admin-btn admin-btn-primary admin-dashboard-no-decoration">
              {icon} {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;