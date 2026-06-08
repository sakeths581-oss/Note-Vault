// src/api/notes.api.js
import axiosClient from "./axiosClient";

export const fetchNotes = (params) => axiosClient.get("/notes", { params });
export const fetchNoteById = (id) => axiosClient.get(`/notes/${id}`);
export const createNote = (data) => axiosClient.post("/notes", data);
export const updateNote = (id, data) => axiosClient.put(`/notes/${id}`, data);
export const deleteNote = (id) => axiosClient.delete(`/notes/${id}`);
