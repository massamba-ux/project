// src/pages/Matieres.jsx
import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import DashboardLayout from "../layouts/DashboardLayout";
import Toast from "../components/Toast";

export default function Matieres() {
  const [matieres, setMatieres] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [nom, setNom] = useState("");
  const [classeId, setClasseId] = useState("");
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ show: false, message: "", type: "info" });

  const showToast = (message, type = "success") => setToast({ show: true, message, type });

  const fetchMatieres = async () => {
    setLoading(true);
    try {
      const res = await api.get("/matieres");
      setMatieres(res.data);
    } catch (err) {
      console.error(err);
      showToast("Erreur chargement matières", "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchClasses = async () => {
    try {
      const res = await api.get("/classes");
      setClasses(res.data);
    } catch (err) {
      console.error("Erreur chargement classes", err);
    }
  };

  useEffect(() => {
    fetchMatieres();
    fetchClasses();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resetForm = () => {
    setNom("");
    setClasseId("");
    setEditId(null);
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    try {
      const payload = { nom, classe_id: classeId };
      if (editId) {
        await api.put(`/matieres/${editId}`, payload);
        showToast("Matière modifiée");
      } else {
        await api.post("/matieres", payload);
        showToast("Matière ajoutée");
      }
      resetForm();
      fetchMatieres();
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else {
        console.error(err);
        showToast("Erreur serveur", "error");
      }
    }
  };

  const handleEdit = (matiere) => {
    setNom(matiere.nom);
    setClasseId(matiere.classe_id);
    setEditId(matiere.id);
    setErrors({});
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cette matière ?")) return;
    try {
      await api.delete(`/matieres/${id}`);
      showToast("Matière supprimée");
      fetchMatieres();
    } catch (err) {
      console.error(err);
      showToast("Erreur suppression", "error");
    }
  };

  return (
    <DashboardLayout>
      <Toast show={toast.show} message={toast.message} type={toast.type} onClose={() => setToast({show:false})} />

      <h2 className="text-2xl font-bold mb-4">Gestion des Matières</h2>

      <form onSubmit={handleSubmit} className="mb-6 flex gap-2 flex-wrap">
        <input
          type="text"
          placeholder="Nom de la matière"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          className="border p-2 flex-1 min-w-[200px]"
          required
        />
        <select
          value={classeId}
          onChange={(e) => setClasseId(e.target.value)}
          className="border p-2 min-w-[150px]"
          required
        >
          <option value="">-- Classe --</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nom}
            </option>
          ))}
        </select>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          {editId ? "Modifier" : "Ajouter"}
        </button>
        {editId && (
          <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-4 py-2 rounded">
            Annuler
          </button>
        )}
      </form>

      {errors.nom && <div className="text-red-600 mb-2">{errors.nom.join(", ")}</div>}
      {errors.classe_id && <div className="text-red-600 mb-2">{errors.classe_id.join(", ")}</div>}

      {loading ? (
        <p>Chargement...</p>
      ) : (
        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Nom</th>
              <th className="border p-2">Classe</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {matieres.length === 0 && (
              <tr>
                <td colSpan="4" className="p-4 text-center">Aucune matière</td>
              </tr>
            )}
            {matieres.map((m) => (
              <tr key={m.id}>
                <td className="border p-2">{m.id}</td>
                <td className="border p-2">{m.nom}</td>
                <td className="border p-2">{m.classe?.nom}</td>
                <td className="border p-2 flex gap-2">
                  <button onClick={() => handleEdit(m)} className="bg-yellow-500 text-white px-3 py-1 rounded">✏️</button>
                  <button onClick={() => handleDelete(m.id)} className="bg-red-600 text-white px-3 py-1 rounded">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </DashboardLayout>
  );
}
