// src/components/notes/NoteModal.jsx
import React, { useState, useEffect } from "react";
import Spinner from "../common/Spinner";

const NoteModal = ({ isOpen, onClose, onSubmit, editNote, loading }) => {
  const [form, setForm] = useState({ title: "", content: "" });
  const [errors, setErrors] = useState({});

  // Populate form if editing
  useEffect(() => {
    if (editNote) {
      setForm({ title: editNote.title, content: editNote.content });
    } else {
      setForm({ title: "", content: "" });
    }
    setErrors({});
  }, [editNote, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.content.trim()) e.content = "Content is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()} className="fade-in">
        <div style={styles.modalHeader}>
          <h2 style={styles.modalTitle}>
            {editNote ? "Edit Note" : "New Note"}
          </h2>
          <button onClick={onClose} style={styles.closeBtn}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form} noValidate>
          <div style={styles.field}>
            <label style={styles.label}>Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Note title..."
              style={errors.title ? { borderColor: "var(--error)" } : {}}
              autoFocus
            />
            {errors.title && <span style={styles.errorText}>{errors.title}</span>}
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Content</label>
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Write your note here..."
              rows={6}
              style={{
                resize: "vertical",
                ...(errors.content ? { borderColor: "var(--error)" } : {}),
              }}
            />
            {errors.content && <span style={styles.errorText}>{errors.content}</span>}
          </div>

          <div style={styles.modalFooter}>
            <button type="button" onClick={onClose} style={styles.cancelBtn}>
              Cancel
            </button>
            <button type="submit" style={styles.submitBtn} disabled={loading}>
              {loading ? (
                <Spinner size={16} />
              ) : editNote ? "Save Changes" : "Create Note"}
            </button>
          </div>
        </form>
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
  modal: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-lg)",
    width: "100%",
    maxWidth: 520,
    boxShadow: "var(--shadow-accent)",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1.5rem 1.5rem 0",
  },
  modalTitle: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: "1.5rem",
    color: "var(--text-primary)",
  },
  closeBtn: {
    background: "transparent",
    color: "var(--text-muted)",
    fontSize: "1rem",
    padding: "0.25rem 0.5rem",
    borderRadius: "var(--radius-sm)",
  },
  form: {
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
  },
  field: { display: "flex", flexDirection: "column", gap: "0.4rem" },
  label: { fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 },
  errorText: { fontSize: "0.8rem", color: "var(--error)" },
  modalFooter: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "0.75rem",
    paddingTop: "0.5rem",
  },
  cancelBtn: {
    padding: "0.65rem 1.25rem",
    background: "transparent",
    color: "var(--text-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    fontSize: "0.9rem",
  },
  submitBtn: {
    padding: "0.65rem 1.5rem",
    background: "var(--accent)",
    color: "#fff",
    border: "none",
    borderRadius: "var(--radius-sm)",
    fontSize: "0.9rem",
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
};

export default NoteModal;
