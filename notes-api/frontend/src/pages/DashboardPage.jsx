// src/pages/DashboardPage.jsx
import React, { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import Navbar from "../components/common/Navbar";
import NoteCard from "../components/notes/NoteCard";
import NoteModal from "../components/notes/NoteModal";
import DeleteConfirm from "../components/notes/DeleteConfirm";
import Spinner from "../components/common/Spinner";
import { fetchNotes, createNote, updateNote, deleteNote } from "../api/notes.api";
import { useAuth } from "../context/AuthContext";

const DashboardPage = () => {
  const { user, isAdmin } = useAuth();

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editNote, setEditNote] = useState(null);

  // Delete confirm state
  const [deleteId, setDeleteId] = useState(null);

  // Pagination & search
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });

  const loadNotes = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchNotes({ page, limit: 9, search: search || undefined });
      setNotes(res.data.data.notes);
      setPagination(res.data.data.pagination);
    } catch (err) {
      toast.error("Failed to load notes");
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  // Debounced search
  useEffect(() => {
    setPage(1);
  }, [search]);

  const handleOpenCreate = () => {
    setEditNote(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (note) => {
    setEditNote(note);
    setModalOpen(true);
  };

  const handleSubmit = async (formData) => {
    setSubmitLoading(true);
    try {
      if (editNote) {
        await updateNote(editNote._id, formData);
        toast.success("Note updated!");
      } else {
        await createNote(formData);
        toast.success("Note created!");
      }
      setModalOpen(false);
      setEditNote(null);
      loadNotes();
    } catch (err) {
      const msg = err.response?.data?.message || "Operation failed";
      toast.error(msg);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    setDeleteLoading(true);
    try {
      await deleteNote(deleteId);
      toast.success("Note deleted");
      setDeleteId(null);
      loadNotes();
    } catch (err) {
      toast.error("Failed to delete note");
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <Navbar />

      <main style={styles.main}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.greeting}>
              {isAdmin ? "All Notes" : `Hello, ${user?.name?.split(" ")[0]} ✦`}
            </h1>
            <p style={styles.subGreeting}>
              {isAdmin
                ? `Managing ${pagination.total} notes across all users`
                : `You have ${pagination.total} note${pagination.total !== 1 ? "s" : ""}`}
            </p>
          </div>
          <button onClick={handleOpenCreate} style={styles.newNoteBtn}>
            + New Note
          </button>
        </div>

        {/* Search */}
        <div style={styles.searchBar}>
          <input
            type="text"
            placeholder="Search notes by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        {/* Notes Grid */}
        {loading ? (
          <div style={styles.centered}>
            <Spinner size={40} />
          </div>
        ) : notes.length === 0 ? (
          <div style={styles.empty}>
            <span style={styles.emptyIcon}>📝</span>
            <p style={styles.emptyTitle}>No notes yet</p>
            <p style={styles.emptyDesc}>
              {search ? "No notes match your search." : "Create your first note to get started."}
            </p>
            {!search && (
              <button onClick={handleOpenCreate} style={styles.emptyBtn}>
                Create a Note
              </button>
            )}
          </div>
        ) : (
          <div style={styles.grid}>
            {notes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onEdit={handleOpenEdit}
                onDelete={(id) => setDeleteId(id)}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div style={styles.pagination}>
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
              style={styles.pageBtn}
            >
              ← Prev
            </button>
            <span style={styles.pageInfo}>
              Page {page} of {pagination.totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(p + 1, pagination.totalPages))}
              disabled={page === pagination.totalPages}
              style={styles.pageBtn}
            >
              Next →
            </button>
          </div>
        )}
      </main>

      {/* Modals */}
      <NoteModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditNote(null); }}
        onSubmit={handleSubmit}
        editNote={editNote}
        loading={submitLoading}
      />

      <DeleteConfirm
        isOpen={!!deleteId}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
        loading={deleteLoading}
      />
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", background: "var(--bg-primary)", display: "flex", flexDirection: "column" },
  main: { flex: 1, maxWidth: 1100, width: "100%", margin: "0 auto", padding: "2rem 1.5rem" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "2rem",
    flexWrap: "wrap",
    gap: "1rem",
  },
  greeting: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: "2rem",
    color: "var(--text-primary)",
    marginBottom: "0.25rem",
  },
  subGreeting: { color: "var(--text-secondary)", fontSize: "0.9rem" },
  newNoteBtn: {
    padding: "0.75rem 1.5rem",
    background: "var(--accent)",
    color: "#fff",
    border: "none",
    borderRadius: "var(--radius-sm)",
    fontSize: "0.9rem",
    fontWeight: 600,
  },
  searchBar: { marginBottom: "1.5rem" },
  searchInput: { maxWidth: 400 },
  centered: { display: "flex", justifyContent: "center", padding: "4rem" },
  empty: {
    textAlign: "center",
    padding: "4rem 2rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.75rem",
  },
  emptyIcon: { fontSize: "3rem" },
  emptyTitle: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: "1.5rem",
    color: "var(--text-primary)",
  },
  emptyDesc: { color: "var(--text-secondary)", fontSize: "0.9rem" },
  emptyBtn: {
    marginTop: "0.5rem",
    padding: "0.75rem 1.5rem",
    background: "var(--accent)",
    color: "#fff",
    border: "none",
    borderRadius: "var(--radius-sm)",
    fontSize: "0.9rem",
    fontWeight: 600,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "1.25rem",
  },
  pagination: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    marginTop: "2rem",
  },
  pageBtn: {
    padding: "0.5rem 1rem",
    background: "var(--bg-card)",
    color: "var(--text-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    fontSize: "0.875rem",
  },
  pageInfo: { color: "var(--text-muted)", fontSize: "0.875rem" },
};

export default DashboardPage;
