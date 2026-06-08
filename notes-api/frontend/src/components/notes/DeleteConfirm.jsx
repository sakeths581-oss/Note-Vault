// src/components/notes/DeleteConfirm.jsx
import React from "react";

const DeleteConfirm = ({ isOpen, onConfirm, onCancel, loading }) => {
  if (!isOpen) return null;

  return (
    <div style={styles.overlay} onClick={onCancel}>
      <div style={styles.dialog} onClick={(e) => e.stopPropagation()} className="fade-in">
        <div style={styles.icon}>⚠️</div>
        <h3 style={styles.title}>Delete Note?</h3>
        <p style={styles.message}>
          This action is permanent and cannot be undone.
        </p>
        <div style={styles.actions}>
          <button onClick={onCancel} style={styles.cancelBtn} disabled={loading}>
            Cancel
          </button>
          <button onClick={onConfirm} style={styles.deleteBtn} disabled={loading}>
            {loading ? "Deleting…" : "Yes, Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "1rem",
  },
  dialog: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-lg)",
    padding: "2rem",
    maxWidth: 380,
    width: "100%",
    textAlign: "center",
    boxShadow: "var(--shadow)",
  },
  icon: { fontSize: "2.5rem", marginBottom: "1rem" },
  title: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: "1.4rem",
    color: "var(--text-primary)",
    marginBottom: "0.5rem",
  },
  message: { color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "1.5rem" },
  actions: { display: "flex", gap: "0.75rem", justifyContent: "center" },
  cancelBtn: {
    padding: "0.65rem 1.25rem",
    background: "transparent",
    color: "var(--text-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    fontSize: "0.9rem",
  },
  deleteBtn: {
    padding: "0.65rem 1.25rem",
    background: "rgba(248,113,113,0.15)",
    color: "var(--error)",
    border: "1px solid rgba(248,113,113,0.3)",
    borderRadius: "var(--radius-sm)",
    fontSize: "0.9rem",
    fontWeight: 600,
  },
};

export default DeleteConfirm;
