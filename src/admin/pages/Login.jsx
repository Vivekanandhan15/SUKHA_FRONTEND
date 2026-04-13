// admin/pages/Login.jsx — Admin authentication page
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API, { setAuthToken } from "../../services/api";

// ─── Login Page Component ─────────────────────────────────────────────────────
const Login = () => {
  const navigate = useNavigate();

  const [form, setForm]       = useState({ email: "", password: "" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  // ─── Input Handler ──────────────────────────────────────────────────────────
  const handleChange = (e) => {
    setError(""); // Clear error on edit
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // ─── Submit Handler ─────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Both email and password are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await API.post("/auth/login", form);
      setAuthToken(res.data.token);   // Save JWT to localStorage
      navigate("/admin");             // Redirect to dashboard
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Check credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  // ─── Render ─────────────────────────────────────────────────────────────────
  return (
    <div style={s.page}>
      <div style={s.card}>

        {/* Logo / Title */}
        <div style={s.logo}>🌿</div>
        <h1 style={s.title}>Sukha Admin</h1>
        <p style={s.subtitle}>Sign in to manage your content</p>

        {/* Form */}
        <form onSubmit={handleSubmit} style={s.form} noValidate>

          <div style={s.field}>
            <label style={s.label}>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="admin@sukha.org"
              style={s.input}
              autoComplete="email"
              required
            />
          </div>

          <div style={s.field}>
            <label style={s.label}>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              style={s.input}
              autoComplete="current-password"
              required
            />
          </div>

          {/* Error Message */}
          {error && <p style={s.errorMsg}>{error}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            style={{ ...s.btn, opacity: loading ? 0.65 : 1 }}
            disabled={loading}
          >
            {loading ? "Signing in…" : "Sign In"}
          </button>

        </form>

        {/* Footer Note */}
        <p style={s.footerNote}>
          Sukha Education Content Management System
        </p>
      </div>
    </div>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const s = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--color-bg-light)",
  },
  card: {
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(20px)",
    border: "1px solid var(--glass-border)",
    borderRadius: "20px",
    boxShadow: "var(--shadow-premium)",
    padding: "48px 40px",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
  },
  logo:     { fontSize: "40px", marginBottom: "12px" },
  title:    { color: "var(--color-primary)", fontSize: "26px", fontWeight: "800", margin: "0 0 6px" },
  subtitle: { color: "var(--color-text-muted)", fontSize: "14px", margin: "0 0 32px" },
  form:     { textAlign: "left", display: "flex", flexDirection: "column", gap: "16px" },
  field:    { display: "flex", flexDirection: "column", gap: "6px" },
  label:    { color: "var(--color-text-dark)", fontSize: "13px", fontWeight: "600" },
  input: {
    background: "#fff",
    border: "1px solid var(--glass-border)",
    borderRadius: "10px",
    padding: "12px 16px",
    color: "var(--color-text-dark)",
    fontSize: "14px",
    outline: "none",
    transition: "var(--transition-smooth)",
  },
  btn: {
    marginTop: "8px",
    background: "linear-gradient(90deg, var(--color-primary), var(--color-secondary))",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "14px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "opacity 0.2s",
  },
  errorMsg:   { color: "#ff6b6b", fontSize: "13px", textAlign: "center", margin: "0" },
  footerNote: { color: "var(--color-text-muted)", fontSize: "11px", marginTop: "28px" },
};

export default Login;
