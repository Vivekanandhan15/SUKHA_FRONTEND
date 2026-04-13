// router/AppRouter.jsx — Single unified router for public site + admin panel
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// ─── Public Layout & Pages ────────────────────────────────────────────────────
import Layout   from "../layouts/Layout";
import Hero     from "../pages/Hero";
import About    from "../pages/About";
import Courses  from "../pages/Courses";
import Blog     from "../pages/Blog";
import Teachers from "../pages/TeachersCorner";
import Gallery  from "../pages/Gallery";

// ─── Admin Layout & Pages ─────────────────────────────────────────────────────
import AdminLayout from "../admin/AdminLayout";
import Login       from "../admin/pages/Login";
import Dashboard   from "../admin/pages/Dashboard";
import BlogCMS     from "../admin/pages/BlogCMS";
import GalleryCMS  from "../admin/pages/GalleryCMS";
// admin/pages/GalleryCMS";
import CoursesCMS  from "../admin/pages/CoursesCMS";
import StoryCMS    from "../admin/pages/StoryCMS";
import PagesCMS    from "../admin/pages/PagesCMS";

// ─── Auth Helper ──────────────────────────────────────────────────────────────
import { isAuthenticated } from "../services/api";

// ─── Protected Route Wrapper ──────────────────────────────────────────────────
// Redirects unauthenticated users to /admin/login
const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

// ─── 404 Page ─────────────────────────────────────────────────────────────────
const NotFound = () => (
  <div style={{
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "#0f0f1a",
    color: "#fff",
    gap: "16px",
  }}>
    <h1 style={{ fontSize: "72px", margin: 0, color: "#9b5de5" }}>404</h1>
    <p style={{ color: "rgba(255,255,255,0.6)" }}>Page not found</p>
    <a href="/" style={{ color: "#9b5de5", textDecoration: "none" }}>
      ← Back to Home
    </a>
  </div>
);

// ─── App Router ───────────────────────────────────────────────────────────────
const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── Public Routes (with Navbar + Footer) ── */}
        <Route element={<Layout />}>
          <Route path="/"         element={<Hero />}     />
          <Route path="/about"    element={<About />}    />
          <Route path="/courses"  element={<Courses />}  />
          <Route path="/blog"     element={<Blog />}     />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/gallery"  element={<Gallery />}  />
        </Route>

        {/* ── Admin Login — Public, No Layout ── */}
        <Route path="/admin/login" element={<Login />} />

        {/* ── Admin Panel — Protected, Uses AdminLayout ── */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          {/* Default admin page → Dashboard */}
          <Route index          element={<Dashboard />}  />
          <Route path="blogs"   element={<BlogCMS />}    />
          <Route path="gallery" element={<GalleryCMS />} />
          <Route path="courses" element={<CoursesCMS />} />
          <Route path="stories" element={<StoryCMS />}   />
          <Route path="pages"   element={<PagesCMS />}   />
        </Route>

        {/* ── 404 Catch-All ── */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;