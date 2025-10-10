// src/components/Notes.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ student_id: "", subject_id: "", grade: "" });
  const [editingId, setEditingId] = useState(null);

  // Récupérer les notes pour tous les étudiants (accessible admin/enseignant)
  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:8000/api/management/notes"); // index n'existe pas => utiliser studentNotes si besoin
      setNotes(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération des notes :", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:8000/api/management/notes/${editingId}`, form);
      } else {
        await axios.post("http://localhost:8000/api/management/notes", form);
      }
      setForm({ student_id: "", subject_id: "", grade: "" });
      setEditingId(null);
      fetchNotes();
    } catch (error) {
      console.error("Erreur lors de l'enregistrement de la note :", error);
    }
  };

  const handleEdit = (note) => {
    setForm({ student_id: note.student_id, subject_id: note.subject_id, grade: note.grade });
    setEditingId(note.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette note ?")) return;
    try {
      await axios.delete(`http://localhost:8000/api/management/notes/${id}`);
      fetchNotes();
    } catch (error) {
      console.error("Erreur lors de la suppression de la note :", error);
    }
  };

  if (loading) return <p>Chargement des notes...</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Gestion des Notes</h1>

      <form onSubmit={handleSubmit} className="mb-6">
        <input
          type="text"
          name="student_id"
          placeholder="ID étudiant"
          value={form.student_id}
          onChange={handleChange}
          className="border p-2 mr-2"
          required
        />
        <input
          type="text"
          name="subject_id"
          placeholder="ID matière"
          value={form.subject_id}
          onChange={handleChange}
          className="border p-2 mr-2"
          required
        />
        <input
          type="number"
          name="grade"
          placeholder="Note"
          value={form.grade}
          onChange={handleChange}
          className="border p-2 mr-2"
          required
          min="0"
          max="20"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          {editingId ? "Modifier" : "Ajouter"}
        </button>
      </form>

      <table className="table-auto w-full border">
        <thead>
          <tr>
            <th className="border px-4 py-2">ID Étudiant</th>
            <th className="border px-4 py-2">ID Matière</th>
            <th className="border px-4 py-2">Note</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {notes.map((note) => (
            <tr key={note.id}>
              <td className="border px-4 py-2">{note.student_id}</td>
              <td className="border px-4 py-2">{note.subject_id}</td>
              <td className="border px-4 py-2">{note.grade}</td>
              <td className="border px-4 py-2">
                <button
                  onClick={() => handleEdit(note)}
                  className="bg-yellow-400 text-white px-2 py-1 mr-2 rounded"
                >
                  Modifier
                </button>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Notes;
