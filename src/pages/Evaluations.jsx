// src/components/Evaluations.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const Evaluations = () => {
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ class_id: "", subject_id: "", title: "", date: "" });
  const [editingId, setEditingId] = useState(null);

  // Récupérer toutes les évaluations
  const fetchEvaluations = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:8000/api/management/evaluations");
      setEvaluations(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération des évaluations :", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvaluations();
  }, []);

  // Gérer les changements dans le formulaire
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Ajouter ou modifier une évaluation
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:8000/api/management/evaluations/${editingId}`, form);
      } else {
        await axios.post("http://localhost:8000/api/management/evaluations", form);
      }
      setForm({ class_id: "", subject_id: "", title: "", date: "" });
      setEditingId(null);
      fetchEvaluations();
    } catch (error) {
      console.error("Erreur lors de l'enregistrement de l'évaluation :", error);
    }
  };

  // Modifier une évaluation existante
  const handleEdit = (evaluation) => {
    setForm({
      class_id: evaluation.class_id,
      subject_id: evaluation.subject_id,
      title: evaluation.title,
      date: evaluation.date,
    });
    setEditingId(evaluation.id);
  };

  // Supprimer une évaluation
  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette évaluation ?")) return;
    try {
      await axios.delete(`http://localhost:8000/api/management/evaluations/${id}`);
      fetchEvaluations();
    } catch (error) {
      console.error("Erreur lors de la suppression de l'évaluation :", error);
    }
  };

  if (loading) return <p>Chargement des évaluations...</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Gestion des Évaluations</h1>

      <form onSubmit={handleSubmit} className="mb-6">
        <input
          type="text"
          name="class_id"
          placeholder="ID Classe"
          value={form.class_id}
          onChange={handleChange}
          className="border p-2 mr-2"
          required
        />
        <input
          type="text"
          name="subject_id"
          placeholder="ID Matière"
          value={form.subject_id}
          onChange={handleChange}
          className="border p-2 mr-2"
          required
        />
        <input
          type="text"
          name="title"
          placeholder="Titre de l'évaluation"
          value={form.title}
          onChange={handleChange}
          className="border p-2 mr-2"
          required
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="border p-2 mr-2"
          required
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          {editingId ? "Modifier" : "Ajouter"}
        </button>
      </form>

      <table className="table-auto w-full border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Classe</th>
            <th className="border px-4 py-2">Matière</th>
            <th className="border px-4 py-2">Titre</th>
            <th className="border px-4 py-2">Date</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {evaluations.map((evalItem) => (
            <tr key={evalItem.id}>
              <td className="border px-4 py-2">{evalItem.class_id}</td>
              <td className="border px-4 py-2">{evalItem.subject_id}</td>
              <td className="border px-4 py-2">{evalItem.title}</td>
              <td className="border px-4 py-2">{evalItem.date}</td>
              <td className="border px-4 py-2">
                <button
                  onClick={() => handleEdit(evalItem)}
                  className="bg-yellow-400 text-white px-2 py-1 mr-2 rounded"
                >
                  Modifier
                </button>
                <button
                  onClick={() => handleDelete(evalItem.id)}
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

export default Evaluations;
