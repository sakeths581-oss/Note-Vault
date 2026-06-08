// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loginUser } from "../api/auth.api";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/common/Spinner";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Invalid email";
    if (!form.password) e.password = "Password is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await loginUser(form);
      const { token, user } = res.data.data;
      login(user, token);
      toast.success(`Welcome back, ${user.name}!`);
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card} className="fade-in">
        <div style={styles.header}>
          <span style={styles.logo}>✦</span>
          <h1 style={styles.title}>NoteVault</h1>
          <p style={styles.subtitle}>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form} noValidate>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              style={errors.email ? { ...styles.input, borderColor: "var(--error)" } : styles.input}
            />
            {errors.email && <span style={styles.errorText}>{errors.email}</span>}
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              style={errors.password ? { ...styles.input, borderColor: "var(--error)" } : styles.input}
            />
            {errors.password && <span style={styles.errorText}>{errors.password}</span>}
          </div>

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? <Spinner size={18} /> : "Sign In"}
          </button>
        </form>

        <p style={styles.footer}>
          Don&apos;t have an account?{" "}
          <Link to="/register" style={styles.link}>Create one</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--bg-primary)",
    padding: "2rem",
  },
  card: {
    width: "100%",
    maxWidth: 420,
    background: "var(--bg-card)",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--border)",
    padding: "2.5rem",
    boxShadow: "var(--shadow)",
  },
  header: { textAlign: "center", marginBottom: "2rem" },
  logo: { fontSize: "2rem", color: "var(--accent)", display: "block", marginBottom: "0.5rem" },
  title: {
    fontFamily: "var(--font-display)",
    fontSize: "2rem",
    fontStyle: "italic",
    color: "var(--text-primary)",
    marginBottom: "0.25rem",
  },
  subtitle: { color: "var(--text-secondary)", fontSize: "0.9rem" },
  form: { display: "flex", flexDirection: "column", gap: "1.25rem" },
  field: { display: "flex", flexDirection: "column", gap: "0.4rem" },
  label: { fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 },
  input: { display: "block" },
  errorText: { fontSize: "0.8rem", color: "var(--error)" },
  submitBtn: {
    marginTop: "0.5rem",
    padding: "0.85rem",
    background: "var(--accent)",
    color: "#fff",
    border: "none",
    borderRadius: "var(--radius-sm)",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    transition: "opacity 0.2s ease",
  },
  footer: { marginTop: "1.5rem", textAlign: "center", color: "var(--text-secondary)", fontSize: "0.9rem" },
  link: { color: "var(--accent-light)", fontWeight: 500 },
};

export default LoginPage;
