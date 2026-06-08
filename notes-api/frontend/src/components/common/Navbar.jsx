// src/components/common/Navbar.jsx
import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>
        <span style={styles.logo}>✦</span>
        <span style={styles.brandName}>NoteVault</span>
      </div>

      <div style={styles.right}>
        <div style={styles.userInfo}>
          <span style={styles.userName}>{user?.name}</span>
          <span style={isAdmin ? styles.adminBadge : styles.userBadge}>
            {user?.role}
          </span>
        </div>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1rem 2rem",
    background: "var(--bg-secondary)",
    borderBottom: "1px solid var(--border)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  brand: { display: "flex", alignItems: "center", gap: "0.5rem" },
  logo: { color: "var(--accent)", fontSize: "1.4rem" },
  brandName: {
    fontFamily: "var(--font-display)",
    fontSize: "1.4rem",
    color: "var(--text-primary)",
    fontStyle: "italic",
  },
  right: { display: "flex", alignItems: "center", gap: "1rem" },
  userInfo: { display: "flex", alignItems: "center", gap: "0.5rem" },
  userName: { color: "var(--text-secondary)", fontSize: "0.9rem" },
  adminBadge: {
    padding: "0.2rem 0.6rem",
    borderRadius: "20px",
    fontSize: "0.7rem",
    fontWeight: 600,
    background: "rgba(251,191,36,0.15)",
    color: "#fbbf24",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  userBadge: {
    padding: "0.2rem 0.6rem",
    borderRadius: "20px",
    fontSize: "0.7rem",
    fontWeight: 600,
    background: "var(--accent-dim)",
    color: "var(--accent-light)",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  logoutBtn: {
    padding: "0.45rem 1rem",
    borderRadius: "var(--radius-sm)",
    background: "transparent",
    color: "var(--text-secondary)",
    border: "1px solid var(--border)",
    fontSize: "0.875rem",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
};

export default Navbar;
