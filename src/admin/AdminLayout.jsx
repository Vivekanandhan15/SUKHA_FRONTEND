// admin/AdminLayout.jsx — Shared layout wrapper for all admin pages
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { clearAuthToken } from "../services/api";
import "./admin.css";

// ─── Navigation Links Config ──────────────────────────────────────────────────
const NAV_LINKS = [
  { to: "/admin",         label: "📊 Dashboard", end: true  },
  { to: "/admin/blogs",   label: "📝 Blogs",     end: false },
  { to: "/admin/courses", label: "🎓 Courses",   end: false },
  { to: "/admin/gallery", label: "🖼️ Gallery",   end: false },
  { to: "/admin/stories", label: "📖 Stories",   end: false },
  { to: "/admin/pages",   label: "📄 Site Pages", end: false },
];

// ─── Admin Layout ─────────────────────────────────────────────────────────────
const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuthToken();
    navigate("/admin/login");
  };

  return (
    <div className="admin-shell">

      {/* ── Sidebar ── */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span style={{ fontSize: "28px" }}>🌿</span>
          <span className="admin-brand-name">Sukha CMS</span>
        </div>

        <nav className="admin-nav">
          {NAV_LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => 
                `admin-nav-link ${isActive ? 'active' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button onClick={handleLogout} className="admin-logout-btn">
          🚪 Logout
        </button>
      </aside>

      {/* ── Main Content ── */}
      <main className="admin-main">
        <header className="admin-header">
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <h1 className="admin-header-title">Admin Panel</h1>
            <span style={{
              fontSize: "12px",
              color: "var(--color-primary)",
              background: "rgba(138, 43, 226, 0.1)",
              padding: "4px 12px",
              borderRadius: "20px",
              fontWeight: "600"
            }}>
              v1.2.0
            </span>
          </div>
          
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
             <span style={{ fontSize: "14px", color: "var(--color-text-muted)" }}>
               Super Admin
             </span>
             <div style={{
               width: "36px",
               height: "36px",
               borderRadius: "50%",
               background: "var(--grad-premium)",
               display: "flex",
               alignItems: "center",
               justifyContent: "center",
               color: "white",
               fontWeight: "700",
               fontSize: "14px"
             }}>
               A
             </div>
          </div>
        </header>

        <div className="admin-content">
          <Outlet />
        </div>
      </main>

    </div>
  );
};

export default AdminLayout;