// src/components/notes/NoteCard.jsx
import React from "react";

const NoteCard = ({ note, onEdit, onDelete }) => {
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Truncate content for preview
  const preview = note.content.length > 120
    ? note.content.slice(0, 120) + "…"
    : note.content;

  return (
    <div style={styles.card} className="fade-in">
      <div style={styles.body}>
        <h3 style={styles.title}>{note.title}</h3>
        <p style={styles.content}>{preview}</p>
      </div>

      <div style={styles.footer}>
        <span style={styles.date}>{formatDate(note.createdAt)}</span>
        <div style={styles.actions}>
          <button
            onClick={() => onEdit(note)}
            style={styles.editBtn}
            title="Edit note"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(note._id)}
            style={styles.deleteBtn}
            title="Delete note"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-md)",
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    transition: "border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease",
    cursor: "default",
  },
  body: { flex: 1 },
  title: {
    fontSize: "1rem",
    fontWeight: 600,
    color: "var(--text-primary)",
    marginBottom: "0.5rem",
    lineHeight: 1.4,
  },
  content: {
    fontSize: "0.875rem",
    color: "var(--text-secondary)",
    lineHeight: 1.6,
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: "0.75rem",
    borderTop: "1px solid var(--border)",
  },
  date: { fontSize: "0.75rem", color: "var(--text-muted)" },
  actions: { display: "flex", gap: "0.5rem" },
  editBtn: {
    padding: "0.35rem 0.75rem",
    fontSize: "0.8rem",
    borderRadius: "var(--radius-sm)",
    background: "var(--accent-dim)",
    color: "var(--accent-light)",
    border: "1px solid var(--border-accent)",
    cursor: "pointer",
    fontWeight: 500,
  },
  deleteBtn: {
    padding: "0.35rem 0.75rem",
    fontSize: "0.8rem",
    borderRadius: "var(--radius-sm)",
    background: "rgba(248,113,113,0.1)",
    color: "var(--error)",
    border: "1px solid rgba(248,113,113,0.2)",
    cursor: "pointer",
    fontWeight: 500,
  },
};

export default NoteCard;
